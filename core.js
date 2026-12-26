(function (root) {
  "use strict";
  function parseCSV(text) {
    text = String(text).replace(/^\uFEFF/, "");
    if (!text) return [];
    const rows = []; let row = [], field = "", quoted = false, closed = false;
    function endField() { row.push(field); field = ""; closed = false; }
    function endRow() { endField(); rows.push(row); row = []; }
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quoted) {
        if (ch === '"') {
          if (text[i+1] === '"') { field += '"'; i++; } else { quoted = false; closed = true; }
        } else field += ch;
      } else if (ch === ",") endField();
      else if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && text[i+1] === "\n") i++;
        endRow();
      } else if (closed) throw new Error("Unexpected character after closing quote");
      else if (ch === '"') {
        if (field) throw new Error("Unexpected quote inside unquoted field");
        quoted = true;
      } else field += ch;
    }
    if (quoted) throw new Error("Unclosed quoted field");
    if (row.length || field || closed || !/[\r\n]$/.test(text)) endRow();
    return rows;
  }
  function cleanCSV(text, options = {}) {
    const {trim = true, duplicates = true, blank = true} = options;
    const raw = parseCSV(text);
    if (!raw.length) throw new Error("No CSV data");
    const rows = raw.map(r => r.map(v => trim ? v.trim() : v));
    const header = rows[0];
    if (header.some(v => !v) || new Set(header).size !== header.length) throw new Error("Headers must be nonempty and unique");
    const output = [header], seen = new Set();
    let blankRemoved = 0, duplicatesRemoved = 0;
    for (let i=1;i<rows.length;i++) {
      const r = rows[i];
      if (blank && r.every(v=>!v.trim())) { blankRemoved++; continue; }
      if (r.length !== header.length) throw new Error("CSV row "+(i+1)+" has "+r.length+" fields, expected "+header.length);
      const id = JSON.stringify(r);
      if (duplicates && seen.has(id)) { duplicatesRemoved++; continue; }
      seen.add(id); output.push(r);
    }
    return {rows: output, inputRows: raw.length-1, blankRemoved, duplicatesRemoved};
  }
  function serializeCSV(rows, safe = true) {
    return rows.map(row => row.map(value => {
      let v = String(value);
      if (safe && /^(?:\s*[=+\-@]|[\t\r\n])/.test(v)) v = "'" + v;
      return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    }).join(",")).join("\r\n");
  }
  const api = {parseCSV, cleanCSV, serializeCSV};
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CSVLocalKit = api;
})(typeof window !== "undefined" ? window : this);
