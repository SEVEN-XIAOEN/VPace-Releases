"use strict";
const $ = s => document.querySelector(s);
const speed = $("#speed");
const presets = [...document.querySelectorAll(".presets button")];
function calculate(){
  const rate = Number(speed.value);
  const minutes = Math.round(600/rate)/10;
  $("#rate").textContent = rate + "×";
  $("#duration").textContent = minutes + " 分钟";
  $("#diff").textContent = rate === 1 ? "原速播放" : (rate > 1 ? "节省 " : "增加 ") + Math.round(Math.abs(60-minutes)*10)/10 + " 分钟";
  presets.forEach(btn=>btn.setAttribute("aria-pressed",parseFloat(btn.textContent)===rate));
}
speed.addEventListener("input",calculate);
presets.forEach(btn=>btn.onclick=()=>{speed.value=parseFloat(btn.textContent);calculate()});
const modes=[...document.querySelectorAll("#modes button")];
function selectMode(i){
  modes.forEach((btn,j)=>btn.setAttribute("aria-pressed",i===j));
  [...$("#instructions").children].forEach((p,j)=>p.hidden=j!==i);
}
modes.forEach((btn,i)=>btn.onclick=()=>selectMode(i));
selectMode(0);
function privacy(){ if(location.hash==="#privacy") $("#privacy").open=true }
window.addEventListener("hashchange",privacy);
privacy();

const root="https://github.com/SEVEN-XIAOEN/VPace-Releases/releases";
function showReleases(list){
  const releases=list.filter(r=>!r.draft&&!r.prerelease&&/^v\d+\.\d+\.\d+$/.test(r.tag_name));
  if(!releases.length) return;
  const latest=releases[0], file="VPace-Setup-"+latest.tag_name.slice(1)+".exe";
  const asset=latest.assets.find(a=>a.name===file&&a.state==="uploaded"&&a.size>0);
  if(asset){
    $(".download").href=root+"/download/"+latest.tag_name+"/"+file;
    $("#version").textContent=latest.tag_name+" · "+(asset.size/1048576).toFixed(1)+" MB";
  }
  const logs=$("#releases");
  logs.replaceChildren();
  for(const r of releases.slice(0,3)){
    const article=document.createElement("article");
    article.className="log";
    const meta=document.createElement("div"), v=document.createElement("b"), date=document.createElement("small");
    v.textContent=r.tag_name;
    date.textContent=r.published_at.slice(0,10);
    meta.append(v,date);
    const info=document.createElement("div"), title=document.createElement("h3"), text=document.createElement("p"), link=document.createElement("a");
    title.textContent=(r.name||"").replace(/^VPace [\d.]+\s*·\s*/,"");
    const bullets=(r.body||"").split("\n").filter(l=>l.startsWith("- ")).map(l=>l.slice(2).replace(/[*`]/g,""));
    text.textContent=bullets.length?bullets.slice(0,2).join(" "):"查看完整更新说明和下载附件。";
    link.href=root+"/tag/"+r.tag_name;
    link.textContent="查看发行说明 ↗";
    info.append(title,text,link);
    article.append(meta,info);logs.append(article);
  }
}
fetch("https://api.github.com/repos/SEVEN-XIAOEN/VPace-Releases/releases?per_page=10",{cache:"no-cache",credentials:"omit"})
.then(response=>{if(!response.ok)throw Error("Release list unavailable");return response.json()})
.then(showReleases).catch(()=>{/* The static link always points at the latest stable release. */});