# Yu-Wei Hwang · Geohazard and GeoAI Research Lab

Source of the personal academic website of Yu-Wei Hwang, Assistant Professor of
Geotechnical Engineering, Department of Civil Engineering, National Taiwan University.

The site is a plain [Jekyll](https://jekyllrb.com/) site built by GitHub Pages. There is no
build step to run and nothing to install: edit a file on GitHub, commit, and the site
rebuilds by itself within a few minutes.

**維護說明（繁體中文）請見 [MAINTENANCE.zh-TW.md](MAINTENANCE.zh-TW.md)。**

## Where things are

| What you want to change | File |
| --- | --- |
| Name, position, email, links, biography | `_data/profile.yml` |
| News on the home page | `_data/news.yml` |
| Publications | `_data/publications.yml` |
| Research themes and ongoing directions | `_data/research.yml` |
| Lab members and alumni | `_data/people.yml`, photos in `assets/img/people/` |
| Lab life photo gallery | `_data/gallery.yml`, photos in `assets/img/lab-life/` |
| Courses, course project videos, teaching tools, outreach | `_data/teaching.yml`, videos in `assets/video/` |
| Education, appointments, awards, service, talks, grants | `_data/cv.yml` |
| Menu | `_data/navigation.yml` |
| Site title and description | `_config.yml` |

The position is also written in `bio` and `bio_short` in `_data/profile.yml`, in `description`
in `_config.yml` and at the top of `cv.html`, and in the link-preview image
`assets/img/social-card.png` (1200 x 630), which also contains the portrait. Update them together.

Pages (`index.html`, `research.html`, `publications.html`, `members.html`, `teaching.html`,
`cv.html`) only arrange the content of the data files. The design is in `assets/css/main.css`,
the page frame in `_layouts/default.html` and `_includes/`.

## Publishing with GitHub Pages

If the files are not on GitHub yet, create a repository and upload the contents of this folder
(leave out `_site/`, which is only the local build output).

1. Make the repository public (GitHub Pages on the free plan needs a public repository).
2. Repository **Settings**, then **Pages**. Under "Build and deployment", set "Source" to
   **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, and click **Save**.
3. The site appears at `https://<username>.github.io/<repository>/`.
   If the repository is named `<username>.github.io`, the address is `https://<username>.github.io/`.

All links inside the site are relative, so it works at either address without changes.

## Preview on your own computer (optional)

```
gem install jekyll jekyll-sitemap
jekyll serve
```

Then open `http://localhost:4000`.

## Credits and licenses

Text and the lab logo: © Yu-Wei Hwang and the Geohazard and GeoAI Research Lab.
Photographs of people belong to the people shown or to their photographers. Please do not reuse them.
Fonts: Inter, Source Serif 4 and IBM Plex Mono, under the SIL Open Font License 1.1
(see `assets/fonts/LICENSE.txt`). The diagrams on the Research page were drawn for this site.
