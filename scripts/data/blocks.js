/* [фраза, уровень 1-3, перевод, определение, вместо (учебник), пример EN, пример RU, ловушка] */
var BLOCKS = [
  {
    title: "Живые реакции",
    sub: "Как реагировать в разговоре, чтобы звучать как носитель, а не как диктор.",
    cards: [
      ["Tell me about it.", 2, "И не говори! Мне ли не знать", "I totally understand – I have the same experience.", "", "– This traffic is crazy! – Tell me about it. I was stuck for an hour.", "– Пробки просто сумасшедшие! – И не говори. Я час простоял(а).", "Это не «расскажи мне»! Так соглашаются с жалобой."],
      ["You can say that again.", 2, "Точно подмечено! Ещё бы!", "I completely agree with you.", "", "– It's so cold today! – You can say that again!", "– Сегодня так холодно! – Ещё бы!", "Тебя не просят повторить – это горячее согласие."],
      ["Good call.", 1, "Правильно решил(а), хорошая идея", "That was a smart decision.", "", "– I took an umbrella. – Good call, it's going to rain.", "– Я взял(а) зонт. – Правильно, будет дождь.", ""],
      ["That's a bummer.", 2, "Обидно. Вот облом", "That's disappointing.", "What a pity.", "– The concert was cancelled. – Oh, that's a bummer.", "– Концерт отменили. – Ох, вот облом.", ""],
      ["Fair enough.", 2, "Справедливо. Принято", "OK, that's reasonable – I accept it.", "", "– I can't come, I have to work. – Fair enough.", "– Не смогу прийти, надо работать. – Понимаю, справедливо.", ""],
      ["Same here.", 1, "У меня так же", "It's the same for me.", "Me too, I have the same situation.", "– I'm so hungry. – Same here!", "– Я такой голодный! – Я тоже!", ""],
      ["No kidding?", 1, "Серьёзно? Да ты что!", "Really? Are you serious?", "Is it true?", "– I'm moving to Canada. – No kidding? That's amazing!", "– Я переезжаю в Канаду. – Да ты что? Это потрясающе!", ""],
      ["Fingers crossed!", 1, "Держу кулачки!", "I hope it goes well.", "I wish you good luck.", "– I have a job interview tomorrow. – Fingers crossed!", "– У меня завтра собеседование. – Держу кулачки!", ""],
      ["Easier said than done.", 2, "Легко сказать", "It sounds easy, but it's hard to do.", "", "– Just stop worrying! – Easier said than done.", "– Просто перестань переживать! – Легко сказать.", ""],
      ["I'm all ears.", 2, "Я весь(вся) внимание", "I'm ready to listen carefully.", "I am listening to you.", "– I have some news. – I'm all ears!", "– У меня есть новости. – Я вся внимание!", ""]
    ],
    ex: {
      type: "mcq",
      tpl: "situ",
      icon: "💬",
      title: "Как ответишь?",
      intro: "Собеседник что-то говорит. Выбери самую естественную реакцию.",
      items: [
        ["«I have my driving test tomorrow.»", ["Fingers crossed!", "That's a bummer.", "Same here."], 0, "Fingers crossed – так желают удачи заранее."],
        ["«My laptop broke right before the deadline.»", ["Good call.", "That's a bummer.", "I'm all ears."], 1, "That's a bummer – сочувствие: «вот облом»."],
        ["«Mondays are the worst!»", ["No kidding?", "Easier said than done.", "Tell me about it."], 2, "Tell me about it – согласие с жалобой: «и не говори!»."],
        ["«I can't join, I have to pick up my kid.»", ["Fair enough.", "You can say that again.", "I'm all ears."], 0, "Fair enough – «понимаю, справедливо»."]
      ]
    }
  },
  {
    title: "Вместо учебника",
    sub: "Замены, после которых твоя речь сразу звучит по-другому.",
    cards: [
      ["I'm good, thanks.", 1, "Нет, спасибо (мне не нужно)", "A polite way to say no to an offer.", "No, thank you.", "– Do you want more coffee? – I'm good, thanks.", "– Хочешь ещё кофе? – Нет, спасибо, мне хватит.", "Это не «я хороший»! Так вежливо отказываются."],
      ["Could I get…?", 1, "Можно мне…?", "A polite way to order in a café or shop.", "I want…", "Could I get a latte, please?", "Можно мне латте, пожалуйста?", ""],
      ["I'm running late.", 1, "Я опаздываю", "I'm going to be late.", "I will be late.", "Sorry, I'm running late – I'll be there in ten minutes.", "Извини, опаздываю – буду через десять минут.", ""],
      ["It slipped my mind.", 2, "Совсем вылетело из головы", "I forgot (by accident).", "I forgot.", "Sorry I didn't call you back – it slipped my mind.", "Прости, что не перезвонил(а) – совсем вылетело из головы.", ""],
      ["I'm swamped.", 2, "Я завален(а) делами", "I have too much work.", "I am very busy.", "Can we talk tomorrow? I'm swamped today.", "Можем поговорить завтра? Сегодня у меня завал.", ""],
      ["I'm beat.", 2, "Я без сил", "I'm very tired.", "I am very tired.", "What a day! I'm beat. I'm going to bed.", "Ну и денёк! Я без сил. Иду спать.", "Не «меня побили» – просто очень устал(а)."],
      ["It's been ages!", 1, "Сто лет не виделись!", "It's been a very long time.", "I haven't seen you for a long time.", "Anna! It's been ages! How are you?", "Анна! Сто лет не виделись! Как ты?", ""],
      ["What have you been up to?", 2, "Чем занимался(ась) всё это время?", "What have you been doing lately?", "What news?", "Hey! What have you been up to? – Not much, just work.", "Привет! Чем занимался? – Да особо ничем, работа.", ""],
      ["It's on me.", 1, "Я угощаю", "I'll pay for this.", "I will pay for you.", "Put your wallet away – it's on me!", "Убери кошелёк – я угощаю!", ""],
      ["Not really.", 1, "Да не особо", "A soft, friendly «no».", "No.", "– Do you like horror movies? – Not really.", "– Любишь ужастики? – Да не особо.", ""]
    ],
    ex: {
      type: "mcq",
      tpl: "before",
      icon: "🔁",
      title: "Переведи на живой",
      intro: "Перед тобой учебниковая фраза. Выбери, как сказал бы носитель.",
      items: [
        ["No, thank you. <span style='font-weight:500;font-size:14px;color:var(--mocha)'>(на вопрос «More tea?»)</span>", ["I'm fine.", "I'm good, thanks.", "I'm beat."], 1, "I'm good, thanks – вежливое «нет, спасибо»."],
        ["I want a cappuccino.", ["Give me cappuccino.", "I'm down for a cappuccino.", "Could I get a cappuccino, please?"], 2, "Could I get…? – так заказывают в кафе."],
        ["I am very tired.", ["I'm beat.", "I'm swamped.", "It's on me."], 0, "I'm beat – «я без сил». I'm swamped – это про завал на работе."],
        ["I forgot about it.", ["It's been ages.", "It slipped my mind.", "Not really."], 1, "It slipped my mind – «вылетело из головы»."]
      ]
    }
  },
  {
    title: "Когда завис или не понял",
    sub: "Фразы-спасатели: дают время подумать и не дают разговору оборваться.",
    cards: [
      ["Sorry, I didn't catch that.", 1, "Простите, не расслышал(а)", "I didn't hear or understand what you said.", "I don't understand.", "Sorry, I didn't catch that. Could you say it again?", "Простите, не расслышал(а). Можете повторить?", ""],
      ["It's on the tip of my tongue.", 2, "Вертится на языке", "I almost remember the word, but not quite.", "", "What's the name of that actor? It's on the tip of my tongue!", "Как зовут того актёра? Вертится на языке!", ""],
      ["How do I put it…", 2, "Как бы это сказать…", "I'm looking for the right words.", "Ehm… ehm…", "It was… how do I put it… a strange evening.", "Это был… как бы это сказать… странный вечер.", ""],
      ["Bear with me.", 2, "Секунду, потерпите немного", "Please be patient for a moment.", "Wait, please.", "Bear with me, I'm looking for the file.", "Секундочку, я ищу файл.", "Медведь тут ни при чём :)"],
      ["Off the top of my head…", 3, "Навскидку… С ходу…", "Without checking or thinking for long.", "", "Off the top of my head, I'd say about 50 people came.", "Навскидку, пришло человек 50.", ""],
      ["It doesn't ring a bell.", 2, "Мне это ни о чём не говорит", "I don't remember it; it's not familiar.", "I don't remember.", "– Do you know Mark Stevens? – Hmm, it doesn't ring a bell.", "– Знаешь Марка Стивенса? – Хм, не припоминаю.", ""],
      ["Correct me if I'm wrong…", 2, "Поправь меня, если ошибаюсь…", "I think this is true, but I'm not 100% sure.", "", "Correct me if I'm wrong, but the meeting is at 3?", "Поправь меня, если ошибаюсь, но встреча в три?", ""],
      ["What I mean is…", 1, "Я имею в виду…", "Let me explain it in other words.", "", "I don't hate it. What I mean is, it's not my favorite.", "Я не то чтобы это ненавижу. Я имею в виду, это не моё любимое.", ""],
      ["Long story short…", 2, "Короче говоря…", "Here's only the main point.", "", "Long story short, we missed the flight.", "Короче, мы опоздали на самолёт.", ""],
      ["Let me sleep on it.", 2, "Дай подумать до завтра", "I need time to think before I decide.", "I need to think.", "It's a great offer, but let me sleep on it.", "Отличное предложение, но дай мне подумать до завтра.", ""]
    ],
    ex: {
      type: "mcq",
      tpl: "dlg",
      icon: "🛟",
      title: "Спаси разговор",
      intro: "Персонаж завис. Вставь фразу, которая спасёт диалог.",
      items: [
        ["– Do you remember Kate from school?|– Hmm… ___ . Kate who?", ["Long story short", "It doesn't ring a bell", "Let me sleep on it"], 1, "It doesn't ring a bell – «не припоминаю»."],
        ["– What's the word for that thing… ugh,|___ !", ["it's on the tip of my tongue", "bear with me", "what I mean is"], 0, "It's on the tip of my tongue – слово «вертится на языке»."],
        ["– So what happened at the airport?|– ___ , we missed our flight.", ["Correct me if I'm wrong", "Off the top of my head", "Long story short"], 2, "Long story short – «короче говоря», сразу к сути."],
        ["– Do you want the job?|– It's a big decision. ___ .", ["Let me sleep on it", "Sorry, I didn't catch that", "It doesn't ring a bell"], 0, "Let me sleep on it – «дай подумать до завтра»."]
      ]
    }
  },
  {
    title: "Планы и приглашения",
    sub: "Как согласиться, вежливо отказаться или перенести – без неловкости.",
    cards: [
      ["I'm down! / Count me in!", 1, "Я в деле! Я за!", "Yes, I want to join.", "Yes, I agree to go.", "– Pizza tonight? – I'm down!", "– Пицца вечером? – Я за!", ""],
      ["I'll pass.", 1, "Я, пожалуй, пас", "No, thanks – I won't join.", "I don't want.", "– Want to go jogging at 6 a.m.? – I'll pass.", "– Побегаем в 6 утра? – Я пас.", ""],
      ["Let's play it by ear.", 3, "Давай решим по ситуации", "Let's decide later, depending on how things go.", "", "We don't need a plan for Saturday. Let's play it by ear.", "Не нужно планировать субботу. Решим по ходу.", ""],
      ["Can I take a rain check?", 3, "Можно перенесём?", "Can we do it another time?", "", "I'm so tired tonight. Can I take a rain check?", "Я так устал(а) сегодня. Давай в другой раз?", "Дождь тут ни при чём – так переносят встречу."],
      ["Sounds like a plan!", 1, "Договорились!", "Good idea, let's do it.", "OK, I agree.", "– Let's meet at 7 at the café. – Sounds like a plan!", "– Встречаемся в 7 в кафе. – Договорились!", ""],
      ["Works for me.", 1, "Мне подходит", "That's fine for me.", "It is comfortable for me.", "– How about Friday? – Works for me.", "– Как насчёт пятницы? – Мне подходит.", ""],
      ["No rush.", 1, "Не торопись, не к спеху", "You don't need to hurry.", "", "Send me the photos when you can. No rush!", "Пришли фото, когда сможешь. Не к спеху!", ""],
      ["Keep me posted.", 2, "Держи меня в курсе", "Tell me the news when you know more.", "", "Let me know about the job. Keep me posted!", "Дай знать насчёт работы. Держи в курсе!", ""],
      ["Let's call it a day.", 2, "На сегодня хватит", "Let's stop working for today.", "", "It's 9 p.m. Let's call it a day.", "Уже девять вечера. На сегодня хватит.", ""],
      ["I'll let you go.", 2, "Не буду тебя задерживать", "A polite way to end a phone call.", "Bye, I have to go.", "Okay, I'll let you go. Talk soon!", "Ладно, не буду тебя задерживать. До связи!", ""]
    ],
    ex: {
      type: "mcq",
      tpl: "chat",
      icon: "📱",
      title: "Чат с другом",
      intro: "Кейт пишет тебе в мессенджере. Выбери ответ, который подходит под задачу.",
      items: [
        ["Movie night at my place on Friday? 🍿|Задача: согласись", ["I'll pass.", "I'm down!", "No rush."], 1, "I'm down! – «я в деле!»."],
        ["Wanna go to the gym at 6 a.m. tomorrow? 😅|Задача: откажись", ["I'll pass, haha.", "Sounds like a plan!", "Keep me posted."], 0, "I'll pass – лёгкое «я пас»."],
        ["Dinner tonight?|Задача: ты очень устал(а) – предложи перенести", ["Works for me.", "Let's call it a day.", "Can I take a rain check?"], 2, "Can I take a rain check? – «давай в другой раз?»."],
        ["I'll find out about the apartment next week!|Задача: попроси рассказать новости", ["I'll let you go.", "Keep me posted!", "I'm down!"], 1, "Keep me posted – «держи меня в курсе»."]
      ]
    }
  },
  {
    title: "Мнение мягко и по-взрослому",
    sub: "Как спорить, соглашаться и говорить «мне не нравится» – вежливо и естественно.",
    cards: [
      ["Don't get me wrong…", 2, "Пойми меня правильно…", "I don't want you to misunderstand me.", "", "Don't get me wrong, I love my job, but I need a break.", "Пойми меня правильно, я люблю свою работу, но мне нужен отдых.", ""],
      ["I see where you're coming from.", 3, "Понимаю, почему ты так думаешь", "I understand your point of view.", "I understand you.", "I see where you're coming from, but I still disagree.", "Понимаю твою точку зрения, но всё равно не согласен(на).", "Это не «откуда ты приехал» :)"],
      ["You've got a point.", 2, "Тут ты прав(а)", "What you said is true or reasonable.", "You are right.", "– It's cheaper to cook at home. – You've got a point.", "– Дома готовить дешевле. – Тут ты прав(а).", ""],
      ["I'm torn.", 2, "Разрываюсь, не могу решить", "I can't choose between two options.", "I can't decide.", "Paris or Rome? I'm torn!", "Париж или Рим? Не могу решить!", ""],
      ["It's not my cup of tea.", 2, "Это не моё", "I don't really like it.", "I don't like it.", "Opera is not my cup of tea.", "Опера – это не моё.", ""],
      ["To be fair…", 2, "Справедливости ради…", "Used to add a point that makes things more balanced.", "", "The hotel was old, but to be fair, it was very clean.", "Отель был старый, но справедливости ради, очень чистый.", ""],
      ["I'm not a big fan of…", 1, "Я не особо люблю…", "A soft way to say you don't like something.", "I don't like…", "I'm not a big fan of spicy food.", "Я не особо люблю острое.", ""],
      ["It's not a big deal.", 1, "Ничего страшного, пустяки", "It's not important – don't worry.", "", "– I'm sorry I'm late! – It's not a big deal.", "– Прости, я опоздал(а)! – Ничего страшного.", ""],
      ["Speaking of which…", 3, "Кстати, об этом…", "Connected to what we just said…", "By the way…", "I need a holiday. Speaking of which, where are you going this summer?", "Мне нужен отпуск. Кстати, а ты куда летом?", ""],
      ["At the end of the day…", 3, "В конечном счёте…", "When everything is considered, the most important thing is…", "In conclusion…", "At the end of the day, it's your decision.", "В конечном счёте, решать тебе.", ""]
    ],
    ex: {
      type: "match",
      icon: "🧩",
      title: "Найди пару",
      intro: "Нажми на фразу, а потом на ситуацию, где она уместна.",
      items: [
        ["It's not my cup of tea.", "Тебя зовут на рыбалку, а ты её не любишь"],
        ["I'm torn.", "Не можешь выбрать между двумя путёвками"],
        ["It's not a big deal.", "Друг извиняется, что пролил воду"],
        ["I see where you're coming from.", "Понимаешь собеседника, хоть и не согласен(на)"],
        ["Speaking of which…", "Плавно переходишь к связанной теме"]
      ]
    }
  }
];
