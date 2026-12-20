# EleGen

EleGen renders GEDCOM family relationships and ancestor charts in the browser.

## Static deployment

Upload `ELEGEN.html`, `ged.txt`, the `EleGen` directory and `vendor/elementaljs/src` to your static web server, keeping their relative paths. Open `ELEGEN.html`. No server runtime, package installation or build step is needed.

Only the referenced files need to be deployed. The older PNG assets, sample text files and optional authoring tools are not needed by the site.

## Updating family data

The browser fetches `ged.txt` from the same directory as `ELEGEN.html`. Replace or edit that file to update the family data. Use UTF-8 encoding.

Anyone who can access the site can download its family data. Use appropriate hosting access controls if the data is private.

## ElementalJS

The local core in `vendor/elementaljs/src` comes from [ElementalJS](https://klimdanick.nl/elementaljs/src/Elemental.js) and its stylesheet. The core is loaded directly from the site. Automatic add-on and stylesheet loading was disabled in the vendored copy.

`EleGen/ui.js` supplies the application widgets used by the graphs and search. Layouts and cards extend the current ElementalJS classes. The menu and connecting lines are implemented locally.

For local testing, serve the repository with any static HTTP server. For example, with Python installed, run `python -m http.server 8000` and open `http://localhost:8000/ELEGEN.html`.
