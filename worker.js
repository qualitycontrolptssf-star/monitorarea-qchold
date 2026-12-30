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
</style></head><body>
<aside><b>Monitor Karantina Hold</b>
<button data-f="aktif">Sedang di area Hold</button><button data-f="keluar">Sudah keluar</button><button data-f="semua">Semua data</button></aside>
<main>
<h1>Monitor Produk di Area Karantina Hold</h1>
<div class="cards" id="cards"></div>
<div class="bar">
<input id="q" placeholder="Cari nama, P/N, masalah"><select id="area"></select>
<button class="pri" id="add">Tambah produk</button><button id="reload">Muat ulang</button><button onclick="print()">Cetak</button><button id="key">Ganti token</button>
</div>
<p id="msg" role="status"></p>
<div class="wrap"><table><thead><tr><th>Status</th><th>Tgl masuk</th><th>Area</th><th>Nama produk</th><th>P/N</th><th>Jumlah (PCS)</th><th>Masalah</th><th>Foto lampiran</th><th>Keputusan</th><th>Pemberi keputusan</th><th>Tgl keputusan</th><th>Paraf &amp; nama PJ</th><th>Tgl keluar</th><th class="act">Aksi</th></tr></thead><tbody id="rows"></tbody></table></div>
<p>QAD-SSS/D0116 Ver 1.2</p>
</main>
<dialog id="dlg"><form id="f"><h2 id="ttl"></h2><div class="grid">
<label>Tanggal masuk<input type="date" name="tgl_masuk" required></label><label>Area<input name="area" required></label>
<label>Nama produk<input name="nama" required></label><label>P/N<input name="pn" required></label>
<label>Jumlah (PCS)<input type="number" name="jumlah" min="1" required></label><label>Keputusan<input name="keputusan" list="kp" placeholder="Kosongkan jika belum ada"><datalist id="kp"><option>Rework<option>Reject</datalist></label>
<label class="full">Masalah<textarea name="masalah" required></textarea></label>
<div class="full"><label>Foto lampiran QC Hold<input type="file" id="file" accept="image/*"></label><img id="prev" alt="Foto lampiran" hidden style="max-width:100%;max-height:220px"><button type="button" id="delfoto">Hapus foto</button></div>
<label>Pemberi keputusan<input name="pemberi"></label><label>Tanggal keputusan<input type="date" name="tgl_keputusan"></label>
<label>Nama penanggung jawab (level seksi)<input name="pj"></label><label>Tanggal keluar<input type="date" name="tgl_keluar"></label>
<div class="full"><label>Paraf penanggung jawab</label><canvas id="cv" width="600" height="140"></canvas><button type="button" id="clr">Hapus paraf</button></div>
</div><p id="err" style="color:var(--hold)"></p><button class="pri">Simpan</button> <button type="button" id="cancel">Batal</button></form></dialog>
<dialog id="zoom"><img id="big" alt="Foto lampiran" style="max-width:100%;max-height:75vh;display:block"><button id="tutup">Tutup</button></dialog>
<script>
var data=[],filter="aktif",editId=null,paraf="",foto="",busy=false,draw=false;
var ST={hold:["Di-hold","--hold"],wait:["Harus dipindahkan","--wait"],out:["Sudah keluar","--out"]};
function $(i){return document.getElementById(i)}
function st(r){return r.tgl_keluar?"out":r.keputusan?"wait":"hold"}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function token(){var t=localStorage.getItem("tok");if(!t){t=(prompt("Masukkan API access token")||"").trim();localStorage.setItem("tok",t)}return t}
async function api(method,path,body){
  var r=await fetch("/api/monitor"+path,{method:method,headers:{Authorization:"Bearer "+token(),"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
  var j=await r.json().catch(function(){return{}});
  if(r.status===401)localStorage.removeItem("tok");
  if(!r.ok)throw new Error(j.error||"Gagal ("+r.status+")");
  return j
}
async function load(){$("msg").textContent="Memuat...";try{data=await api("GET","");$("msg").textContent="";render()}catch(e){$("msg").textContent=e.message}}
function render(){
  var sel=$("area").value,areas=[...new Set(data.map(function(r){return r.area}))].sort();
  $("area").innerHTML='<option value="">Semua area</option>'+areas.map(function(a){return "<option>"+esc(a)+"</option>"}).join("");
  $("area").value=areas.includes(sel)?sel:"";
  var base=data.filter(function(r){return !$("area").value||r.area===$("area").value});
  var cards=[["aktif","Masih di area Hold","--nav"],["hold","Menunggu keputusan","--hold"],["wait","Harus dipindahkan","--wait"],["keluar","Sudah keluar","--out"]];
  function match(r,f){var s=st(r);return f==="semua"||(f==="aktif"?s!=="out":f==="keluar"?s==="out":s===f)}
  $("cards").innerHTML=cards.map(function(c){var l=base.filter(function(r){return match(r,c[0])});var pcs=l.reduce(function(a,r){return a+r.jumlah},0);
    return '<button data-f="'+c[0]+'" class="'+(filter===c[0]?"on":"")+'" style="--c:var('+c[2]+')">'+c[1]+"<strong>"+l.length+"</strong>"+pcs+" PCS</button>"}).join("");
  document.querySelectorAll("aside button").forEach(function(b){b.className=b.dataset.f===filter?"on":""});
  var q=$("q").value.toLowerCase();
  var list=base.filter(function(r){return match(r,filter)&&(r.nama+" "+r.pn+" "+r.masalah).toLowerCase().includes(q)});
  $("rows").innerHTML=list.map(function(r){var s=ST[st(r)];return "<tr><td class='st' style='--c:var("+s[1]+")'>"+s[0]+"</td>"+
    [r.tgl_masuk,r.area,r.nama,r.pn,r.jumlah,r.masalah].map(function(v){return "<td>"+esc(v)+"</td>"}).join("")+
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
  $("dlg").showModal()
}
$("f").onsubmit=async function(e){e.preventDefault();var o=Object.fromEntries(new FormData($("f")));o.paraf=paraf;o.foto=foto;if(busy){$("err").textContent="Foto masih diproses, coba Simpan lagi.";return}
  try{await api(editId?"PUT":"POST",editId?"/"+editId:"",o);$("dlg").close();load()}catch(x){$("err").textContent=x.message}};
$("add").onclick=function(){openForm()};$("cancel").onclick=function(){$("dlg").close()};
$("reload").onclick=load;$("key").onclick=function(){localStorage.removeItem("tok");load()};
$("q").oninput=render;$("area").onchange=render;
document.onclick=async function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;
  if(d.f){filter=d.f;render()}
  if(d.edit){var r=await detail(d.edit);if(r)openForm(r)}
  if(d.foto){var x=await detail(d.foto);if(x){$("big").src=x.foto;$("zoom").showModal()}}
  if(d.del&&confirm("Hapus data ini permanen?")){try{await api("DELETE","/"+d.del);load()}catch(x){$("msg").textContent=x.message}}};
load();
</script></body></html>`;

const FIELDS = ["tgl_masuk","area","nama","pn","jumlah","masalah","keputusan","pemberi","tgl_keputusan","pj","paraf","tgl_keluar","foto"];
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

export default {
  async fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (pathname === "/") return new Response(HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    const m = pathname.match(/^\/api\/monitor(?:\/(\d+))?$/);
    if (!m) return json({ error: "Tidak ditemukan" }, 404);

    const secret = (env.API_TOKEN || "").trim();
    const given = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "").trim();
    if (!secret || given !== secret) return json({ error: "Token salah. Klik Ganti token lalu masukkan ulang." }, 401);

    try {
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS monitor_hold (id INTEGER PRIMARY KEY AUTOINCREMENT,
        ${FIELDS.map(f => f + (f === "jumlah" ? " INTEGER" : " TEXT")).join(", ")})`).run();
      // tabel dari versi sebelumnya belum punya kolom foto
      const { results: cols } = await env.DB.prepare("PRAGMA table_info(monitor_hold)").all();
      if (!cols.some(c => c.name === "foto")) await env.DB.prepare("ALTER TABLE monitor_hold ADD COLUMN foto TEXT").run();
      const id = m[1];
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
        const { v, error } = validate(await req.json());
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
};
