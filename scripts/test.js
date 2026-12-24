/* ---------- final test ---------- */
function initFinalTest() {
  var tbox = document.getElementById("tbox");
  var tIdx = 0;
  var tScore = 0;

  function renderTest() {
    tbox.innerHTML = "";
    if (tIdx >= TEST.length) {
      return renderResult();
    }

    var q = TEST[tIdx];
    var pr = el("div", "tprog");
    TEST.forEach(function (_, i) {
      pr.appendChild(el("i", i < tIdx ? "d" : ""));
    });

    tbox.appendChild(pr);
    tbox.appendChild(el("div", "tq", "Вопрос " + (tIdx + 1) + " из " + TEST.length + " · Что значит"));
    tbox.appendChild(el("div", "tphrase", q[0]));

    var opts = el("div", "opts");
    var next = el("button", "btn btn-main tnext", tIdx === TEST.length - 1 ? "Узнать результат →" : "Дальше →");
    next.style.display = "none";

    q[1].forEach(function (o, oi) {
      var b = el("button", "opt", o);
      b.onclick = function () {
        Array.prototype.forEach.call(opts.children, function (x) { x.disabled = true; });
        if (oi === q[2]) {
          b.classList.add("ok");
          tScore++;
        } else {
          b.classList.add("no");
          opts.children[q[2]].classList.add("ok");
        }
        next.style.display = "flex";
      };
      opts.appendChild(b);
    });

    next.onclick = function () {
      tIdx++;
      renderTest();
      var rect = tbox.getBoundingClientRect();
      if (rect.top < 64 || rect.top > window.innerHeight * 0.5) {
        tbox.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    tbox.appendChild(opts);
    tbox.appendChild(next);
  }

  function renderResult() {
    var title, desc;
    if (tScore >= 9) {
      title = "Ты уже звучишь живо! 🔥";
      desc = "Отличный результат. Следующий шаг – использовать эти фразы в настоящем разговоре, без пауз и подглядываний. На уроке мы как раз отработаем это вживую.";
    } else if (tScore >= 6) {
      title = "Хорошая база! 💪";
      desc = "Ты понимаешь большинство фраз. Чтобы они сами приходили в голову в разговоре, нужна практика с живым собеседником. Приходи на урок – потренируем.";
    } else {
      title = "Есть куда расти 🌱";
      desc = "Это нормально: этих фраз нет в учебниках. Повтори карточки и задания, а если хочешь двигаться быстрее – приходи на урок, разберём всё вместе.";
    }

    var r = el("div", "res", '<div class="big">' + tScore + "/" + TEST.length + "</div><h3>" + title + "</h3><p>" + desc + "</p>");
    var bs = el("div", "btns");
    bs.innerHTML = '<a class="btn btn-main" href="' + LESSON_FORM_URL + '" target="_blank" rel="noopener">Записаться на урок →</a>';

    var again = el("button", "btn btn-ghost", "Пройти ещё раз");
    again.onclick = function () {
      tIdx = 0;
      tScore = 0;
      renderTest();
    };

    bs.appendChild(again);
    r.appendChild(bs);
    tbox.appendChild(r);
  }

  renderTest();
}
