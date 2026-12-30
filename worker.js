// Monitor Produk di Area Karantina Hold (QAD-SSS/D0116)
// Binding: DB (D1) | Secret: API_TOKEN

const HTML = String.raw`<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Monitor Karantina Hold</title>
<style>
:root{--bg:#eef1f4;--card:#fff;--ink:#17222e;--mut:#5d6b7a;--line:#d5dce3;--nav:#12324a;--hold:#b42318;--wait:#a15c00;--out:#1b7a46}
*{box-sizing:border-box}body{margin:0;font:14px/1.45 "Segoe UI",system-ui,sans-serif;background:var(--bg);color:var(--ink);display:flex;min-height:100vh}
aside{width:210px;background:var(--nav);color:#fff;padding:20px 12px;flex:none}aside b{display:block;margin:0 8px 20px;font-size:16px}
aside button{display:block;width:100%;text-align:left;background:none;border:0;color:#fff;padding:10px 8px;border-radius:6px}aside button.on,aside button:hover{background:#ffffff22}
main{flex:1;padding:20px;min-width:0}h1{margin:0 0 16px;font-size:22px}
button{font:inherit;cursor:pointer;border:1px solid var(--line);background:#fff;border-radius:6px;padding:7px 12px}.pri{background:var(--nav);color:#fff;border-color:var(--nav)}
.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}
.cards button{text-align:left;border-top:4px solid var(--c);padding:12px}.cards button.on{outline:2px solid var(--c)}.cards strong{display:block;font-size:28px;color:var(--c)}
.bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}input,select,textarea{font:inherit;padding:8px;border:1px solid var(--line);border-radius:6px;width:100%}
.bar input,.bar select{width:auto}.wrap{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:8px}
table{width:100%;border-collapse:collapse;min-width:1100px}th,td{padding:8px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}th{background:#f6f8fa;font-size:13px}
.st{font-weight:600;color:var(--c);white-space:nowrap}td img{height:34px;display:block}
dialog{border:0;border-radius:10px;width:min(640px,94vw);padding:20px}dialog::backdrop{background:#0008}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}label{display:block;color:var(--mut)}.full{grid-column:1/-1}
canvas{border:1px dashed var(--mut);border-radius:6px;width:100%;height:140px;touch-action:none}
@media(max-width:760px){body{display:block}aside{width:auto}.cards{grid-template-columns:1fr 1fr}.grid{grid-template-columns:1fr}}
@media print{@page{size:A4 landscape;margin:8mm}aside,.cards,.bar,.act{display:none}body{display:block;background:#fff}main{padding:0}table{min-width:0;font-size:10px}th,td{border:1px solid #000}.wrap{border:0;overflow:visible}}
@media screen{:root{--bg:#f3f5f7;--nav:#0b2a45;--line:#e1e6ec;--acc:#1667b7}
body{font-size:13.5px;font-variant-numeric:tabular-nums}
aside{width:232px;padding:0 12px;position:sticky;top:0;height:100vh}
aside b{margin:0 -12px 16px;padding:20px;border-bottom:1px solid #ffffff22;line-height:1.3}
aside small{display:block;font-weight:400;opacity:.7}aside p{margin:18px 8px 6px;opacity:.6;font-size:12px}
aside button.on,aside button:hover{background:#ffffff1a;box-shadow:inset 3px 0 #6cb6ff}
main{padding:26px 30px}h1{font-size:21px;margin-bottom:4px}.sub{color:var(--mut);margin:0 0 18px}
.pri{background:var(--acc);border-color:var(--acc)}
.cards{gap:0;background:var(--card);border:1px solid var(--line);border-radius:8px;overflow:hidden}
.cards button,.cards>div{border:0;border-right:1px solid var(--line);border-radius:0;box-shadow:inset 0 3px var(--c);padding:16px 18px;color:var(--mut)}
.cards button.on{outline:0;background:#eef5fc}.cards strong{font-size:30px;font-weight:600;margin:4px 0}
th{color:var(--mut);font-weight:600;padding:11px 8px;border-bottom:2px solid var(--line)}tbody tr:hover{background:#f7fafd}
.st{white-space:normal}.st small{display:block;font-weight:400;color:var(--mut)}.lama{color:var(--hold)!important;font-weight:600!important}}
@media(max-width:760px){aside{width:auto;position:static;height:auto;padding-bottom:12px}main{padding:16px}}
@media print{.cards{display:none}}
[hidden]{display:none!important}
.plot{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:16px;margin-bottom:18px;overflow-x:auto}
.row{display:grid;grid-template-columns:140px 1fr 130px;gap:10px;margin:6px 0}.row i{display:block;height:16px;background:var(--nav);border-radius:2px}
.cols{display:flex;gap:18px;align-items:flex-end;height:190px}.cols div{flex:1;display:flex;gap:4px;align-items:flex-end;justify-content:center;height:100%;position:relative;padding-bottom:22px}
.cols span{width:26px;text-align:center;color:#fff;background:var(--nav);min-height:18px}.cols span+span{background:var(--hold)}.cols em{position:absolute;bottom:0;font-style:normal}
body:not(.admin) .adm{display:none}body.produksi [data-del],body.produksi [data-ledit],body.produksi [data-ldel],body.produksi #addl{display:none}
@media screen{:root{--bg:#f2f4fb;--card:#fff;--ink:#171a35;--mut:#676c8a;--line:#e5e7f3;--nav:#2b2f77;--acc:#5146e5;--hold:#dc3252;--wait:#c97a06;--out:#0e8f6b}
aside{background:linear-gradient(175deg,#1b1d4f,#37318f 60%,#5146a8)}aside button{border-radius:10px;margin:2px 0}aside button.on,aside button:hover{background:#ffffff24;box-shadow:none}
h1{font-size:25px;letter-spacing:-.3px}button,input,select,textarea{border-radius:10px}button{transition:.15s}button:hover{filter:brightness(.96)}
button:focus-visible{outline:3px solid #8b83ff}.pri{box-shadow:0 4px 12px #5146e544}
.wrap,.plot,.cards,dialog{border-radius:16px;box-shadow:0 6px 24px #24286a12}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:18px}
.kpis button{border:0;text-align:left;padding:18px;border-radius:16px;color:#fff;background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 8px 20px #24286a26}
.kpis strong{display:block;font-size:38px;line-height:1.2}.dgrid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.dgrid .plot{margin:0}.plot h3{margin:0 0 12px;font-size:15px}
.row i{background:linear-gradient(90deg,#5146e5,#8b83ff);border-radius:8px}.cols span{border-radius:6px 6px 0 0;background:#5146e5}
.donut{width:170px;height:170px;border-radius:50%;margin:auto;display:grid;place-items:center}.donut b{background:#fff;width:112px;height:112px;border-radius:50%;display:grid;place-items:center;font-size:30px}
.leg{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:12px}.leg span::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--c);margin-right:5px}}
@media(max-width:900px){.kpis{grid-template-columns:1fr 1fr}.dgrid{grid-template-columns:1fr}}
@media print{.kpis button{border:1px solid #000}}
</style></head><body>
<aside><b>Quality Control<small>PT Selamat Sempurna, Tbk.</small></b><button data-page="dash">Dashboard</button><p>Karantina Hold</p>
<button data-f="aktif">Sedang di area Hold</button><button data-f="keluar">Sudah keluar</button><button data-f="semua">Semua data</button><p>Analisis mutu</p><button data-page="ulang">P/N berulang di-hold</button><button data-page="lolos">Rekap kelolosan QC</button><button data-page="grafik">Pareto dan tren</button><p class="adm">Admin</p><button class="adm" data-page="users">Pengguna</button><button class="adm" data-page="log">Riwayat perubahan</button><p id="who"></p></aside>
<main>
<p id="msg" role="status"></p>
<section id="p-dash"><h1>Dashboard Mutu</h1><p class="sub" id="tgl"></p><div class="kpis" id="kpis"></div>
<div class="dgrid"><div class="plot"><h3>Komposisi status Hold</h3><div id="donut"></div></div><div class="plot"><h3>Tren 6 bulan: Hold dan kelolosan (merah)</h3><div class="cols" id="dtren"></div></div>
<div class="plot"><h3>Lama produk di area Hold</h3><div id="umur"></div></div><div class="plot"><h3>PCS di Hold per area</h3><div id="perarea"></div></div>
<div class="plot"><h3>5 produk tertahan paling lama</h3><div id="tua"></div></div><div class="plot"><h3>5 P/N paling sering di-hold</h3><div id="sering"></div></div></div></section>
<section id="p-hold" hidden><h1>Monitor Produk di Area Karantina Hold</h1><p class="sub">Status produk tertahan. Lebih dari 7 hari ditandai merah.</p>
<div class="cards" id="cards"></div>
<div class="bar">
<input id="q" placeholder="Cari nama, P/N, masalah"><select id="area"></select>
<button class="pri" id="add">Tambah produk</button><button id="reload">Muat ulang</button><button onclick="print()">Cetak</button><button id="xhold">Ekspor Excel</button><button id="key">Keluar</button>
</div>
<div class="wrap"><table><thead><tr><th>Status</th><th>Tgl masuk</th><th>Area</th><th>Nama produk</th><th>P/N</th><th>Jumlah (PCS)</th><th>Masalah</th><th>Foto lampiran</th><th>Keputusan</th><th>Pemberi keputusan</th><th>Tgl keputusan</th><th>Paraf &amp; nama PJ</th><th>Tgl keluar</th><th class="act">Aksi</th></tr></thead><tbody id="rows"></tbody></table></div>
<p>QAD-SSS/D0116 Ver 1.2</p></section>
<section id="p-ulang" hidden><h1>P/N berulang karena di-hold</h1><p class="sub">P/N yang masuk Karantina Hold 2 kali atau lebih, dari yang paling sering.</p>
<div class="wrap"><table><thead><tr><th>P/N</th><th>Nama produk</th><th>Frekuensi</th><th>Total PCS</th><th>Terakhir masuk</th><th>Masih di Hold</th><th>Riwayat masalah</th><th>Kelolosan QC</th></tr></thead><tbody id="urows"></tbody></table></div></section>
<section id="p-lolos" hidden><h1>Rekap kelolosan QC</h1><p class="sub">Produk bermasalah yang lolos pemeriksaan QC. Dicatat terpisah dari Karantina Hold.</p>
<div class="bar"><input type="month" id="bulan" aria-label="Bulan"><button class="pri" id="addl">Catat kelolosan</button><button onclick="print()">Cetak</button><button id="xlolos">Ekspor Excel</button></div><div class="cards" id="lcards"></div>
<div class="wrap"><table><thead><tr><th>Tgl ditemukan</th><th>Ditemukan di</th><th>Nama produk</th><th>P/N</th><th>PCS</th><th>Masalah</th><th>Penyebab</th><th>Tindakan perbaikan</th><th>Status</th><th class="act">Aksi</th></tr></thead><tbody id="lrows"></tbody></table></div></section>
<section id="p-grafik" hidden><h1>Pareto dan tren</h1><div class="bar"><select id="src"><option value="hold">Karantina Hold</option><option value="lolos">Kelolosan QC</option></select></div>
<h3>Pareto kategori defect (jumlah kasus, % kumulatif)</h3><div class="plot" id="pareto"></div><h3>Tren 6 bulan: Hold (biru) dan kelolosan (merah)</h3><div class="plot cols" id="tren"></div></section>
<section id="p-users" hidden><h1>Pengguna</h1><form id="fu" class="bar"><input name="u" placeholder="username" required pattern="[a-z0-9._\-]{3,30}"><input name="p" type="password" placeholder="password (min 8)" minlength="8" required><select name="role"><option value="qc">QC</option><option value="produksi">Produksi</option></select><button class="pri">Simpan pengguna</button></form><p id="erru"></p><div class="plot" id="ulist"></div></section>
<section id="p-log" hidden><h1>Riwayat perubahan</h1><div class="plot" id="loglist"></div></section>
</main>
<dialog id="login"><form id="flog"><h2>Masuk</h2><label>Username<input name="u" required autocomplete="username"></label><label>Password<input name="p" type="password" required autocomplete="current-password"></label><p id="errg" style="color:var(--hold)"></p><button class="pri">Masuk</button></form></dialog>
<dialog id="dl"><form id="fl"><h2>Data kelolosan QC</h2><div class="grid">
<label>Tanggal ditemukan<input type="date" name="tgl" required></label><label>Ditemukan di<select name="lokasi"><option>Proses berikutnya<option>Gudang<option>Pelanggan</select></label>
<label>Nama produk<input name="nama" required></label><label>P/N<input name="pn" required></label><label>Jumlah (PCS)<input type="number" name="jumlah" min="1" required></label><label>Status<select name="status"><option>Open<option>Closed</select></label>
<label>Kategori defect<select name="kategori" required><option value="">Pilih kategori<option>Bocor<option>Penyok<option>Cat / coating<option>Dimensi<option>Las<option>Perakitan<option>Label / kemasan<option>Material<option>Lainnya</select></label><label class="full">Masalah<textarea name="masalah" required></textarea></label><label class="full">Penyebab<textarea name="penyebab"></textarea></label><label class="full">Tindakan perbaikan<textarea name="tindakan"></textarea></label>
</div><p id="errl" style="color:var(--hold)"></p><button class="pri">Simpan</button> <button type="button" id="batall">Batal</button></form></dialog>
<dialog id="dlg"><form id="f"><h2 id="ttl"></h2><div class="grid">
<label>Tanggal masuk<input type="date" name="tgl_masuk" required></label><label>Area<input name="area" required></label>
<label>Nama produk<input name="nama" required></label><label>P/N<input name="pn" required></label>
<label>Jumlah (PCS)<input type="number" name="jumlah" min="1" required></label><label>Keputusan<input name="keputusan" list="kp" placeholder="Kosongkan jika belum ada"><datalist id="kp"><option>Rework<option>Reject</datalist></label>
<label>Kategori defect<select name="kategori" required><option value="">Pilih kategori<option>Bocor<option>Penyok<option>Cat / coating<option>Dimensi<option>Las<option>Perakitan<option>Label / kemasan<option>Material<option>Lainnya</select></label><label class="full">Masalah<textarea name="masalah" required></textarea></label>
<div class="full"><label>Foto lampiran QC Hold<input type="file" id="file" accept="image/*"></label><img id="prev" alt="Foto lampiran" hidden style="max-width:100%;max-height:220px"><button type="button" id="delfoto">Hapus foto</button></div>
<label>Pemberi keputusan<input name="pemberi"></label><label>Tanggal keputusan<input type="date" name="tgl_keputusan"></label>
<label>Nama penanggung jawab (level seksi)<input name="pj"></label><label>Tanggal keluar<input type="date" name="tgl_keluar"></label>
<div class="full"><label>Paraf penanggung jawab</label><canvas id="cv" width="600" height="140"></canvas><button type="button" id="clr">Hapus paraf</button></div>
</div><p id="err" style="color:var(--hold)"></p><button class="pri">Simpan</button> <button type="button" id="cancel">Batal</button></form></dialog>
<dialog id="zoom"><img id="big" alt="Foto lampiran" style="max-width:100%;max-height:75vh;display:block"><button id="tutup">Tutup</button></dialog>
<script>
var lolos=[],page="dash",lid=null,data=[],filter="aktif",editId=null,paraf="",foto="",busy=false,draw=false;
var ST={hold:["Di-hold","--hold"],wait:["Harus dipindahkan","--wait"],out:["Sudah keluar","--out"]};
function $(i){return document.getElementById(i)}
function st(r){return r.tgl_keluar?"out":r.keputusan?"wait":"hold"}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function askLogin(){if(!$("login").open)$("login").showModal()}
async function api(method,path,body){
  var url=path[0]==="@"?path.slice(1):path.indexOf("/lolos")===0?"kelolosan"+path.slice(6):"monitor"+path;
  var r=await fetch("/api/"+url,{method:method,headers:{Authorization:"Bearer "+localStorage.getItem("tok"),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
  var j=await r.json().catch(function(){return{}});
  if(r.status===401&&url!=="login")askLogin();
  if(!r.ok)throw new Error(j.error||"Gagal ("+r.status+")");
  return j
}
function who(){var r=localStorage.getItem("role")||"";document.body.className=r;$("who").textContent=r?localStorage.getItem("user")+" ("+r+")":""}
$("flog").onsubmit=async function(e){e.preventDefault();try{var j=await api("POST","@login",Object.fromEntries(new FormData($("flog"))));localStorage.setItem("tok",j.token);localStorage.setItem("role",j.role);localStorage.setItem("user",j.user);$("flog").reset();$("errg").textContent="";$("login").close();who();load()}catch(x){$("errg").textContent=x.message}};
function bulanDari(a,f,m){return a.filter(function(r){return String(r[f]).indexOf(m)===0}).length}
function charts(){
  var g={},l=$("src").value==="hold"?data:lolos;l.forEach(function(r){var k=r.kategori||"Belum dikategorikan";g[k]=(g[k]||0)+1});
  var ks=Object.keys(g).sort(function(a,b){return g[b]-g[a]}),sum=0;
  $("pareto").innerHTML=ks.map(function(k){sum+=g[k];return "<div class='row'><span>"+esc(k)+"</span><span><i style='width:"+g[k]/g[ks[0]]*100+"%'></i></span><span>"+g[k]+" ("+Math.round(sum/l.length*100)+"%)</span></div>"}).join("")||"Belum ada data.";
  var now=new Date(),months=[5,4,3,2,1,0].map(function(i){return new Date(now.getFullYear(),now.getMonth()-i,1).toLocaleDateString("en-CA").slice(0,7)});
  var v=months.map(function(m){return[bulanDari(data,"tgl_masuk",m),bulanDari(lolos,"tgl",m)]}),max=Math.max(1,...v.flat());
  $("tren").innerHTML=months.map(function(m,i){return "<div>"+v[i].map(function(n){return "<span style='height:"+n/max*100+"%'>"+n+"</span>"}).join("")+"<em>"+m+"</em></div>"}).join("");$("dtren").innerHTML=$("tren").innerHTML
}
$("src").onchange=charts;
function ekspor(nama,cols,rows){
  var t=[cols].concat(rows.map(function(r){return cols.map(function(c){return r[c]})})).map(function(a){return a.map(function(v){v=String(v==null?"":v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}).join(";")}).join("\r\n");
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+t],{type:"text/csv"}));a.download=nama+".csv";a.click()
}
$("xhold").onclick=function(){ekspor("karantina-hold",["tgl_masuk","area","nama","pn","jumlah","kategori","masalah","keputusan","pemberi","tgl_keputusan","pj","tgl_keluar"],data)};
$("xlolos").onclick=function(){var m=$("bulan").value;ekspor("kelolosan-qc",["tgl","lokasi","nama","pn","jumlah","kategori","masalah","penyebab","tindakan","status"],lolos.filter(function(r){return!m||r.tgl.indexOf(m)===0}))};
async function admin(){try{
  if(page==="users")$("ulist").innerHTML=(await api("GET","@users")).map(function(u){return "<p>"+esc(u.u)+" ("+esc(u.role)+") <button data-udel='"+esc(u.u)+"'>Hapus</button></p>"}).join("")||"Belum ada pengguna.";
  if(page==="log")$("loglist").innerHTML=(await api("GET","@log")).map(function(x){return "<p>"+esc(new Date(x.waktu).toLocaleString("id-ID"))+": "+esc(x.u)+" "+esc(x.aksi)+"</p>"}).join("")||"Belum ada riwayat."
}catch(x){$("msg").textContent=x.message}}
$("fu").onsubmit=async function(e){e.preventDefault();try{await api("POST","@users",Object.fromEntries(new FormData($("fu"))));$("fu").reset();$("erru").textContent="Pengguna disimpan.";admin()}catch(x){$("erru").textContent=x.message}};
async function load(){$("msg").textContent="Memuat...";try{data=await api("GET","");lolos=await api("GET","/lolos");$("msg").textContent="";render()}catch(e){$("msg").textContent=e.message}}
function hari(r){return Math.max(0,Math.floor((Date.parse(r.tgl_keluar||new Date().toLocaleDateString("en-CA"))-Date.parse(r.tgl_masuk))/864e5))}
function key(v){return String(v).trim().toUpperCase()}
function td(a){return a.map(function(v){return "<td>"+esc(v)+"</td>"}).join("")}
function renderExtra(){
  var g={};data.forEach(function(r){(g[key(r.pn)]=g[key(r.pn)]||[]).push(r)});
  var u=Object.keys(g).filter(function(k){return g[k].length>1}).sort(function(a,b){return g[b].length-g[a].length});
  $("urows").innerHTML=u.map(function(k){var l=g[k];return "<tr>"+td([k,l[0].nama,l.length+" kali",l.reduce(function(a,r){return a+r.jumlah},0),l.map(function(r){return r.tgl_masuk}).sort().pop(),l.filter(function(r){return !r.tgl_keluar}).length,[...new Set(l.map(function(r){return r.masalah}))].join("; "),lolos.filter(function(x){return key(x.pn)===k}).length+" kasus"])+"</tr>"}).join("")||'<tr><td colspan="8">Belum ada P/N yang di-hold lebih dari sekali.</td></tr>';
  var m=$("bulan").value,l=lolos.filter(function(r){return !m||r.tgl.indexOf(m)===0});
  function n(f){return l.filter(f).length}
  $("lcards").innerHTML=[["Total kasus",l.length,"--nav"],["Total PCS",l.reduce(function(a,r){return a+r.jumlah},0),"--wait"],["Sampai ke pelanggan",n(function(r){return r.lokasi==="Pelanggan"}),"--hold"],["Masih open",n(function(r){return r.status==="Open"}),"--out"]].map(function(c){return "<div style='--c:var("+c[2]+")'>"+c[0]+"<strong>"+c[1]+"</strong></div>"}).join("");
  $("lrows").innerHTML=l.map(function(r){return "<tr>"+td([r.tgl,r.lokasi,r.nama,r.pn,r.jumlah,(r.kategori?r.kategori+": ":"")+r.masalah,r.penyebab,r.tindakan,r.status])+"<td class='act'><button data-ledit='"+r.id+"'>Ubah</button> <button data-ldel='"+r.id+"'>Hapus</button></td></tr>"}).join("")||'<tr><td colspan="10">Belum ada catatan kelolosan pada periode ini.</td></tr>'
}
function openL(r){lid=r?r.id:null;$("fl").reset();$("errl").textContent="";if(r)[...$("fl").elements].forEach(function(el){if(el.name)el.value=r[el.name]});$("dl").showModal()}
$("fl").onsubmit=async function(e){e.preventDefault();try{await api(lid?"PUT":"POST","/lolos"+(lid?"/"+lid:""),Object.fromEntries(new FormData($("fl"))));$("dl").close();load()}catch(x){$("errl").textContent=x.message}};
$("addl").onclick=function(){openL()};$("batall").onclick=function(){$("dl").close()};$("bulan").onchange=function(){renderExtra()};
function bars(list,unit){var max=Math.max(1,...list.map(function(x){return x[1]}));return list.map(function(x){return "<div class='row'><span>"+esc(x[0])+"</span><span><i style='width:"+x[1]/max*100+"%'></i></span><span>"+x[1]+" "+unit+"</span></div>"}).join("")||"Belum ada data."}
function top5(o){return Object.keys(o).map(function(k){return[k,o[k]]}).sort(function(a,b){return b[1]-a[1]}).slice(0,5)}
function dash(){
  var aktif=data.filter(function(r){return !r.tgl_keluar});
  function n(s){return data.filter(function(r){return st(r)===s}).length}
  $("tgl").textContent=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  var k=[["Masih di area Hold",aktif.length,aktif.reduce(function(a,r){return a+r.jumlah},0)+" PCS","#4338ca","#6d63f0","data-f='aktif'"],["Menunggu keputusan",n("hold"),"Perlu tindakan QC","#b81d45","#e8536b","data-f='hold'"],["Harus dipindahkan",n("wait"),"Sudah ada keputusan","#a85d00","#d98a12","data-f='wait'"],["Kelolosan QC open",lolos.filter(function(r){return r.status==="Open"}).length,lolos.length+" kasus total","#0b6e55","#17a37c","data-page='lolos'"]];
  $("kpis").innerHTML=k.map(function(c){return "<button "+c[5]+" style='--a:"+c[3]+";--b:"+c[4]+"'>"+c[0]+"<strong>"+c[1]+"</strong>"+c[2]+"</button>"}).join("");
  var t=data.length||1,a=n("hold")/t*100,b=a+n("wait")/t*100;
  $("donut").innerHTML="<div class='donut' style='background:"+(data.length?"conic-gradient(var(--hold) 0 "+a+"%,var(--wait) 0 "+b+"%,var(--out) 0)":"var(--line)")+"'><b>"+data.length+"</b></div><div class='leg'><span style='--c:var(--hold)'>Di-hold "+n("hold")+"</span><span style='--c:var(--wait)'>Harus pindah "+n("wait")+"</span><span style='--c:var(--out)'>Keluar "+n("out")+"</span></div>";
  function usia(x,y){return aktif.filter(function(r){var h=hari(r);return h>=x&&h<=y}).length}
  $("umur").innerHTML=bars([["0-2 hari",usia(0,2)],["3-7 hari",usia(3,7)],["8-14 hari",usia(8,14)],["Lebih dari 14 hari",usia(15,1e9)]],"produk");
  var ar={},pn={};aktif.forEach(function(r){ar[r.area]=(ar[r.area]||0)+r.jumlah});data.forEach(function(r){pn[key(r.pn)]=(pn[key(r.pn)]||0)+1});
  $("perarea").innerHTML=bars(top5(ar),"PCS");$("sering").innerHTML=bars(top5(pn),"kali");
  $("tua").innerHTML=bars(aktif.map(function(r){return[r.nama+" ("+r.pn+")",hari(r)]}).sort(function(a,b){return b[1]-a[1]}).slice(0,5),"hari")
}
function render(){
  renderExtra();charts();dash();["dash","hold","ulang","lolos","grafik","users","log"].forEach(function(p){$("p-"+p).hidden=p!==page});
  var sel=$("area").value,areas=[...new Set(data.map(function(r){return r.area}))].sort();
  $("area").innerHTML='<option value="">Semua area</option>'+areas.map(function(a){return "<option>"+esc(a)+"</option>"}).join("");
  $("area").value=areas.includes(sel)?sel:"";
  var base=data.filter(function(r){return !$("area").value||r.area===$("area").value});
  var cards=[["aktif","Masih di area Hold","--nav"],["hold","Menunggu keputusan","--hold"],["wait","Harus dipindahkan","--wait"],["keluar","Sudah keluar","--out"]];
  function match(r,f){var s=st(r);return f==="semua"||(f==="aktif"?s!=="out":f==="keluar"?s==="out":s===f)}
  $("cards").innerHTML=cards.map(function(c){var l=base.filter(function(r){return match(r,c[0])});var pcs=l.reduce(function(a,r){return a+r.jumlah},0);
    return '<button data-f="'+c[0]+'" class="'+(filter===c[0]?"on":"")+'" style="--c:var('+c[2]+')">'+c[1]+"<strong>"+l.length+"</strong>"+pcs+" PCS</button>"}).join("");
  document.querySelectorAll("aside button").forEach(function(b){b.className=(b.dataset.page?b.dataset.page===page:page==="hold"&&b.dataset.f===filter)?"on":""});
  var q=$("q").value.toLowerCase();
  var list=base.filter(function(r){return match(r,filter)&&(r.nama+" "+r.pn+" "+r.masalah).toLowerCase().includes(q)});
  $("rows").innerHTML=list.map(function(r){var s=ST[st(r)];var h=hari(r);return "<tr><td class='st' style='--c:var("+s[1]+")'>"+s[0]+"<small"+(!r.tgl_keluar&&h>7?" class='lama'":"")+">"+h+" hari</small></td>"+
    [r.tgl_masuk,r.area,r.nama,r.pn,r.jumlah,(r.kategori?r.kategori+": ":"")+r.masalah].map(function(v){return "<td>"+esc(v)+"</td>"}).join("")+
    "<td>"+(r.ada_foto?"<button data-foto='"+r.id+"'>Lihat foto</button>":"-")+"</td>"+
    [r.keputusan,r.pemberi,r.tgl_keputusan].map(function(v){return "<td>"+esc(v)+"</td>"}).join("")+
    "<td>"+(r.paraf?'<img alt="Paraf" src="'+esc(r.paraf)+'">':"")+esc(r.pj)+"</td><td>"+esc(r.tgl_keluar)+"</td><td class='act'><button data-edit='"+r.id+"'>Ubah</button> <button data-del='"+r.id+"'>Hapus</button></td></tr>"}).join("")||'<tr><td colspan="14">Tidak ada data pada tampilan ini.</td></tr>'
}
var cv=$("cv"),cx=cv.getContext("2d");
function pos(e){var b=cv.getBoundingClientRect();return[(e.clientX-b.left)*cv.width/b.width,(e.clientY-b.top)*cv.height/b.height]}
cv.onpointerdown=function(e){draw=true;cv.setPointerCapture(e.pointerId);cx.lineWidth=2.5;cx.beginPath();cx.moveTo(...pos(e))};
cv.onpointermove=function(e){if(draw){cx.lineTo(...pos(e));cx.stroke()}};
cv.onpointerup=function(){if(draw){draw=false;paraf=cv.toDataURL("image/png")}};
function clearSig(){cx.clearRect(0,0,cv.width,cv.height);paraf=""}
$("clr").onclick=clearSig;
function showFoto(v){foto=v||"";$("prev").hidden=!foto;if(foto)$("prev").src=foto;else $("prev").removeAttribute("src")}
$("delfoto").onclick=function(){$("file").value="";showFoto("")};
$("file").onchange=async function(){
  var file=$("file").files[0];if(!file)return;busy=true;$("err").textContent="";
  try{var bmp=await createImageBitmap(file),max=1280,q=0.8,c=document.createElement("canvas"),out;
    do{var k=Math.min(1,max/Math.max(bmp.width,bmp.height));c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
      var g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(bmp,0,0,c.width,c.height);
      out=c.toDataURL("image/jpeg",q);max*=0.8}while(out.length>700000);
    showFoto(out)}catch(x){$("err").textContent="Foto tidak bisa dibaca. Gunakan file JPG atau PNG."}
  busy=false};
$("tutup").onclick=function(){$("zoom").close()};
async function detail(id){try{return await api("GET","/"+id)}catch(x){$("msg").textContent=x.message}}
function openForm(r){
  showFoto(r&&r.foto);
  editId=r?r.id:null;$("f").reset();clearSig();$("err").textContent="";$("ttl").textContent=r?"Ubah data":"Tambah produk";
  if(r){[...$("f").elements].forEach(function(el){if(el.name)el.value=r[el.name]==null?"":r[el.name]});
    if(r.paraf){paraf=r.paraf;var im=new Image();im.onload=function(){cx.drawImage(im,0,0)};im.src=r.paraf}}
  var p=localStorage.getItem("role")==="produksi";[...$("f").elements].forEach(function(el){if(el.name)el.disabled=p&&(/^(keputusan|pemberi|tgl_keputusan)$/.test(el.name)||(!!r&&!/^(pj|tgl_keluar)$/.test(el.name)))});
  $("file").disabled=$("delfoto").disabled=p&&!!r;
  $("dlg").showModal()
}
$("f").onsubmit=async function(e){e.preventDefault();var o=Object.fromEntries(new FormData($("f")));o.paraf=paraf;o.foto=foto;if(busy){$("err").textContent="Foto masih diproses, coba Simpan lagi.";return}
  try{await api(editId?"PUT":"POST",editId?"/"+editId:"",o);$("dlg").close();load()}catch(x){$("err").textContent=x.message}};
$("add").onclick=function(){openForm()};$("cancel").onclick=function(){$("dlg").close()};
$("reload").onclick=load;$("key").onclick=function(){localStorage.clear();location.reload()};
$("q").oninput=render;$("area").onchange=render;
document.onclick=async function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;
  if(d.f){filter=d.f;page="hold";render()}
  if(d.page){page=d.page;render();admin()}
  if(d.udel&&confirm("Hapus pengguna "+d.udel+"?")){try{await api("DELETE","@users/"+d.udel);admin()}catch(x){$("erru").textContent=x.message}}
  if(d.ledit)openL(lolos.find(function(r){return r.id==d.ledit}));
  if(d.ldel&&confirm("Hapus catatan kelolosan ini?")){try{await api("DELETE","/lolos/"+d.ldel);load()}catch(x){$("msg").textContent=x.message}}
  if(d.edit){var r=await detail(d.edit);if(r)openForm(r)}
  if(d.foto){var x=await detail(d.foto);if(x){$("big").src=x.foto;$("zoom").showModal()}}
  if(d.del&&confirm("Hapus data ini permanen?")){try{await api("DELETE","/"+d.del);load()}catch(x){$("msg").textContent=x.message}}};
who();if(localStorage.getItem("tok"))load();else askLogin();
</script></body></html>`;

