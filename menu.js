(function(){
var s=document.createElement("style");
s.textContent=".mb{display:none;font-size:22px;background:none;border:0}@media(max-width:900px){.mb{display:block}.nav-links.open{display:flex!important;position:absolute;top:68px;left:0;right:0;flex-direction:column;background:#fff;padding:16px;box-shadow:0 8px 16px #0002}}.pb{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#4C1D95;color:#fff;padding:12px;text-align:center;font-weight:800}@media(min-width:901px){.pb{display:none}}";
document.head.appendChild(s);
var nav=document.querySelector(".nav-links"),b=document.createElement("button");
b.type="button";b.className="mb";b.textContent="☰";b.setAttribute("aria-label","메뉴");
b.onclick=function(){nav.classList.toggle("open")};
nav.onclick=function(){nav.classList.remove("open")};
nav.parentNode.appendChild(b);
var m=document.getElementById("sumMonthly");
if(m){var p=document.createElement("div");p.className="pb";document.body.appendChild(p);document.body.style.paddingBottom="96px";
var u=function(){p.textContent="예상 월 "+m.textContent};u();new MutationObserver(u).observe(m,{childList:true,subtree:true});}
})();
