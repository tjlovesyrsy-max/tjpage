(function () {
  var s = document.createElement("style");
  s.textContent =
    ".mb{display:none;font-size:22px;background:none;border:0;cursor:pointer;color:#111827;-webkit-tap-highlight-color:rgba(109,40,217,0.12);touch-action:manipulation}" +
    "@media(max-width:900px){.mb{display:block}.nav-links.open{display:flex!important;position:absolute;top:68px;left:0;right:0;flex-direction:column;background:#fff;padding:16px;box-shadow:0 8px 16px rgba(0,0,0,0.12);z-index:45}}" +
    ".pb{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#4C1D95;color:#fff;padding:12px 12px calc(12px + env(safe-area-inset-bottom,0px));text-align:center;font-weight:800;font-size:14px}" +
    "@media(min-width:901px){.pb{display:none}}" +
    ".sm-top{position:fixed;right:20px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:65;width:44px;height:44px;border-radius:999px;border:1.5px solid #DDD6FE;background:rgba(255,255,255,0.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#5B21B6;font-size:18px;font-weight:800;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 6px 18px rgba(109,40,217,0.18);opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .2s ease,transform .2s ease,background .15s ease,color .15s ease;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:rgba(109,40,217,0.12);touch-action:manipulation}" +
    ".sm-top:hover{background:#6D28D9;color:#FFFFFF;border-color:#6D28D9}" +
    ".sm-top.is-visible{opacity:1;pointer-events:auto;transform:translateY(0)}" +
    ".sm-top.no-bar{bottom:calc(24px + env(safe-area-inset-bottom,0px))}" +
    "@media(max-width:900px){.sm-top{right:14px;bottom:calc(84px + env(safe-area-inset-bottom,0px));width:40px;height:40px;font-size:16px}.sm-top.no-bar{bottom:calc(20px + env(safe-area-inset-bottom,0px))}.sm-top.has-pb{bottom:calc(62px + env(safe-area-inset-bottom,0px))}}";
  document.head.appendChild(s);

  var nav = document.querySelector(".nav-links");
  if (nav && nav.parentNode) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "mb";
    b.textContent = "☰";
    b.setAttribute("aria-label", "메뉴");
    b.onclick = function () { nav.classList.toggle("open"); };
    nav.onclick = function () { nav.classList.remove("open"); };
    nav.parentNode.appendChild(b);
  }

  var m = document.getElementById("sumMonthly");
  if (m) {
    var p = document.createElement("div");
    p.className = "pb";
    document.body.appendChild(p);
    document.body.style.paddingBottom = "calc(96px + env(safe-area-inset-bottom, 0px))";
    var u = function () { p.textContent = "예상 월 " + m.textContent; };
    u();
    if (typeof MutationObserver !== "undefined") {
      new MutationObserver(u).observe(m, { childList: true, subtree: true, characterData: true });
    }
  }

  var topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "sm-top";
  if (!document.querySelector(".fixed-bar")) {
    topBtn.classList.add(m ? "has-pb" : "no-bar");
  }
  topBtn.setAttribute("aria-label", "맨 위로 이동");
  topBtn.setAttribute("title", "맨 위로");
  topBtn.textContent = "↑";
  topBtn.addEventListener("click", function () {
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  });
  document.body.appendChild(topBtn);

  function toggleTop() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > 300) {
      topBtn.classList.add("is-visible");
    } else {
      topBtn.classList.remove("is-visible");
    }
  }
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();
})();
