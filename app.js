(function(){
var S=[].slice.call(document.querySelectorAll("main section")),main=document.querySelector("main");
var V=[],cur=0,spread=false,forced=null,pageNo={},total=0;
function $(i){return document.getElementById(i)}
function t(s){return s.querySelector("h1,h2").textContent.replace(/\s+/g," ").trim()}
(function(){var p=1;S.forEach(function(s){pageNo[s.id]=p;p+=s.classList.contains("span2")?2:1});total=p-1})();
function want(){return forced===null?window.innerWidth>=1100:forced}
function build(){V=[];spread=want();
 if(!spread){S.forEach(function(s){V.push([s])});return}
 V.push([S[0]]);var i=1;
 while(i<S.length){var a=S[i],b=S[i+1];
  if(a.classList.contains("span2")||!b||b.classList.contains("span2")){V.push([a]);i++}else{V.push([a,b]);i+=2}}}
function viewOf(id){for(var k=0;k<V.length;k++)for(var j=0;j<V[k].length;j++)if(V[k][j].id===id)return k;return 0}
function label(k){
 if(!spread)return (k+1)+" / "+S.length;
 var v=V[k],f=pageNo[v[0].id],l=v[v.length-1],e=pageNo[l.id]+(l.classList.contains("span2")?1:0);
 return (f===e?f:f+"–"+e)+" / "+total}
function pn(s){
 if(!spread)return S.indexOf(s)+1;
 var f=pageNo[s.id];return s.classList.contains("span2")?f+"–"+(f+1):f}
function close(){$("idx").classList.remove("on");$("res").classList.remove("on")}
function show(k,noHash){
 cur=Math.max(0,Math.min(V.length-1,k));
 S.forEach(function(s){s.classList.remove("on","solo")});
 V[cur].forEach(function(s){s.classList.add("on");if(V[cur].length===1)s.classList.add("solo")});
 main.classList.toggle("spread",spread);
 $("bm").textContent=spread?"1ページ表示":"見開き表示";
 $("pg").textContent=label(cur);
 $("pv").disabled=cur===0;$("nx").disabled=cur===V.length-1;
 if(!noHash){try{history.replaceState(null,"","#"+V[cur][0].id)}catch(e){}}
 window.scrollTo(0,0)}
function go(id){show(viewOf(id));close()}
function renderIndex(){var il=$("il");il.innerHTML="";
 S.forEach(function(s){var a=document.createElement("a");a.href="#"+s.id;a.textContent=pn(s)+". "+t(s);
  a.onclick=function(e){e.preventDefault();go(s.id)};il.appendChild(a)})}
function rebuild(){var id=V.length?V[cur][0].id:S[0].id;build();renderIndex();show(viewOf(id),true)}
$("bi").onclick=function(){$("idx").classList.add("on")};
$("ci").onclick=close;$("cr").onclick=close;
$("pv").onclick=function(){show(cur-1)};$("nx").onclick=function(){show(cur+1)};
$("bm").onclick=function(){forced=!spread;rebuild()};
window.addEventListener("resize",function(){if(forced===null&&want()!==spread)rebuild()});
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
function fromHash(){var h=location.hash.slice(1);var ok=S.some(function(s){return s.id===h});show(viewOf(ok?h:S[0].id),true)}
window.addEventListener("hashchange",function(){fromHash();setTimeout(function(){window.scrollTo(0,0)},0)});
build();renderIndex();fromHash();setTimeout(function(){window.scrollTo(0,0)},0);
})();
