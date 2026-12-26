const test=require("node:test"),assert=require("node:assert/strict"),{parseCSV,cleanCSV,serializeCSV}=require("./core");
test("quoted comma, line breaks, escaped quotes",()=>assert.deepEqual(parseCSV('a,b\r\n"x,y","one\n""two"""\r\n'),[["a","b"],["x,y",'one\n"two"']]));
test("whitespace, duplicate and blank",()=>{const r=cleanCSV("a,b\n 1, 2\n1,2\n\n");assert.deepEqual(r.rows,[["a","b"],["1","2"]]);assert.equal(r.duplicatesRemoved,1);assert.equal(r.blankRemoved,1);});
test("bad rows",()=>assert.throws(()=>cleanCSV("a,b\n1")));
test("unclosed quotes",()=>assert.throws(()=>parseCSV('a\n"x')));
test("duplicates in header",()=>assert.throws(()=>cleanCSV("a,a\n1,2")));
test("formula protection and roundtrip",()=>{assert.equal(serializeCSV([["=1+2"]]),"'=1+2");let r=[["a,b",'x"y',"line\n2"]];assert.deepEqual(parseCSV(serializeCSV(r,false)),r);});
