(function() {
  var gaId = "G-BRS7GJF9PC";

  // gtag.js スクリプト要素を動的に作成
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + gaId;
  document.head.appendChild(script);

  // dataLayer と gtag 関数の初期化
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', gaId);
})();
