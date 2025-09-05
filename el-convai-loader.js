(function () {
  var p = location.pathname;
  var shouldRun =
    p === "/howto" ||
    p.startsWith("/howto/") ||
    location.href.includes("/howto?") ||
    location.href.includes("/howto#");
  if (!shouldRun) return;

  if (!document.getElementById("el-convai")) {
    var el = document.createElement("elevenlabs-convai");
    el.setAttribute("agent-id", "2gYciqAhuaEZBKPx5EjL");
    el.id = "el-convai";
    document.body.appendChild(el);
  }

  if (!document.querySelector('script[src*="@elevenlabs/convai-widget-embed"]')) {
    var s = document.createElement("script");
    s.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
    s.async = true;
    s.type = "text/javascript";
    document.body.appendChild(s);
  }
})();
