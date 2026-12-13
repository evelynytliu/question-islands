/* 預覽還沒上線的新島：網址加 ?preview=<島的 id>，例如 ?preview=mirror。
   會依序載入這座島自己的四個檔案（沒有的檔案會在主控台出現 404，建議四個都建）：
   css/<id>.css、js/art-<id>.js、js/islands/<id>.js、js/games/<id>.js
   這支要放在 app.js 前面；正式上線時，把那座島的檔案直接寫進 index.html，並在 app.js 的 SEAS 把它改成 st: 'open'。 */
(function () {
  var m = location.search.match(/[?&]preview=(\w+)/); if (!m) return;
  var id = m[1], t = Date.now(); if (id === 'all') return;
  document.write('<link rel="stylesheet" href="css/' + id + '.css?t=' + t + '">' +
    ['js/art-' + id + '.js', 'js/islands/' + id + '.js', 'js/games/' + id + '.js']
      .map(function (s) { return '<script src="' + s + '?t=' + t + '"><\/script>'; }).join(''));
})();
