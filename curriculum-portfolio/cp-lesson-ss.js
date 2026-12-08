/* WS13 self-paced lesson: "Goods and Services on Maple Street" (Grades 2–3,
   social studies). One screen at a time, a short narrated video (shown here as
   a captioned animatic), a hint on every practice answer, a mastery check that
   sends a student back to the matching video scene before a second form, and
   a student-facing accessibility toolbar. Events stay in this browser. */
(function () {
  "use strict";
  var root = document.getElementById("lesson");
  if (!root) return;
  var frame = document.querySelector(".l-frame");

  /* ---------------- Content ---------------- */
  var VIDEO = [
    { id: "v1", time: "0:00–0:12", onscreen: "Goods and services",
      picture: "Lin, a mail carrier with a mailbag, waves from the sidewalk. Behind her is a row of shops: a bakery, a barbershop, a shoe store and the town library.",
      lines: ["Hi! I'm Lin. I deliver the mail on Maple Street.", "Every day I see people buying and getting two kinds of things: goods and services."] },
    { id: "v2", time: "0:12–0:30", onscreen: "A good is a thing you can hold.",
      picture: "Inside the bakery, a hand lifts a loaf of bread into a paper bag. Then quick pictures of shoes, a book and an apple, each with a check mark.",
      lines: ["Goods are things you can hold, touch and take home.", "Bread from the bakery is a good.", "So are shoes, a book and an apple."] },
    { id: "v3", time: "0:30–0:50", onscreen: "A service is a job someone does for you.",
      picture: "In the barbershop, a barber trims a boy's hair. The boy smiles at the mirror. Then a vet listens to a dog's heart.",
      lines: ["Services are jobs people do for you.", "When the barber cuts your hair, you don't take home a thing. You get a job done for you.", "That's a service. So is a checkup at the vet."] },
    { id: "v4", time: "0:50–1:10", onscreen: "Ask: What do I get?",
      picture: "Split screen. Left: the barber's scissors with a question mark. Right: the baker taking bread out of an oven, then the bread in a bag.",
      lines: ["Here's the tricky part. The barber uses scissors, but you are not buying the scissors.", "Ask: what do I get? You get a haircut. That's a service.", "And a baker works hard to make bread, but you take home the bread. That's a good."] },
    { id: "v5", time: "1:10–1:28", onscreen: "Our town gives services too.",
      picture: "Lin walks past the town library, where a librarian hands a girl a book. A fire truck is parked by a hydrant. Lin drops letters into a mailbox.",
      lines: ["Some services come from our government.", "The town library lends books, and firefighters keep us safe.", "And the mail I deliver comes from the United States Postal Service. Those are all services."] },
    { id: "v6", time: "1:28–1:40", onscreen: "Can I hold it? Good. Is it a job done for me? Service.",
      picture: "Lin holds up two signs, one reading GOOD with a picture of bread and one reading SERVICE with a picture of a haircut.",
      lines: ["So remember: can you hold it and take it home? It's a good.", "Is it a job someone does for you? It's a service.", "Now it's your turn!"] }
  ];

  var STORY = [
    "On Saturday, Mia and her dad walked down Maple Street. First they stopped at the bakery. Dad bought a loaf of bread and two muffins.",
    "Next they went to the barbershop. Mr. Cole cut Mia's hair. He used scissors and a comb, but Mia did not take them home. She took home a new haircut!",
    "Then they stopped at the town library. The librarian helped Mia find a book about dogs. Mia could borrow it for free for three weeks.",
    "On the way home, they saw two firefighters checking a fire hydrant. They wanted to be sure there would be water if a fire ever started."
  ];

  var TAGS = {
    svcAsGood: "Called a service a good",
    goodAsSvc: "Called a good a service",
    place: "Named a place, not a good or service",
    notintext: "Not what the story says"
  };

  /* Practice sort: every card has its own hint, and every wrong answer has its own message. */
  var SORT = [
    { id: "s1", t: "A loaf of bread from the bakery", key: "good", hint: "Could you carry it home in a bag?",
      why: "You can hold bread and take it home, so it is a good." },
    { id: "s2", t: "A haircut at the barbershop", key: "service", hint: "What do you take home: the scissors, or a job done for you?",
      why: "The barber does a job for you. You don't take home the scissors, so a haircut is a service." },
    { id: "s3", t: "A new pair of shoes", key: "good", hint: "Can you put them in a box and carry them?",
      why: "Shoes are a thing you can hold and take home, so they are a good." },
    { id: "s4", t: "The vet gives your dog a checkup", key: "service", hint: "Is the vet giving you a thing, or doing a job?",
      why: "The vet does a job for you and your dog. That is a service." },
    { id: "s5", t: "Fixing a flat tire on your bike", key: "service", hint: "You already own the bike. What does the repair person give you?",
      why: "The bike was already yours. The repair person does a job, so fixing it is a service." },
    { id: "s6", t: "A book you buy at the bookstore", key: "good", hint: "Someone worked to write it, but what do you take home?",
      why: "A person wrote the book, but you take home the book itself. That makes it a good." }
  ];
  var SORT_FB = {
    good: "Not quite. You called a service a good. Look for the job someone does for you, not the tools they use.",
    service: "Not quite. You called a good a service. Someone worked to make it, but you take the thing home."
  };

  var READQ = [
    { id: "r1", stem: "In the story, what did Mia get at the barbershop?", hint: "Look at paragraph 2. What does it say Mia took home?",
      opts: [
        { t: "A good: scissors and a comb", tag: "svcAsGood", fb: "Mr. Cole used the scissors and comb, but Mia did not take them home. What did she get?" },
        { t: "The barbershop", tag: "place", fb: "The barbershop is the place where it happened. What did Mia get there?" },
        { t: "A service: a haircut", ok: true, fb: "Yes. Mr. Cole did a job for Mia. A haircut is a service." } ] },
    { id: "r2", stem: "Which service in the story comes from the town?", hint: "Look at paragraph 3. Which place is run by the town?",
      opts: [
        { t: "The librarian helping Mia find a book", ok: true, fb: "Yes. The town library gives this service for free." },
        { t: "The muffins from the bakery", tag: "goodAsSvc", fb: "Muffins are something you can hold and take home, so they are a good. Look for a job the town does." },
        { t: "Mr. Cole cutting Mia's hair", tag: "notintext", fb: "That is a service, but the story does not say the town runs the barbershop. Which place does the story say belongs to the town?" } ] }
  ];

  var FORMS = {
    A: [
      { id: "A1", std: "D2.Eco.3.K-2", stem: "A dentist cleans Sam's teeth. What did Sam get?",
        opts: [ { t: "A good, because the dentist uses tools", tag: "svcAsGood" }, { t: "A service, because the dentist did a job for Sam", ok: true }, { t: "The dentist's office", tag: "place" } ] },
      { id: "A2", std: "D2.Eco.4.K-2", stem: "Which one is a good?",
        opts: [ { t: "A box of crayons", ok: true }, { t: "A piano lesson", tag: "svcAsGood" }, { t: "The toy store", tag: "place" } ] },
      { id: "A3", std: "D2.Eco.4.K-2", stem: "Which one is a service?",
        opts: [ { t: "A bag of apples", tag: "goodAsSvc" }, { t: "The farm stand", tag: "place" }, { t: "Washing a family's car", ok: true } ] },
      { id: "A4", std: "D2.Eco.3.K-2", stem: "A baker makes a birthday cake, and you take the cake home. What did you buy?",
        opts: [ { t: "The bakery", tag: "place" }, { t: "A good: the cake", ok: true }, { t: "A service, because the baker worked hard", tag: "goodAsSvc" } ] },
      { id: "A5", std: "D2.Eco.12.K-2", stem: "Which one is a service the town gives?",
        opts: [ { t: "The shovel a road worker uses", tag: "goodAsSvc" }, { t: "The town hall building", tag: "place" }, { t: "Fixing holes in the street", ok: true } ] }
    ],
    B: [
      { id: "B1", std: "D2.Eco.3.K-2", stem: "A coach teaches a team to play soccer. What did the team get?",
        opts: [ { t: "A good, because the team uses a ball", tag: "svcAsGood" }, { t: "A service, because the coach did a job for the team", ok: true }, { t: "The soccer field", tag: "place" } ] },
      { id: "B2", std: "D2.Eco.4.K-2", stem: "Which one is a good?",
        opts: [ { t: "A swimming lesson", tag: "svcAsGood" }, { t: "The grocery store", tag: "place" }, { t: "A jar of honey", ok: true } ] },
      { id: "B3", std: "D2.Eco.4.K-2", stem: "Which one is a service?",
        opts: [ { t: "Walking a neighbor's dog", ok: true }, { t: "A leash for a dog", tag: "goodAsSvc" }, { t: "The pet shop", tag: "place" } ] },
      { id: "B4", std: "D2.Eco.3.K-2", stem: "A farmer grows tomatoes, and you buy a basket of them. What did you buy?",
        opts: [ { t: "A service, because the farmer worked hard", tag: "goodAsSvc" }, { t: "The farm", tag: "place" }, { t: "A good: the tomatoes", ok: true } ] },
      { id: "B5", std: "D2.Eco.12.K-2", stem: "Which one is a service the town gives?",
        opts: [ { t: "A trash can from a store", tag: "goodAsSvc" }, { t: "Town workers picking up trash each week", ok: true }, { t: "The town hall building", tag: "place" } ] }
    ]
  };

  /* More help: each error sends the student back to the video scene that teaches it. */
  var HELP = {
    svcAsGood: { title: "Look at the job, not the tools", scene: 3,
      body: "Lots of jobs use tools. A dentist uses a mirror and a barber uses scissors. But you don't take the tools home. Ask: <strong>what do I get?</strong> If you get a job done for you, it is a service.",
      item: { stem: "A window washer cleans the school's windows. What did the school get?", hint: "Does the school keep the bucket and sponge?",
        opts: [ { t: "A service: clean windows", ok: true, fb: "Yes. The washer did a job for the school. That is a service." }, { t: "A good: a bucket and sponge", fb: "The washer takes the bucket and sponge home. The school got a job done." } ] } },
    goodAsSvc: { title: "What do you take home?", scene: 3,
      body: "People work hard to make goods. A baker bakes and a farmer grows. But if you take <strong>a thing</strong> home, what you bought is a good, even though someone worked to make it.",
      item: { stem: "A potter makes a bowl, and you buy it. What did you buy?", hint: "Can you hold the bowl in your hands?",
        opts: [ { t: "A service, because the potter worked hard", fb: "The potter did work, but you take home the bowl. You can hold it." }, { t: "A good: the bowl", ok: true, fb: "Yes. You can hold the bowl and take it home. It is a good." } ] } },
    place: { title: "A store is where you buy it", scene: 1,
      body: "A bakery, a farm stand and a town hall are <strong>places</strong>. Goods and services are what you get there. Ask: <strong>what did I get at this place?</strong>",
      item: { stem: "You go to the shoe store and buy sneakers. What did you buy?", hint: "Did you take the store home, or something from it?",
        opts: [ { t: "The shoe store", fb: "The store is where you went. What did you carry out of it?" }, { t: "A good: the sneakers", ok: true, fb: "Yes. The store is the place, and the sneakers are the good you bought." } ] } },
    notintext: { title: "Check the story", scene: 4,
      body: "Some answers are true in real life but are not in the story. Find the sentence in the story before you choose.",
      item: { stem: "In the story, who checked the fire hydrant?", hint: "Look at the last paragraph of the story.",
        opts: [ { t: "The firefighters", ok: true, fb: "Yes. Paragraph 4 says two firefighters checked the hydrant." }, { t: "Mia's dad", fb: "Mia's dad walked by, but the story says someone else checked the hydrant." } ] } }
  };

  /* ---------------- State and event log ---------------- */
  function fresh() { return { screen: 0, hintsOpened: 0, shown: 0, form: "A", attempts: 0 }; }
  var S = fresh();
  var LOG = [];
  var t0 = Date.now();
  function emit(verb, object, result) {
    var st = { actor: "learner-demo", verb: verb, object: "ws13/" + object, timestamp: "+" + Math.round((Date.now() - t0) / 1000) + "s" };
    if (result) st.result = result;
    LOG.push(st); renderLog();
  }

  /* ---------------- Helpers ---------------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var live = document.getElementById("lesson-live");
  function say(t) { if (live) { live.textContent = ""; setTimeout(function () { live.textContent = t; }, 30); } }
  function feedback(kind, html) { return el("div", "m-feedback " + kind, html); }
  function btn(label, cls, fn) { var b = el("button", cls || "btn", esc(label)); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  function nextBtn(sec, label, fn, disabled) {
    var b = btn(label, "btn l-next", fn); b.disabled = !!disabled;
    var row = el("p", "l-nav"); row.appendChild(b); sec.appendChild(row); return b;
  }
  function story(label) {
    var box = el("div", "c-passage");
    box.appendChild(el("h3", null, esc(label || "A Saturday on Maple Street")));
    STORY.forEach(function (p, i) { box.appendChild(el("p", null, '<span class="pn">' + (i + 1) + "</span>" + esc(p))); });
    return box;
  }

  /* A hint button that every practice item carries. */
  function hintBox(text, obj) {
    var wrap = el("div", "l-hint");
    var b = btn("Show a hint", "btn ghost l-hint-btn");
    var p = el("p", "l-hint-text", "<strong>Hint:</strong> " + esc(text)); p.hidden = true; p.id = "hint-" + obj.replace(/\W/g, "");
    b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", p.id);
    b.addEventListener("click", function () { open(true); });
    function open(fromButton) {
      if (!p.hidden) return; p.hidden = false; b.setAttribute("aria-expanded", "true"); b.textContent = "Hint shown";
      S.hintsOpened++; emit("hinted", obj, { source: fromButton ? "student" : "after-miss" }); say("Hint: " + text);
    }
    wrap.appendChild(b); wrap.appendChild(p);
    wrap.openHint = function () { open(false); };
    return wrap;
  }

  /* One multiple-choice practice item: hint button, a message for every answer,
     the hint opens itself after one miss, the answer is shown after two. */
  function practiceItem(container, it, obj, onDone) {
    var box = el("div", "l-practice");
    box.appendChild(el("p", "l-q", "<strong>" + esc(it.stem) + "</strong>"));
    var hb = hintBox(it.hint, obj);
    var g = el("div", "l-choices"); g.setAttribute("role", "group"); g.setAttribute("aria-label", "Answer choices");
    var fbBox = el("div"); var misses = 0; var done = false;
    it.opts.forEach(function (o, i) {
      var b = btn(o.t, "m-choice"); b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        if (done || b.disabled) return;
        emit("answered", obj, { response: i, success: !!o.ok, errorTag: o.tag || null, attempt: misses + 1 });
        fbBox.innerHTML = "";
        if (o.ok) {
          done = true; b.setAttribute("aria-pressed", "true"); b.classList.add("l-right");
          g.querySelectorAll(".m-choice").forEach(function (x) { x.disabled = true; });
          fbBox.appendChild(feedback("good", esc(o.fb))); say(o.fb); onDone(); return;
        }
        misses++; b.disabled = true; b.classList.add("l-wrong");
        var html = esc(o.fb);
        if (misses === 1) { hb.openHint(); html += " The hint is open above the choices."; }
        if (misses >= 2) {
          var right = it.opts.filter(function (x) { return x.ok; })[0];
          html += "<br><strong>Here is the answer:</strong> " + esc(right.t) + ". " + esc(right.fb.replace(/^Yes\.\s*/, ""));
          S.shown++; emit("shown-answer", obj);
          done = true; g.querySelectorAll(".m-choice").forEach(function (x) { x.disabled = true; });
          onDone();
        }
        fbBox.appendChild(feedback("weak", html)); say(fbBox.textContent);
      });
      g.appendChild(b);
    });
    box.appendChild(hb); box.appendChild(g); box.appendChild(fbBox);
    container.appendChild(box);
  }

  /* ---------------- Accessibility toolbar ---------------- */
  var synth = window.speechSynthesis;
  function speak(text, onend) {
    if (!synth) return false;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text); u.rate = 0.9;
    if (onend) u.onend = onend;
    synth.speak(u); return true;
  }
  function stopSpeech() { if (synth) synth.cancel(); }
  (function toolbar() {
    var bar = document.getElementById("lesson-tools");
    if (!bar) return;
    var read = bar.querySelector('[data-tool="read"]');
    if (read) {
      if (!synth) { read.disabled = true; read.title = "Read aloud is not available in this browser"; }
      read.addEventListener("click", function () {
        if (read.getAttribute("aria-pressed") === "true") { stopSpeech(); read.setAttribute("aria-pressed", "false"); read.textContent = "Read to me"; return; }
        var sec = root.querySelector(".l-screen"); if (!sec) return;
        var clone = sec.cloneNode(true);
        clone.querySelectorAll("[hidden], .l-hint-text[hidden], .visually-hidden, .l-video-tx").forEach(function (n) { n.remove(); });
        read.setAttribute("aria-pressed", "true"); read.textContent = "Stop reading";
        emit("used-tool", "tool/read-aloud");
        speak(clone.innerText.replace(/\s+/g, " "), function () { read.setAttribute("aria-pressed", "false"); read.textContent = "Read to me"; });
      });
    }
    bar.querySelectorAll("[data-size]").forEach(function (b) {
      b.addEventListener("click", function () {
        bar.querySelectorAll("[data-size]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        frame.classList.remove("l-size-2", "l-size-3"); if (b.dataset.size !== "1") frame.classList.add("l-size-" + b.dataset.size);
        emit("used-tool", "tool/text-size", { size: +b.dataset.size });
      });
    });
    [["contrast", "l-hc"], ["spacing", "l-space"]].forEach(function (pair) {
      var b = bar.querySelector('[data-tool="' + pair[0] + '"]'); if (!b) return;
      b.addEventListener("click", function () {
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", String(on)); frame.classList.toggle(pair[1], on);
        emit("used-tool", "tool/" + pair[0], { on: on });
      });
    });
  })();

  /* ---------------- Video player (captioned animatic) ---------------- */
  var captionsOn = true;
  function videoPlayer(container, scenes, opts) {
    opts = opts || {};
    var k = 0, seen = {};
    var wrap = el("div", "l-video");
    var screen = el("div", "l-video-frame");
    screen.setAttribute("role", "img");
    var big = el("p", "l-video-onscreen");
    var pic = el("p", "l-video-pic");
    var cap = el("p", "l-video-cap"); cap.setAttribute("aria-hidden", "true");
    screen.appendChild(big); screen.appendChild(pic); screen.appendChild(cap);
    var meta = el("p", "l-video-meta");
    var ctr = el("div", "l-video-ctrl"); ctr.setAttribute("role", "group"); ctr.setAttribute("aria-label", "Video controls");
    var prev = btn("Back", "btn ghost", function () { stopSpeech(); if (k > 0) { k--; show(); } });
    var play = btn("Play scene", "btn", function () { playScene(); });
    var next = btn("Next scene", "btn ghost", function () { stopSpeech(); if (k < scenes.length - 1) { k++; show(); } });
    var cc = btn("Captions: on", "btn ghost l-cc", function () {
      captionsOn = !captionsOn; cc.setAttribute("aria-pressed", String(captionsOn)); cc.textContent = "Captions: " + (captionsOn ? "on" : "off");
      cap.hidden = !captionsOn; emit("used-tool", "tool/captions", { on: captionsOn });
    });
    cc.setAttribute("aria-pressed", String(captionsOn)); cc.textContent = "Captions: " + (captionsOn ? "on" : "off");
    [prev, play, next, cc].forEach(function (b) { ctr.appendChild(b); });
    var tx = el("details", "l-video-tx");
    tx.appendChild(el("summary", null, "Read the whole script (transcript)"));
    var txBody = el("div");
    scenes.forEach(function (s) { txBody.appendChild(el("p", null, "<strong>" + esc(s.time) + "</strong> " + esc(s.lines.join(" ")) + " <em>[On screen: " + esc(s.onscreen) + "]</em>")); });
    tx.appendChild(txBody);
    wrap.appendChild(screen); wrap.appendChild(meta); wrap.appendChild(ctr); wrap.appendChild(tx);
    container.appendChild(wrap);
    function show(line) {
      var s = scenes[k];
      big.textContent = s.onscreen;
      pic.textContent = "Picture: " + s.picture;
      cap.textContent = s.lines[line || 0];
      cap.hidden = !captionsOn;
      screen.setAttribute("aria-label", "Video scene " + ((opts.numberFrom || 0) + k + 1) + " of " + (opts.total || scenes.length) + ". On screen: " + s.onscreen + ". " + s.picture + " Lin says: " + s.lines.join(" "));
      var num = (opts.numberFrom || 0) + k + 1, tot = opts.total || scenes.length;
      meta.textContent = "Scene " + num + " of " + tot + " · " + s.time;
      prev.disabled = k === 0; next.disabled = k === scenes.length - 1;
      if (!seen[s.id]) { seen[s.id] = true; emit("experienced", "video/" + s.id); }
      if (opts.onSeen) opts.onSeen(Object.keys(seen).length, scenes.length);
    }
    function playScene() {
      var s = scenes[k], i = 0;
      emit("played", "video/" + s.id, { captions: captionsOn });
      function line() {
        if (i >= s.lines.length) { play.textContent = "Play scene"; if (k < scenes.length - 1 && opts.autoAdvance !== false) { k++; show(); } return; }
        cap.textContent = s.lines[i];
        var spoke = speak(s.lines[i], function () { i++; line(); });
        if (!spoke) { i++; setTimeout(line, 2200); }
      }
      play.textContent = "Playing…"; line();
    }
    show();
    return wrap;
  }

  /* ---------------- Screens ---------------- */
  var SCREENS = [
    { id: "start", title: "Start", render: start },
    { id: "watch", title: "Watch", render: watch },
    { id: "sort", title: "Sort it", render: sort },
    { id: "read", title: "Read and answer", render: read },
    { id: "check", title: "Mastery check", render: check },
    { id: "done", title: "Finish", render: finish }
  ];

  function mount(title) {
    stopSpeech();
    var rb = document.querySelector('#lesson-tools [data-tool="read"]'); if (rb) { rb.setAttribute("aria-pressed", "false"); rb.textContent = "Read to me"; }
    root.innerHTML = "";
    var sec = el("section", "l-screen"); sec.setAttribute("aria-labelledby", "l-h"); root.appendChild(sec);
    var h = el("h2", null, esc(title)); h.id = "l-h"; h.setAttribute("tabindex", "-1"); sec.appendChild(h);
    return sec;
  }
  function focusTop(sec) { var h = sec.querySelector("h2"); if (h) h.focus({ preventScroll: true }); root.scrollIntoView({ block: "start", behavior: "smooth" }); }

  function go(i, opts) {
    S.screen = i; var sc = SCREENS[i];
    var bar = document.getElementById("lesson-steps");
    if (bar) bar.querySelectorAll("li").forEach(function (li, k) {
      li.className = k < i ? "done" : (k === i ? "now" : "");
      if (k === i) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    var pct = document.getElementById("lesson-pct"); if (pct) pct.textContent = "Step " + (i + 1) + " of " + SCREENS.length + ": " + sc.title;
    var sec = sc.render(opts || {});
    focusTop(sec);
    emit("experienced", "screen/" + sc.id);
  }

  function start() {
    var sec = mount("Goods and services on Maple Street");
    sec.appendChild(el("p", "l-goal", "<strong>Your goal:</strong> I can tell if something is a good or a service, and name a service my town gives."));
    sec.appendChild(el("p", null, "You will work on your own for about 15 minutes. First you will watch a short video. Then you will practice, read a story and show what you know."));
    sec.appendChild(el("p", null, "<strong>Try the tools at the top.</strong> They are there for you on every screen:"));
    var ul = el("ul", "l-tips");
    ul.innerHTML = "<li><strong>Read to me</strong> reads the screen out loud.</li><li><strong>A, A+, A++</strong> make the words bigger.</li><li><strong>High contrast</strong> makes the words darker and the lines thicker.</li><li><strong>More space</strong> puts more room between letters and lines.</li><li>Every practice question has a <strong>Show a hint</strong> button. Using it is always okay.</li>";
    sec.appendChild(ul);
    nextBtn(sec, "Start the lesson", function () { emit("launched", "lesson"); go(1); });
    return sec;
  }

  function watch() {
    var sec = mount("Watch: What can you get on Maple Street?");
    sec.appendChild(el("p", null, "Press <strong>Play scene</strong> to hear Lin, or read the captions yourself. Go through all six scenes to unlock Next."));
    var nb;
    videoPlayer(sec, VIDEO, { onSeen: function (n, total) { if (nb && n >= total) nb.disabled = false; } });
    nb = nextBtn(sec, "Next", function () { emit("completed", "video", { scenes: VIDEO.length }); go(2); }, true);
    return sec;
  }

  function sort() {
    var sec = mount("Sort it: good or service?");
    sec.appendChild(el("p", null, "For each one, ask: <strong>Can I hold it and take it home?</strong> Or <strong>is it a job someone does for me?</strong>"));
    var list = el("div", "l-sort"); sec.appendChild(list);
    var doneCount = 0, nb;
    SORT.forEach(function (c, n) {
      var card = el("div", "l-card");
      card.appendChild(el("p", "l-card-t", "<span class=\"l-qn\">" + (n + 1) + ".</span> " + esc(c.t)));
      var hb = hintBox(c.hint, "sort/" + c.id);
      var g = el("div", "l-twin"); g.setAttribute("role", "group"); g.setAttribute("aria-label", "Good or service for: " + c.t);
      var fbBox = el("div"); var misses = 0; var finished = false;
      ["good", "service"].forEach(function (kind) {
        var b = btn(kind === "good" ? "Good" : "Service", "m-choice l-pick");
        b.addEventListener("click", function () {
          if (finished || b.disabled) return;
          var ok = kind === c.key;
          emit("answered", "sort/" + c.id, { response: kind, success: ok, errorTag: ok ? null : (kind === "good" ? "svcAsGood" : "goodAsSvc"), attempt: misses + 1 });
          fbBox.innerHTML = "";
          if (ok) {
            finished = true; b.classList.add("l-right"); b.setAttribute("aria-pressed", "true");
            g.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            var m = "Yes! " + c.why; fbBox.appendChild(feedback("good", esc(m))); say(m);
          } else {
            misses++; b.disabled = true; b.classList.add("l-wrong"); hb.openHint();
            var w = SORT_FB[kind] + " The hint is open. Try the other button.";
            fbBox.appendChild(feedback("weak", esc(w))); say(w);
            return;
          }
          doneCount++; if (doneCount === SORT.length) { nb.disabled = false; emit("completed", "sort-practice", { hintsOpened: S.hintsOpened }); }
        });
        g.appendChild(b);
      });
      card.appendChild(hb); card.appendChild(g); card.appendChild(fbBox);
      list.appendChild(card);
    });
    nb = nextBtn(sec, "Next", function () { go(3); }, true);
    return sec;
  }

  function read() {
    var sec = mount("Read and answer");
    sec.appendChild(el("p", null, "Read the story about Mia's Saturday. Then answer two questions. Each question has a hint button."));
    sec.appendChild(story());
    var done = 0, nb;
    READQ.forEach(function (q) { practiceItem(sec, q, "read/" + q.id, function () { done++; if (done === READQ.length) nb.disabled = false; }); });
    nb = nextBtn(sec, "Go to the mastery check", function () { go(4); }, true);
    return sec;
  }

  function check() {
    var form = FORMS[S.form];
    S.attempts++;
    var sec = mount("Mastery check" + (S.form === "B" ? ": second try" : ""));
    sec.appendChild(el("p", null, "Answer all five questions on your own. <strong>There are no hints in the check</strong>, but Read to me and the other tools still work. You will see how you did at the end."));
    var answers = {};
    var fs = el("div", "l-items");
    form.forEach(function (it, n) {
      var box = el("fieldset", "l-item");
      box.appendChild(el("legend", null, "<span class=\"l-qn\">" + (n + 1) + ".</span> " + esc(it.stem)));
      it.opts.forEach(function (o, i) {
        var id = "r-" + it.id + "-" + i;
        box.appendChild(el("label", "l-radio", '<input type="radio" name="' + it.id + '" id="' + id + '" value="' + i + '"> <span>' + esc(o.t) + "</span>"));
      });
      box.addEventListener("change", function (e) { answers[it.id] = +e.target.value; sub.disabled = Object.keys(answers).length < form.length; });
      fs.appendChild(box);
    });
    sec.appendChild(fs);
    var res = el("div"); sec.appendChild(res);
    var sub = nextBtn(sec, "Check my answers", function () {
      sub.disabled = true; fs.querySelectorAll("input").forEach(function (x) { x.disabled = true; });
      var score = 0, tags = {};
      form.forEach(function (it) {
        var o = it.opts[answers[it.id]];
        if (o.ok) score++; else tags[o.tag] = (tags[o.tag] || 0) + 1;
        emit("answered", "item/" + it.id, { response: answers[it.id], success: !!o.ok, errorTag: o.tag || null, standard: it.std, form: S.form });
      });
      var pass = score >= 4;
      var top = Object.keys(tags).sort(function (a, b) { return tags[b] - tags[a]; })[0] || "svcAsGood";
      emit(pass ? "passed" : "failed", "mastery-check/form-" + S.form, { score: score, max: form.length, attempt: S.attempts, topError: pass ? null : top });
      var list = form.map(function (it, n) { var o = it.opts[answers[it.id]]; return "<li>Question " + (n + 1) + ": " + (o.ok ? "correct" : "not yet (" + esc(TAGS[o.tag]) + ")") + "</li>"; }).join("");
      if (pass) {
        res.appendChild(feedback("good", "<p><strong>You got " + score + " of 5. You've mastered goods and services!</strong></p><ul>" + list + "</ul>"));
        say("You got " + score + " of 5. You've mastered goods and services!");
        nextBtn(sec, "Finish", function () { go(5, { pass: true }); });
      } else if (S.form === "A") {
        res.appendChild(feedback("weak", "<p><strong>You got " + score + " of 5.</strong> That's okay. Let's go back to the video for some help, then you'll try five new questions.</p><ul>" + list + "</ul>"));
        say("You got " + score + " of 5. Let's go back to the video for some help.");
        nextBtn(sec, "Get more help", function () { moreHelp(top); });
      } else {
        res.appendChild(feedback("weak", "<p><strong>You got " + score + " of 5.</strong> You worked hard. Your teacher will meet with you to sort goods and services together. You can also watch the video again now.</p><ul>" + list + "</ul>"));
        say("You got " + score + " of 5. Your teacher will meet with you.");
        emit("flagged", "teacher-check-in", { reason: "not mastered after two forms", topError: top });
        var row = el("p", "l-nav");
        row.appendChild(btn("Watch the video again", "btn ghost", function () { emit("returned", "video", { after: "form-B" }); go(1); }));
        row.appendChild(btn("Finish", "btn", function () { go(5, { pass: false }); }));
        sec.appendChild(row);
      }
      res.setAttribute("tabindex", "-1"); res.focus({ preventScroll: false });
    }, true);
    return sec;
  }

  function moreHelp(tag) {
    var h = HELP[tag] || HELP.svcAsGood;
    var sec = mount("More help: " + h.title);
    sec.appendChild(el("p", "l-tag", "Help for: " + esc(TAGS[tag] || TAGS.svcAsGood)));
    emit("experienced", "more-help/" + tag, { videoScene: VIDEO[h.scene].id });
    sec.appendChild(el("p", null, "<strong>Step 1.</strong> Watch this part of the video again."));
    videoPlayer(sec, [VIDEO[h.scene]], { autoAdvance: false, numberFrom: h.scene, total: VIDEO.length });
    sec.appendChild(el("p", null, "<strong>Step 2.</strong> " + h.body));
    sec.appendChild(el("p", null, "<strong>Step 3.</strong> Try one. There is a hint if you want it."));
    var nb;
    practiceItem(sec, h.item, "more-help/" + tag + "/item", function () { nb.disabled = false; });
    nb = nextBtn(sec, "Try five new questions", function () { S.form = "B"; go(4); }, true);
    focusTop(sec);
    return sec;
  }

  function finish(o) {
    var sec = mount(o.pass ? "You mastered it!" : "Lesson complete");
    if (o.pass) {
      sec.appendChild(el("p", null, "You can tell goods from services, and you know that your town gives services too."));
      sec.appendChild(el("div", "m-feedback", "<strong>Challenge (optional):</strong> Think of one service in your own town or neighborhood. Who does the job, and who does it help? Tell a grown-up or write it down."));
    } else {
      sec.appendChild(el("p", null, "Thank you for working through every step. Your teacher has your answers and will practice with you soon."));
    }
    emit("completed", "lesson", { mastered: !!o.pass, attempts: S.attempts, hintsOpened: S.hintsOpened, answersShown: S.shown });
    var row = el("p", "l-nav");
    row.appendChild(btn("Start over", "btn ghost", function () { S = fresh(); go(0); }));
    sec.appendChild(row);
    return sec;
  }

  /* ---------------- Designer view ---------------- */
  var logBox = document.getElementById("lesson-log");
  function renderLog() {
    if (!logBox) return;
    logBox.textContent = LOG.map(function (s) { return JSON.stringify(s); }).join("\n");
    var c = document.getElementById("lesson-log-count"); if (c) c.textContent = LOG.length;
  }
  var jump = document.getElementById("lesson-jump");
  if (jump) jump.addEventListener("change", function () {
    var v = jump.value; if (!v) return;
    if (v.indexOf("help-") === 0) { S.form = "A"; S.attempts = 1; moreHelp(v.slice(5)); }
    else if (v === "formB") { S.form = "B"; S.attempts = 1; go(4); }
    else go(+v);
    jump.value = "";
  });

  go(0);
})();
