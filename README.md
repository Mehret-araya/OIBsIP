# OIBsI Web Development Projects

A collection of three independent HTML, CSS, and JavaScript projects created for the Oasis Infobyte Web Development and Designing Internship (Level 1). Each project runs directly in a modern browser and uses no build step.

## Projects

### BrewHaven Landing Page

A responsive promotional landing page for a fictional premium coffee shop. It includes sticky navigation, a coffee focused hero, product value cards, an about section, and responsive layouts.

### Mehret Araya Portfolio

A personal portfolio presenting Mehret Araya's introduction, skills, projects, experience, social profiles, and downloadable CV. It includes responsive navigation and an accessible contact form status message. The provided CV and project images remain in the project folder.

### Temperature Converter

A compact temperature conversion tool for Celsius, Fahrenheit, and Kelvin. It displays all three values, validates numeric input, and rejects temperatures below absolute zero.

## Technologies

- HTML5 semantic markup
- CSS3, including Grid, Flexbox, responsive media queries, and reduced motion support
- Vanilla JavaScript
- Coffee photography on the landing page is hosted by Unsplash; all project code and portfolio assets are local

## Repository structure

```text
OIBsI/
|-- README.md
|-- WebDev-L1-LandingPage/
|   |-- index.html
|   |-- style.css
|   `-- README.md
|-- WebDev-L1-Portfolio/
|   |-- index.html
|   |-- style.css
|   |-- script.js
|   |-- cv.pdf
|   |-- project images (*.jpg)
|   `-- README.md
`-- WebDev-L1-TemperatureConverter/
    |-- index.html
    |-- style.css
    |-- script.js
    `-- README.md
```

## Run locally

Clone the repository:

```bash
git clone <repository-url>
cd OIBsI
```

Open a project's `index.html` directly in a browser, or serve the repository using a local static server. For example, with Python installed:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/` and open a project folder. The projects are independent and need no package installation or build process.

## Screenshots

Screenshots are not included yet. Add previews here when available:

| Project | Preview |
| --- | --- |
| BrewHaven Landing Page | `![BrewHaven landing page](screenshots/landing-page.png)` |
| Personal Portfolio | `![Mehret Araya portfolio](screenshots/portfolio.png)` |
| Temperature Converter | `![Temperature converter](screenshots/temperature-converter.png)` |

## Future improvements

- Add locally stored, optimized coffee photography to reduce third party image dependence.
- Connect the portfolio contact form to a real submission service.
- Add automated browser checks and screenshot previews for common screen sizes.
- Review color contrast and content with additional assistive technology testing.

## Author

**Mehret Araya** - author attribution and profile links are included in the portfolio project.
