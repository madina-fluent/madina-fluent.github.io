/* ---------- phrase cards & progress ---------- */
function initPhrases() {
  var known = loadKnown();
  var total = 0;
  var root = document.getElementById("blocks");

  function updateProgress() {
    var k = Object.keys(known).length;
    document.getElementById("pfill").style.width = (k / total * 100) + "%";
    document.getElementById("ptxt").textContent =
      k === total
        ? "🎉 Ты знаешь все " + total + " фраз!"
        : "Ты знаешь " + k + " из " + total + " фраз";
  }

  BLOCKS.forEach(function (b, bi) {
    var blk = el("div", "block");
    blk.id = "block" + (bi + 1);
    blk.appendChild(
      el("div", "block-h", '<div class="num">Блок ' + (bi + 1) + " из " + BLOCKS.length + "</div><h3>" + b.title + "</h3><p>" + b.sub + "</p>")
    );

    var cards = el("div", "cards");
    b.cards.forEach(function (c) {
      total++;
      var id = "p" + total;
      var n = total;
      var card = el("div", "card" + (known[id] ? " known" : ""));
      var lv = LEVELS[c[1]];
      var head = el(
        "button",
        "c-h",
        '<span class="c-n">' + n + '</span><span class="c-t"><b>' + c[0] + "</b><span>" + c[2] + '</span></span><span class="lv ' + lv[0] + '">' + lv[1] + '</span><span class="c-arr">+</span>'
      );
      head.type = "button";
      head.setAttribute("aria-expanded", "false");

      var body = el("div", "c-b");
      var h = "";
      if (c[7]) h += '<div class="trap">⚠️ ' + c[7] + "</div>";
      h += '<div class="def"><em>Meaning</em>' + c[3] + "</div>";
      if (c[4]) h += '<div class="swap"><s>' + c[4] + "</s>→<b>" + c[0] + "</b></div>";
      h += '<div class="ex"><div class="en">' + c[5] + '</div><div class="ruex">' + c[6] + "</div></div>";
      body.innerHTML = h;

      var act = el("div", "c-act");
      var btnKnown = el("button", "kn", known[id] ? "✓ Я знаю" : "Я знаю");
      btnKnown.type = "button";
      btnKnown.onclick = function () {
        known[id] = !known[id];
        if (!known[id]) delete known[id];
        card.classList.toggle("known", !!known[id]);
        btnKnown.textContent = known[id] ? "✓ Я знаю" : "Я знаю";
        saveKnown(known);
        updateProgress();
      };

      act.appendChild(btnKnown);
      body.appendChild(act);
      head.onclick = function () {
        var isOpen = card.classList.toggle("open");
        head.setAttribute("aria-expanded", String(isOpen));
      };

      card.appendChild(head);
      card.appendChild(body);
      cards.appendChild(card);
    });

    blk.appendChild(cards);
    blk.appendChild(renderPractice(b.ex));
    root.appendChild(blk);
  });

  updateProgress();
}