const FIELDS = ["tgl_masuk","area","nama","pn","jumlah","masalah","keputusan","pemberi","tgl_keputusan","pj","paraf","tgl_keluar","foto","kategori"];
const LF = ["tgl","lokasi","nama","pn","jumlah","masalah","penyebab","tindakan","status","kategori"];

async function kelolosan(req, env, id) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS kelolosan_qc (id INTEGER PRIMARY KEY AUTOINCREMENT, ${LF.map(f => f + (f === "jumlah" ? " INTEGER" : " TEXT")).join(", ")})`).run();
  const { results: cols } = await env.DB.prepare("PRAGMA table_info(kelolosan_qc)").all();
  if (!cols.some(c => c.name === "kategori")) await env.DB.prepare("ALTER TABLE kelolosan_qc ADD COLUMN kategori TEXT").run();
  if (req.method === "GET" && !id) return json((await env.DB.prepare("SELECT * FROM kelolosan_qc ORDER BY tgl DESC, id DESC").all()).results);
  if (req.method === "DELETE" && id) {
    await env.DB.prepare("DELETE FROM kelolosan_qc WHERE id = ?").bind(id).run();
    return json({ ok: true });
  }
  if (!((req.method === "POST" && !id) || (req.method === "PUT" && id))) return json({ error: "Metode tidak didukung" }, 405);
  const b = await req.json();
  const v = LF.map(f => f === "jumlah" ? Number(b[f]) : String(b[f] ?? "").trim());
  if (["tgl","nama","pn","masalah"].some(f => !v[LF.indexOf(f)]) || !Number.isInteger(v[4]) || v[4] < 1) return json({ error: "Lengkapi tanggal, nama, P/N, jumlah, dan masalah." }, 400);
  const sql = id ? `UPDATE kelolosan_qc SET ${LF.map(f => f + " = ?").join(", ")} WHERE id = ?`
    : `INSERT INTO kelolosan_qc (${LF.join(",")}) VALUES (${LF.map(() => "?").join(",")})`;
  await env.DB.prepare(sql).bind(...v, ...(id ? [id] : [])).run();
  return json({ ok: true });
}

const json = (d, status = 200) => Response.json(d, { status, headers: { "Cache-Control": "no-store" } });

function validate(b) {
  const v = {};
  for (const k of FIELDS) v[k] = String(b[k] ?? "").trim();
  v.jumlah = Number(v.jumlah);
  if (["tgl_masuk","area","nama","pn","masalah"].some(k => !v[k])) return { error: "Lengkapi tanggal masuk, area, nama, P/N, dan masalah." };
  if (!Number.isInteger(v.jumlah) || v.jumlah < 1) return { error: "Jumlah harus angka bulat minimal 1." };
  if (v.keputusan && (!v.pemberi || !v.tgl_keputusan)) return { error: "Isi pemberi dan tanggal keputusan." };
  if (v.tgl_keputusan && v.tgl_keputusan < v.tgl_masuk) return { error: "Tanggal keputusan tidak boleh sebelum tanggal masuk." };
  if (v.tgl_keluar) {
    if (!v.keputusan || !v.pj || !v.paraf) return { error: "Produk hanya bisa keluar jika sudah ada keputusan, nama PJ, dan paraf." };
    if (v.tgl_keluar < v.tgl_keputusan) return { error: "Tanggal keluar tidak boleh sebelum tanggal keputusan." };
  }
  if (v.paraf && (!v.paraf.startsWith("data:image/png;base64,") || v.paraf.length > 500000)) return { error: "Paraf tidak valid." };
  if (v.foto && (!v.foto.startsWith("data:image/jpeg;base64,") || v.foto.length > 700000)) return { error: "Foto tidak valid." };
  return { v };
}

async function handleData(req, env) {
    const { pathname } = new URL(req.url);
    const role = req.role;
    if (pathname === "/") return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    const m = pathname.match(/^\/api\/(monitor|kelolosan)(?:\/(\d+))?$/);
    if (!m) return json({ error: "Tidak ditemukan" }, 404);

    if (role === "produksi" && (req.method === "DELETE" || (m[1] === "kelolosan" && req.method !== "GET")))
      return json({ error: "Akses hanya untuk QC." }, 403);

    try {
      if (m[1] === "kelolosan") return await kelolosan(req, env, m[2]);
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS monitor_hold (id INTEGER PRIMARY KEY AUTOINCREMENT,
        ${FIELDS.map(f => f + (f === "jumlah" ? " INTEGER" : " TEXT")).join(", ")})`).run();
      // tabel dari versi sebelumnya belum punya kolom foto
      const { results: cols } = await env.DB.prepare("PRAGMA table_info(monitor_hold)").all();
      for (const c of ["foto", "kategori"]) if (!cols.some(x => x.name === c)) await env.DB.prepare(`ALTER TABLE monitor_hold ADD COLUMN ${c} TEXT`).run();
      const id = m[2];
      if (req.method === "GET" && !id) {
        const { results } = await env.DB.prepare(`SELECT id, ${FIELDS.filter(f => f !== "foto").join(", ")}, COALESCE(foto, '') <> '' AS ada_foto FROM monitor_hold ORDER BY tgl_masuk DESC, id DESC`).all();
        return json(results);
      }
      if (req.method === "GET") {
        const row = await env.DB.prepare("SELECT * FROM monitor_hold WHERE id = ?").bind(id).first();
        return row ? json(row) : json({ error: "Data tidak ditemukan" }, 404);
      }
      if (req.method === "DELETE" && id) {
        await env.DB.prepare("DELETE FROM monitor_hold WHERE id = ?").bind(id).run();
        return json({ ok: true });
      }
      if ((req.method === "POST" && !id) || (req.method === "PUT" && id)) {
        let body = await req.json();
        if (role === "produksi") {
          if (id) {
            const old = await env.DB.prepare("SELECT * FROM monitor_hold WHERE id = ?").bind(id).first();
            if (!old) return json({ error: "Data tidak ditemukan" }, 404);
            body = { ...old, pj: body.pj, paraf: body.paraf, tgl_keluar: body.tgl_keluar };
          } else body = { ...body, keputusan: "", pemberi: "", tgl_keputusan: "", tgl_keluar: "" };
        }
        const { v, error } = validate(body);
        if (error) return json({ error }, 400);
        const vals = FIELDS.map(f => v[f]);
        const sql = id
          ? `UPDATE monitor_hold SET ${FIELDS.map(f => f + " = ?").join(", ")} WHERE id = ?`
          : `INSERT INTO monitor_hold (${FIELDS.join(",")}) VALUES (${FIELDS.map(() => "?").join(",")})`;
        await env.DB.prepare(sql).bind(...vals, ...(id ? [id] : [])).run();
        return json({ ok: true });
      }
      return json({ error: "Metode tidak didukung" }, 405);
    } catch (e) {
      return json({ error: "Kesalahan database: " + e.message }, 500);
    }
}

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
async function sign(text, secret) {
  const k = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(text)));
}
async function hash(password, salt) {
  const k = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, k, 256));
}

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (!pathname.startsWith("/api/")) return handleData(req, env);
    const secret = (env.API_TOKEN || "").trim();
    if (!secret) return json({ error: "Secret API_TOKEN belum dipasang." }, 500);
    try {
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS users (u TEXT PRIMARY KEY, role TEXT, salt TEXT, hash TEXT)").run();
      await env.DB.prepare("CREATE TABLE IF NOT EXISTS log_ubah (id INTEGER PRIMARY KEY AUTOINCREMENT, waktu TEXT, u TEXT, aksi TEXT)").run();
      const find = u => env.DB.prepare("SELECT * FROM users WHERE u = ?").bind(u).first();

      if (pathname === "/api/login" && req.method === "POST") {
        const b = await req.json();
        const u = String(b.u || "").trim().toLowerCase(), p = String(b.p || "");
        let role = u === "admin" && p === secret ? "admin" : null;
        if (!role && u !== "admin") {
          const row = await find(u);
          if (row && row.hash === await hash(p, row.salt)) role = row.role;
        }
        if (!role) return json({ error: "Username atau password salah." }, 401);
        const data = u + "|" + (Date.now() + 12 * 3600e3);
        return json({ token: data + "|" + await sign(data, secret), role, user: u });
      }

      const [u, exp, sig] = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").split("|");
      const valid = sig && Number(exp) > Date.now() && sig === await sign(u + "|" + exp, secret);
      const role = !valid ? null : u === "admin" ? "admin" : (await find(u))?.role;
      if (!role) return json({ error: "Silakan masuk kembali." }, 401);
      const catat = aksi => env.DB.prepare("INSERT INTO log_ubah (waktu, u, aksi) VALUES (?, ?, ?)").bind(new Date().toISOString(), u, aksi).run();

      const admin = pathname.match(/^\/api\/(users|log)(?:\/([a-z0-9._-]+))?$/);
      if (admin) {
        if (role !== "admin") return json({ error: "Khusus admin." }, 403);
        if (admin[1] === "log") return json((await env.DB.prepare("SELECT * FROM log_ubah ORDER BY id DESC LIMIT 200").all()).results);
        if (req.method === "GET") return json((await env.DB.prepare("SELECT u, role FROM users ORDER BY u").all()).results);
        if (req.method === "DELETE") {
          await env.DB.prepare("DELETE FROM users WHERE u = ?").bind(admin[2]).run();
          await catat("menghapus pengguna " + admin[2]);
          return json({ ok: true });
        }
        const b = await req.json();
        if (!/^[a-z0-9._-]{3,30}$/.test(b.u) || b.u === "admin" || String(b.p).length < 8 || !["qc", "produksi"].includes(b.role))
          return json({ error: "Username 3-30 huruf kecil/angka, password minimal 8 karakter." }, 400);
        const salt = crypto.randomUUID();
        await env.DB.prepare("INSERT OR REPLACE INTO users VALUES (?, ?, ?, ?)").bind(b.u, b.role, salt, await hash(b.p, salt)).run();
        await catat("menyimpan pengguna " + b.u);
        return json({ ok: true });
      }

      req.role = role;
      let info = "";
      if (req.method === "POST" || req.method === "PUT") {
        const b = await req.clone().json().catch(() => ({}));
        info = [b.pn, b.nama].filter(Boolean).join(" ");
      }
      const res = await handleData(req, env);
      if (res.ok && req.method !== "GET") await catat(({ POST: "menambah", PUT: "mengubah", DELETE: "menghapus" })[req.method] + " " + pathname.slice(5) + " " + info);
      return res;
    } catch (e) {
      return json({ error: "Kesalahan server: " + e.message }, 500);
    }
  }
};
