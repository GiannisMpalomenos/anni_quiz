# Το Κουίζ της Επετείου Μας

Ρομαντική ιστοσελίδα επετειακού κουίζ σε βραδινή αισθητική, έτοιμη για δημοσίευση στο **GitHub Pages**.

## Δημοσίευση στο GitHub Pages

1. Ανεβάστε τον κώδικα στο GitHub repository σας.
2. Στο GitHub πηγαίνετε **Settings → Pages** και στο **Source** επιλέξτε **GitHub Actions**.
3. Πατήστε **Configure** στο προτεινόμενο workflow (ή **Add file → Create new file** με όνομα `.github/workflows/deploy.yml`) και επικολλήστε:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main, master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm install
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    needs: build
    runs-on: ubuntu-latest
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```
