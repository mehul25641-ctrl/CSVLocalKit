"use strict";
const $=id=>document.getElementById(id);
let result=null;
function reset(){result=null;$("download").disabled=true;$("status").textContent="";$("preview").replaceChildren();}
function run(){
  reset();
  try {
    result=CSVLocalKit.cleanCSV($("source").value,{trim:$("trim").checked,duplicates:$("dupes").checked,blank:$("blank").checked});
    const table=$("preview");
    result.rows.slice(0,31).forEach((row,i)=>{
      const tr=document.createElement("tr");
      row.forEach(v=>{const el=document.createElement(i?"td":"th");el.textContent=v;tr.append(el);});
      table.append(tr);
    });
    $("status").textContent=result.inputRows+" input rows · "+(result.rows.length-1)+" retained · "+result.duplicatesRemoved+" duplicates · "+result.blankRemoved+" blanks removed";
    $("download").disabled=false;
  } catch(e){$("status").textContent=e.message;}
}
$("file").addEventListener("change",async()=>{reset();const f=$("file").files[0];if(!f)return;if(f.size>10*1024*1024){$("status").textContent="File exceeds 10 MB limit";return;}try{$("source").value=await f.text();run();}catch(e){$("status").textContent=e.message;}});
$("source").addEventListener("input",reset);
["trim","dupes","blank"].forEach(id=>$(id).addEventListener("change",reset));
$("demo").onclick=()=>{$("source").value='name,city\nAsha,Surat\n Asha ,Surat\n\nRavi,"Mumbai, India"';run();};
$("clean").onclick=run;
$("download").onclick=()=>{if(!result)return;const url=URL.createObjectURL(new Blob(["\uFEFF",CSVLocalKit.serializeCSV(result.rows,$("safe").checked)],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="cleaned.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
