# Divyansh Portfolio

A personal portfolio website built with React, rendered from a single `Divyansh_Portfolio.jsx` component and served via `index.html` with CDN-hosted React and Babel.

## Project structure

- `Divyansh_Portfolio.jsx` — main React component containing the portfolio UI and animation logic
- `index.html` — entry point that loads React, ReactDOM, and Babel to render the component in the browser
- `.gitignore` — files excluded from source control
- `README.md` — project documentation

## Projects

- **E-commerce Platform** — A full-featured online store with product management, cart functionality, and secure checkout flow. Built with React, Node.js, Express.js, and MongoDB.
- **Movie Recommendation System** — A Python machine learning project that suggests movies based on user preferences and similarity logic using Pandas and Scikit-learn.
- **Stock Prediction Model** — A machine learning model for stock price trend prediction using historical data, data preprocessing, and Python ML libraries.

## Preview locally

From the project root, run:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## GitHub repository setup

1. Create a new repository on GitHub.
2. In the project folder, add the GitHub remote:

```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
```

3. Push the local repository:

```powershell
ngit branch -M main
ngit push -u origin main
```

## GitHub Pages deployment

To deploy via GitHub Pages:

1. Go to the GitHub repo settings.
2. Open the **Pages** section.
3. Set the source to the `main` branch and the root folder (`/`).
4. Save settings and wait a few minutes for the site to publish.

## Notes

- This project uses browser-based Babel for development convenience. For production deployment, consider precompiling React and JSX with a build tool like Vite or Create React App.
- If you want a more robust setup, I can help convert this into a standard React project with `package.json` and `npm` scripts.
