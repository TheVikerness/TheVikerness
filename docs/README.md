# Bek — Engineering Portfolio

A responsive static portfolio for **Bek**, a student in Kazakhstan and member of **Sana #24697**. Built for GitHub Pages with HTML, CSS, and a small optional JavaScript enhancement. No dependencies or build step.

**GitHub account:** [thevikerness](https://github.com/thevikerness)

## Preview

Open `index.html` directly in a browser, or serve this folder locally:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173.

## Publish on GitHub Pages

The intended account site is **https://thevikerness.github.io/TheVikerness/**. That address is an intended destination, not a claim that deployment has completed.

1. The site source belongs in the `docs/` folder of the existing `TheVikerness/TheVikerness` repository. The profile README remains at the repository root.
2. In that repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/docs**, and save.
4. Wait for the Pages deployment to finish. Use the address GitHub shows under Settings → Pages.

For a separate account site instead, create a public repository called `thevikerness.github.io`, upload the contents of this folder to its root, and choose **main / (root)** in Pages settings. Inspect existing repositories before replacing content.

GitHub's official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

All site asset links are relative, so this site also works in a project repository.

## Content and accuracy

- The display name is **Bek**, the team is **Sana #24697**, and the GitHub profile is `thevikerness`.
- Robotics experience is three years, with leadership in two seasons.
- Worlds results are described as **division playoff appearances**, never an overall sixth-place finish.
- Inspire awards and competition appearances are explicitly team achievements.
- The turbine study is **planned**, not a completed build or published research project.
- The mechanical and robotics images are original **illustrations**, not photographs or actual Sana CAD files. The site labels them accordingly.
- SAT and IELTS predictions, scholarship chances, the family's budget, and private application planning are not published on the site.
- Software brands, project measurements, mentor names, exact years, division names, and event names have not been invented.

Before treating this as an admissions evidence portfolio, add your actual CAD screenshots, design calculations, testing records, exact event results, and team/project links. The current site presents the experience you supplied, but does not manufacture technical proof.

## Edit the site

| File | Purpose |
| --- | --- |
| `index.html` | All displayed text, project sections, navigation, and metadata |
| `styles.css` | Colors, typography, responsive layouts, and print styling |
| `script.js` | Optional active navigation marker |
| `engineering-profile.md` | Downloadable factual engineering profile |
| `assets/*.svg` | Original illustrative drawings and favicon |

To add actual project images, place them in `assets/`, update the relevant `<img>` in `index.html`, and replace its alt text and illustration caption. Keep team and individual work clearly distinguished. Use real test results only.

No external fonts, analytics, account system, contact form, trackers, or third-party scripts are included. The GitHub link is the contact route. The page remains readable with JavaScript disabled.
