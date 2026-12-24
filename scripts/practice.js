/* ---------- block practice exercises ---------- */
function renderPractice(ex) {
  var p = el("div", "prac");
  p.appendChild(el("div", "prac-h", "<span>" + ex.icon + "</span><h4>Практика: " + ex.title + "</h4>"));
  p.appendChild(el("p", "intro", ex.intro));

  if (ex.type === "match") {
    p.appendChild(renderMatch(ex.items));
    return p;
  }

  var score = 0;
  var done = 0;
  var sc = el("div", "score");

  ex.items.forEach(function (it) {
    var t = el("div", "task");
    var q = it[0];
    var qh = "";

    if (ex.tpl === "situ") {
      qh = '<div class="q"><small>Тебе говорят</small><div class="situ">' + q + "</div></div>";
    }
    if (ex.tpl === "before") {
      qh = '<div class="q"><small>Учебник</small><span class="before">' + q + "</span></div>";
    }
    if (ex.tpl === "dlg") {
      var l = q.split("|");
      qh = '<div class="q dlg"><small>Диалог</small><div>' + l[0] + "</div><div>" + l[1].replace("___", '<span class="gap">???</span>') + "</div></div>";
    }

    var chat = null;
    if (ex.tpl === "chat") {
      var l2 = q.split("|");
      chat = el("div", "chat", '<div class="bub in"><small>Kate</small>' + l2[0] + "</div>");
      qh = "";
      t.appendChild(chat);
      t.appendChild(el("div", "goal", "🎯 " + l2[1]));
    }

    if (qh) t.appendChild(el("div", "", qh));

    var opts = el("div", "opts");
    var fb = el("div", "fb");
    var answered = false;

    it[1].forEach(function (o, oi) {
      var bt = el("button", "opt", o);
      bt.onclick = function () {
        if (answered) return;
        if (oi === it[2]) {
          bt.classList.add("ok");
          answered = true;
          done++;
          if (!bt.dataset.miss) score++;
          fb.className = "fb ok";
          fb.innerHTML = "✓ Верно! " + it[3];
          Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; });
          var gp = t.querySelector(".gap");
          if (gp) gp.textContent = o;
          if (chat) chat.appendChild(el("div", "bub out", o));
          if (done === ex.items.length) {
            sc.innerHTML = "Результат блока: " + score + " из " + ex.items.length + (score === ex.items.length ? " 🔥" : " – попробуй повторить карточки выше");
          }
        } else {
          bt.classList.add("no");
          bt.disabled = true;
          Array.prototype.forEach.call(opts.children, function (x) { x.dataset.miss = 1; });
          fb.className = "fb no";
          fb.innerHTML = "Не совсем. Попробуй ещё раз 🙂";
        }
      };
      opts.appendChild(bt);
    });

    t.appendChild(opts);
    t.appendChild(fb);
    p.appendChild(t);
  });

  p.appendChild(sc);
  return p;
}

function renderMatch(items) {
  var wrap = el("div", "task");
  var m = el("div", "match");
  var L = el("div", "col");
  var R = el("div", "col situs");
  var sel = null;
  var left = items.length;
  var fb = el("div", "fb");

  items.forEach(function (it, i) {
    var b = el("button", "mi", it[0]);
    b.dataset.k = i;
    b.onclick = function () {
      if (b.classList.contains("done")) return;
      if (sel) sel.classList.remove("sel");
      sel = b;
      b.classList.add("sel");
    };
    L.appendChild(b);
  });

  shuffle(items.map(function (it, i) { return [it[1], i]; })).forEach(function (s) {
    var b = el("button", "mi", s[0]);
    b.onclick = function () {
      if (b.classList.contains("done") || !sel) return;
      if (+sel.dataset.k === s[1]) {
        sel.classList.remove("sel");
        sel.classList.add("done");
        b.classList.add("done");
        sel = null;
        left--;
        if (!left) {
          fb.className = "fb ok";
          fb.innerHTML = "🔥 Все пары собраны! Ты чувствуешь, где какая фраза уместна.";
        }
      } else {
        b.classList.add("no");
        setTimeout(function () { b.classList.remove("no"); }, 400);
      }
    };
    R.appendChild(b);
  });

  m.appendChild(L);
  m.appendChild(R);
  wrap.appendChild(m);
  wrap.appendChild(fb);
  return wrap;
}
