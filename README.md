# CSVLocalKit
A browser-only CSV cleaner for office work, students and data preparation. No server, sign-in, external libraries or tracking.

## Use
Download the source ZIP, extract it and open **index.html** in a modern browser.
Load a CSV (up to 10 MB), or paste text. Clean, preview and export. The input is
untouched. Supports comma-delimited CSV, quoted fields, CRLF, and UTF-8 text.
The first row must have unique nonempty column headers. Row widths must match.
Export can prefix potential spreadsheet formulas with an apostrophe by default.
This is a basic safeguard, not a guarantee against all spreadsheet behavior.
Disable only when you understand the risks and need exact cell values.

ગુજરાતી: CSVમાંથી ડુપ્લિકેટ અને ખાલી પંક્તિઓ દૂર કરો. ડેટા તમારા ઉપકરણ પર જ રહે છે.

## Tests
Node.js 20+; run `node --test`. No npm dependencies.
Please report bugs with synthetic examples and avoid sharing private data.
MIT license.
