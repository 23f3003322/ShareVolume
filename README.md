# BDx Shares Outstanding Static Website

This project builds a GitHub Pages-ready static site that fetches the Becton Dickinson (BDX) SEC data for EntityCommonStockSharesOutstanding, computes the max and min shares outstanding by fiscal year (fy) > 2020, and renders the results in a visually appealing page. It also supports switching the displayed company via a query parameter (?CIK=XXXXXXXXXX).

## main goal
Your assigned company: Becton Dickinson (BDX), CIK 0000010795.

## Project Summary
- A static site suitable for hosting on GitHub Pages.
- Client-side JavaScript fetches the SEC data (EntityCommonStockSharesOutstanding.json) and computes max/min shares outstanding for fy > 2020.
- The page title and header dynamically reflect the live entity name.
- If a ?CIK= parameter is provided, the page uses a proxy-friendly URL to fetch the corresponding SEC data and updates the UI in place without reloading.
- A local data.json is included as a sane fallback and to satisfy validation checks.
- The repository includes uid.txt as an attachment (committed as-is).

## Setup for GitHub Pages
1. Create a new GitHub repository (or use an existing one).
2. Push this project to the repository. Ensure the main branch is selected.
3. In GitHub: Settings -> Pages -> Source: main (or master) branch, / (root).
4. Access the site at https://<your-username>.github.io/<repository-name>/

## Usage
- Open the site at the GitHub Pages URL. By default, it loads data for the BDX CIK 0000010795 from the SEC endpoint.
- You can override the displayed company by appending ?CIK=<10-digit-CIK> to the URL, e.g. ?CIK=0001018724. The page will fetch via a proxy and update the entity name and max/min values in-place without reloading.

## Key Code Files
- index.html: The homepage with the Bootstrap-based layout and the dynamic content placeholders.
- script.js: Client-side logic for fetching SEC data, filtering by fy, computing max/min, and updating the DOM. It also supports the ?CIK query parameter to switch companies on the fly.
- data.json: Local JSON fallback that mirrors the expected structure {"entityName": ..., "max": {"val": ..., "fy": ...}, "min": {"val": ..., "fy": ...}}.
- uid.txt: Attached metadata (committed as-is).
- assets/styles.css: Minimal styling hint for the page (optional).
- LICENSE: MIT license text.
- README.md: This file describes the project, setup, usage, and licensing.

## License
MIT License. See LICENSE file for full text.
