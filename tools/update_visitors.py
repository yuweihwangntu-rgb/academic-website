#!/usr/bin/env python3
"""Fetch the visit totals from GoatCounter and write _data/visitors.json.

Run once a day by .github/workflows/visitors.yml. Uses only the Python standard library.
The account name is read from "goatcounter" in _config.yml. The access token comes from the
GOATCOUNTER_TOKEN secret and must never be written into a file of this public repository.
"""
import datetime
import http.client
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "_data" / "visitors.json"
START = "2026-12-01T00:00:00Z"
# Every page sends one extra "visit" event (assets/js/main.js). GoatCounter counts it once per
# visitor within eight hours, however many pages are opened, so it measures visits, not page views.
ONLY_VISITS = {"include_paths": "visit", "path_by_name": "true", "start": START}
# GitHub switches off scheduled workflows after 60 days without a commit, so the date is
# refreshed at least this often even when nobody has visited.
MAX_AGE_DAYS = 25


def account():
    config = (ROOT / "_config.yml").read_text(encoding="utf-8")
    found = re.search(r"^goatcounter:[ \t]*(.*?)[ \t]*(?:#.*)?$", config, re.M)
    value = found.group(1).strip("\"' ") if found else ""
    if not value:
        return ""
    name = re.fullmatch(r"(?:https?://)?([A-Za-z0-9_-]+)(?:\.goatcounter\.com/?)?", value)
    if not name:
        sys.exit("::error::'goatcounter' in _config.yml is not an account name. "
                 "Write only the part before .goatcounter.com.")
    return name.group(1)


class NoRedirect(urllib.request.HTTPRedirectHandler):
    """Never pass the token on to another address."""

    def redirect_request(self, *args):
        return None


def get(base, token, page, **extra):
    url = f"{base}/api/v0/stats/{page}?" + urllib.parse.urlencode({**ONLY_VISITS, **extra})
    request = urllib.request.Request(url, headers={
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
        "User-Agent": "visitor-map",
    })
    for attempt in range(4):
        time.sleep(1 + 4 * attempt)  # GoatCounter allows four requests per second
        try:
            with urllib.request.build_opener(NoRedirect).open(request, timeout=30) as response:
                return json.load(response)
        except urllib.error.HTTPError as error:
            if error.code in (401, 403):
                sys.exit(f"::error::GoatCounter refused the token ({error.code}). Create a new token with "
                         "'Read statistics' and save it as the GOATCOUNTER_TOKEN secret.")
            if error.code == 400:
                sys.exit("::error::GoatCounter does not know this account (400). "
                         "Check 'goatcounter' in _config.yml.")
            if error.code == 404:  # GoatCounter's answer until the first "visit" event has arrived
                return {"total": 0, "stats": []}
            problem = f"HTTP {error.code}"
        except (OSError, ValueError, http.client.HTTPException) as error:
            problem = type(error).__name__
    print(f"::warning::GoatCounter could not be read ({problem}). The old numbers stay; the next run tries again.")
    sys.exit(0)


def main():
    code, token = account(), os.environ.get("GOATCOUNTER_TOKEN", "").strip()
    if not code:
        print("::notice::The visitor map is switched off: 'goatcounter' in _config.yml is empty.")
        return
    if not token:
        sys.exit("::error::The GOATCOUNTER_TOKEN secret is missing (Settings, Secrets and variables, Actions).")
    base = os.environ.get("GOATCOUNTER_URL") or f"https://{code}.goatcounter.com"

    visits = int(get(base, token, "total")["total"])
    places, offset, more = {}, 0, True
    while more and offset < 1000:
        page = get(base, token, "locations", limit=100, offset=offset)
        for row in page["stats"]:
            country = str(row.get("id", "")).split("-")[0]
            if re.fullmatch(r"[A-Z]{2}", country) and int(row["count"]) > 0:  # skips "(unknown)"
                places[country] = places.get(country, 0) + int(row["count"])
        offset, more = offset + 100, bool(page.get("more"))

    old = json.loads(DATA.read_text(encoding="utf-8"))
    new = {"visits": visits,
           "places": [{"code": c, "visits": n} for c, n in sorted(places.items(), key=lambda p: (-p[1], p[0]))]}
    if visits == 0 and old["visits"] > 0:
        print("::warning::GoatCounter reported no visits at all. The old numbers stay.")
        return
    today = datetime.datetime.now(datetime.timezone.utc).date()
    age = (today - datetime.date.fromisoformat(old["updated"])).days if old.get("updated") else MAX_AGE_DAYS
    if all(old.get(key) == new[key] for key in new) and age < MAX_AGE_DAYS:
        print("No change.")
        return
    since = old.get("since") or str(today)  # the day of the first run, shown in the footer
    lines = ",\n".join("    " + json.dumps(place) for place in new["places"])
    DATA.write_text('{\n  "since": "%s",\n  "updated": "%s",\n  "visits": %d,\n  "places": [%s]\n}\n'
                    % (since, today, visits, f"\n{lines}\n  " if lines else ""), encoding="utf-8")
    print(f"{visits} visits from {len(places)} countries and regions.")


if __name__ == "__main__":
    main()
