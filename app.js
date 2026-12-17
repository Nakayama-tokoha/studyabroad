(function(){
var S=[].slice.call(document.querySelectorAll("main section"));
var cur=0,pageNo={},total=0;
function $(i){return document.getElementById(i)}
function t(s){return s.querySelector("h1,h2").textContent.replace(/\s+/g," ").trim()}
(function(){var p=1;S.forEach(function(s){pageNo[s.id]=p;p+=s.classList.contains("span2")?2:1});total=p-1})();
function pn(s){var f=pageNo[s.id];return s.classList.contains("span2")?f+"–"+(f+1):String(f)}
function close(){$("idx").classList.remove("on");$("res").classList.remove("on")}
function idxOf(id){for(var k=0;k<S.length;k++)if(S[k].id===id)return k;return 0}
function show(k,noHash){
 cur=Math.max(0,Math.min(S.length-1,k));
 S.forEach(function(s,j){s.classList.toggle("on",j===cur)});
 $("pg").textContent=pn(S[cur])+" / "+total;
 $("pv").disabled=cur===0;$("nx").disabled=cur===S.length-1;
 if(!noHash){try{history.replaceState(null,"","#"+S[cur].id)}catch(e){}}
 window.scrollTo(0,0)}
function go(id){show(idxOf(id));close()}
var il=$("il");
S.forEach(function(s){var a=document.createElement("a");a.href="#"+s.id;a.textContent=pn(s)+". "+t(s);
 a.onclick=function(e){e.preventDefault();go(s.id)};il.appendChild(a)});
$("bi").onclick=function(){$("idx").classList.add("on")};
$("ci").onclick=close;$("cr").onclick=close;
$("pv").onclick=function(){show(cur-1)};$("nx").onclick=function(){show(cur+1)};
document.querySelectorAll('main a[href^="#"]').forEach(function(a){a.onclick=function(e){e.preventDefault();go(a.getAttribute("href").slice(1))}});
document.addEventListener("keydown",function(e){if(e.target.id==="q")return;if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1)});
var q=$("q");
function search(){
 var v=q.value.trim().toLowerCase(),rl=$("rl");if(!v){close();return}
 rl.innerHTML="";var n=0;
 S.forEach(function(s){
  var tx=s.textContent.replace(/\s+/g," "),p=tx.toLowerCase().indexOf(v);
  if(p<0)return;n++;
  var a=document.createElement("a");a.href="#"+s.id;
  var sn=tx.substr(Math.max(0,p-20),80);
  a.innerHTML="<b></b><small></small>";a.firstChild.textContent=t(s);a.lastChild.textContent="…"+sn+"…";
  a.onclick=function(e){e.preventDefault();go(s.id)};rl.appendChild(a)});
 if(!n)rl.textContent="該当するページがありません。";
 $("idx").classList.remove("on");$("res").classList.add("on")}
q.addEventListener("input",search);
function fromHash(){var h=location.hash.slice(1);var ok=S.some(function(s){return s.id===h});show(idxOf(ok?h:S[0].id),true);setTimeout(function(){window.scrollTo(0,0)},0)}
window.addEventListener("hashchange",fromHash);
fromHash();
})();
