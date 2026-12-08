/* WS12 self-paced lesson: "Cause and Effect, One Link at a Time" (Grade 4).
   One screen at a time. Mastery check with a targeted reteach and a parallel
   second form. Every interaction is written to an xAPI-style event log that
   the "Designer view" panel shows. Nothing leaves the browser. */
(function () {
  "use strict";
  var root = document.getElementById("lesson");
  if (!root) return;

  /* ---------------- Content ---------------- */
  var P2 = "Beavers are builders. They cut down small trees with their strong front teeth. They drag the branches into the stream and pack them together with mud and stones. Bit by bit, they build a dam, a wall that blocks the flowing water. The water backs up behind the dam and spreads out into a pond.";
  var P4 = "But the beavers are not the only ones who benefit. The slow, still water of the pond warms in the sun. Insects lay their eggs in it, and fish and frogs come to eat the insects. Ducks and herons arrive to eat the fish and frogs. Around the edges, the ground stays soggy, and new plants take root. The quick little stream has become a wetland, one of the busiest kinds of habitat on Earth.";
  var TEXT2 = [
    "In the sandy pine forests of the southeastern United States, there is a builder you might walk right past. The gopher tortoise is a slow, shy reptile with a high, domed shell and front legs shaped like flat shovels. It spends much of its life underground, in a burrow it digs itself.",
    "A gopher tortoise burrow is no small hole. It slopes down into the sand, often about fifteen feet long, and some are much longer. At the bottom, the air stays cool on scorching summer days and mild on cold nights. The tortoise uses its burrow to escape heat, cold and predators.",
    "The tortoise does not keep its burrow to itself. Scientists have found hundreds of other kinds of animals using gopher tortoise burrows. Frogs hide there during the day. Snakes, mice and insects move in. Some animals, such as the gopher frog, depend so much on the burrows that they are hard to find anywhere else. When a forest fire sweeps through, many animals survive by crowding into a burrow until the danger passes.",
    "Because so many animals rely on its burrows, the gopher tortoise is called a keystone species. In a stone arch, the keystone is the piece at the top that holds the other stones in place. Take it away, and the arch falls. Take the gopher tortoise away, and many of the animals that use its burrows would struggle to survive.",
    "Like the beaver, the gopher tortoise changes its habitat in a way that helps others. The beaver does it with water. The tortoise does it with sand."
  ];

  /* Error tags drive feedback and the reteach branch. */
  var TAGS = {
    reversed: "Effect before cause",
    notcaused: "True, but not caused by the link before",
    skipped: "Skips a link",
    notintext: "Not what this text says"
  };

  var QUICK = {
    id: "q1", stem: "Which sentence passes the because test?",
    opts: [
      { t: "The beavers built a dam because they have strong front teeth.", tag: "notcaused", fb: "Beavers do have strong teeth, and they use them to cut trees. But teeth are not the reason they build. Try \"because\" again: the teeth do not cause the dam." },
      { t: "The water spread out into a pond because the dam blocked it.", ok: true, fb: "Yes. The dam blocking the water makes the pond happen, so \"because\" fits." },
      { t: "The beavers built a dam because the water spread into a pond.", tag: "reversed", fb: "This one is backwards. The pond comes after the dam. A cause always happens before its effect." }
    ]
  };

  var GUIDED = [
    { start: "The pond water is slow and still, and it warms in the sun.",
      opts: [
        { t: "Ducks and herons arrive.", tag: "skipped", fb: "That does happen, but later. Something has to bring the ducks and herons first. What happens right after the water warms?" },
        { t: "Insects lay their eggs in the water.", ok: true },
        { t: "The beavers build a lodge in the middle of the pond.", tag: "notcaused", fb: "True, but the warm water is not what makes the beavers build a lodge. Look for what the warm water makes happen." }
      ],
      hint: "Read the sentence in paragraph 4 that comes right after \"warms in the sun.\"" },
    { start: "Insects lay their eggs in the water.",
      opts: [
        { t: "The ground around the edges stays soggy.", tag: "notcaused", fb: "That is in paragraph 4, but the insects do not make the ground soggy. The pond does. Which animals come because of the insects?" },
        { t: "The stream was shallow and quick.", tag: "reversed", fb: "That describes the stream before the beavers came. A link in the chain has to come after the one before it." },
        { t: "Fish and frogs come to eat the insects.", ok: true }
      ],
      hint: "Find the next place in paragraph 4 where the word \"insects\" appears." },
    { start: "Fish and frogs come to eat the insects.",
      opts: [
        { t: "Ducks and herons arrive to eat the fish and frogs.", ok: true },
        { t: "Bears follow the beavers underwater.", tag: "notintext", fb: "The text says bears cannot easily follow beavers underwater. That is not a link in this chain. Who comes to eat the fish and frogs?" },
        { t: "New plants take root.", tag: "notcaused", fb: "New plants do grow, but because the ground stays soggy, not because of the fish and frogs. Which animals come for the fish and frogs?" }
      ],
      hint: "The answer names two birds." }
  ];

  var FORMS = {
    A: [
      { id: "A1", std: "RI.4.3", chain: true, stem: "Which chain is in the right order? Each link must make the next one happen.",
        opts: [
          { t: "Other animals hide in the burrow → the tortoise digs a burrow → the air at the bottom stays cool.", tag: "reversed" },
          { t: "The tortoise digs a deep burrow → the air at the bottom stays cool and mild → other animals hide there from heat, cold and fire.", ok: true },
          { t: "The tortoise has shovel-shaped legs → the tortoise is shy → other animals hide in its burrow.", tag: "notcaused" } ] },
      { id: "A2", std: "RI.4.1", stem: "According to paragraph 3, why do many animals survive a forest fire?",
        opts: [
          { t: "They crowd into a burrow until the danger passes.", ok: true },
          { t: "Gopher tortoises are slow and shy.", tag: "notcaused" },
          { t: "They swim to the bottom of a pond.", tag: "notintext" } ] },
      { id: "A3", std: "RI.4.3", stem: "Which sentence passes the because test?",
        opts: [
          { t: "The burrow is about fifteen feet long because the tortoise is a reptile.", tag: "notcaused" },
          { t: "The tortoise digs a burrow because the gopher frog depends on it.", tag: "reversed" },
          { t: "The gopher frog is hard to find away from burrows because it depends on them.", ok: true } ] },
      { id: "A4", std: "RI.4.3", stem: "According to the text, what would happen if gopher tortoises disappeared?",
        opts: [
          { t: "The sandy forest would turn into a wetland.", tag: "notintext" },
          { t: "Many animals that use their burrows would struggle to survive.", ok: true },
          { t: "The burrows would get longer.", tag: "notcaused" } ] }
    ],
    B: [
      { id: "B1", std: "RI.4.3", chain: true, stem: "Which chain is in the right order? Each link must make the next one happen.",
        opts: [
          { t: "The tortoise lives in pine forests → it has a high, domed shell → frogs hide in its burrow.", tag: "notcaused" },
          { t: "The burrow slopes deep into the sand → the bottom stays cool on hot days → frogs hide there during the day.", ok: true },
          { t: "Frogs hide in the burrow → the burrow slopes deep into the sand → the bottom stays cool.", tag: "reversed" } ] },
      { id: "B2", std: "RI.4.1", stem: "According to paragraph 2, why does the tortoise use its burrow?",
        opts: [
          { t: "To store branches for the winter.", tag: "notintext" },
          { t: "Because it is a reptile.", tag: "notcaused" },
          { t: "To escape heat, cold and predators.", ok: true } ] },
      { id: "B3", std: "RI.4.3", stem: "Which sentence passes the because test?",
        opts: [
          { t: "The tortoise digs burrows because animals survive fires in them.", tag: "reversed" },
          { t: "Many animals survive fires because they crowd into burrows.", ok: true },
          { t: "The tortoise is shy because its burrow is fifteen feet long.", tag: "notcaused" } ] },
      { id: "B4", std: "RI.4.3", stem: "Why is the gopher tortoise called a keystone species?",
        opts: [
          { t: "It has a high, domed shell shaped like an arch.", tag: "notcaused" },
          { t: "It builds dams across streams.", tag: "notintext" },
          { t: "So many other animals rely on its burrows, the way an arch relies on its keystone.", ok: true } ] }
    ]
  };

  var RETEACH = {
    reversed: { title: "Which came first?", body: "A cause always happens before its effect. When two events are mixed up, ask: <strong>which one had to happen first?</strong> The tortoise has to dig the burrow before any animal can hide in it.",
      check: { stem: "Which happened first?", opts: [ { t: "The tortoise digs a burrow.", ok: true }, { t: "A frog hides in the burrow." } ], fb: "Right. The burrow has to exist before a frog can hide in it. So digging is the cause, and hiding is the effect." } },
    notcaused: { title: "True is not enough", body: "A sentence can be true and still not be a link. Put <strong>because</strong> between the two parts and read it aloud. If it sounds wrong, it is not a link. \"The tortoise is shy because its burrow is long\" is made of true facts, but one does not cause the other.",
      check: { stem: "Which pair passes the because test?", opts: [ { t: "The air stays cool because the burrow goes deep underground.", ok: true }, { t: "The tortoise is a reptile because it lives in a pine forest." } ], fb: "Right. Being deep underground is what keeps the air cool, so \"because\" fits." } },
    notintext: { title: "Find it in this text", body: "Some answers sound right because they were true in another text. The beaver text had ponds and winter branches; this one does not. Before you choose, <strong>find the sentence in the tortoise text</strong> that says it.",
      check: { stem: "Which of these does the tortoise text say?", opts: [ { t: "Frogs hide in burrows during the day.", ok: true }, { t: "Tortoises build ponds behind dams." } ], fb: "Right. Paragraph 3 says frogs hide there during the day. Ponds and dams belong to the beaver text." } },
    skipped: { title: "Don't skip a link", body: "Each link has to make the very next one happen. Look for what happens <strong>right after</strong> the link you have." }
  };

  /* ---------------- State and event log ---------------- */
  function fresh() { return { screen: 0, hintsUsed: 0, shown: 0, guidedStep: 0, form: "A", attempts: 0, errors: {} }; }
  var S = fresh();
  var LOG = [];
  var t0 = Date.now();
  var actor = "learner-demo";
  function emit(verb, object, result) {
    var st = { actor: actor, verb: verb, object: "ws12/" + object, timestamp: "+" + Math.round((Date.now() - t0) / 1000) + "s" };
    if (result) st.result = result;
    LOG.push(st); renderLog();
  }

  /* ---------------- Helpers ---------------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var live = document.getElementById("lesson-live");
  function say(t) { if (live) { live.textContent = ""; setTimeout(function () { live.textContent = t; }, 30); } }
  function passage(paras, label, start) {
    var box = el("div", "c-passage");
    if (label) box.appendChild(el("h3", null, esc(label)));
    paras.forEach(function (p, i) { box.appendChild(el("p", null, '<span class="pn">' + ((start || 1) + i) + "</span>" + esc(p))); });
    return box;
  }
  function choiceGroup(opts, onPick, name) {
    var g = el("div", "l-choices"); g.setAttribute("role", "group"); if (name) g.setAttribute("aria-label", name);
    opts.forEach(function (o, i) {
      var b = el("button", "m-choice"); b.type = "button"; b.textContent = o.t; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () { onPick(o, i, b, g); });
      g.appendChild(b);
    });
    return g;
  }
  function feedback(kind, html) { var f = el("div", "m-feedback " + kind, html); f.setAttribute("tabindex", "-1"); return f; }

  /* ---------------- Screens ---------------- */
  var SCREENS = [
    { id: "start", title: "Start", render: start },
    { id: "learn", title: "Learn", render: learn },
    { id: "try", title: "Quick check", render: quick },
    { id: "build", title: "Build a chain", render: guided },
    { id: "write", title: "Write it", render: write },
    { id: "check", title: "Mastery check", render: check },
    { id: "done", title: "Finish", render: finish }
  ];

  function go(i, opts) {
    S.screen = i; var sc = SCREENS[i];
    root.innerHTML = "";
    var bar = document.getElementById("lesson-steps");
    if (bar) bar.querySelectorAll("li").forEach(function (li, k) {
      li.className = k < i ? "done" : (k === i ? "now" : "");
      if (k === i) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    var pct = document.getElementById("lesson-pct"); if (pct) pct.textContent = "Step " + (i + 1) + " of " + SCREENS.length + ": " + sc.title;
    var sec = el("section", "l-screen"); sec.setAttribute("aria-labelledby", "l-h");
    root.appendChild(sec);
    sc.render(sec, opts || {});
    var h = sec.querySelector("h2"); if (h) { h.id = "l-h"; h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    root.scrollIntoView({ block: "start", behavior: "smooth" });
    emit("experienced", "screen/" + sc.id);
  }
  function nextBtn(sec, label, fn, disabled) {
    var b = el("button", "btn l-next", esc(label)); b.type = "button"; b.disabled = !!disabled;
    b.addEventListener("click", fn); var row = el("p", "l-nav"); row.appendChild(b); sec.appendChild(row); return b;
  }

  function start(sec) {
    sec.appendChild(el("h2", null, "Cause and effect, one link at a time"));
    sec.appendChild(el("p", "l-goal", "<strong>Your goal:</strong> I can explain how one change leads to another in a science text, and tell who it helps."));
    sec.appendChild(el("p", null, "You will work on your own for about 20 minutes. You already read <em>One Dam, Many Neighbors</em> with your class. At the end, you will try the skill on a new text about a different animal builder."));
    var ul = el("ul", "l-tips");
    ul.innerHTML = "<li>There is no timer. Take your time.</li><li>Press <strong>Listen</strong> at the bottom of the screen to hear any page read aloud.</li><li>If you get stuck, a hint will appear.</li>";
    sec.appendChild(ul);
    nextBtn(sec, "Start the lesson", function () { emit("launched", "lesson"); go(1); });
  }

  function learn(sec) {
    sec.appendChild(el("h2", null, "What is a cause-and-effect chain?"));
    sec.appendChild(el("p", null, "Some science texts explain how <strong>one thing makes the next thing happen</strong>. Each change is a link. Together the links make a chain. Read paragraph 2 again."));
    sec.appendChild(passage([P2], "One Dam, Many Neighbors", 2));
    sec.appendChild(el("p", null, "Here is the chain in paragraph 2. Press the button to add each link."));
    var links = ["Beavers pack branches, mud and stones across the stream.", "The dam blocks the flowing water.", "The water backs up and spreads into a pond."];
    var ol = el("ol", "l-chain"); ol.setAttribute("aria-live", "polite"); sec.appendChild(ol);
    var k = 0;
    var add = el("button", "btn ghost l-add", "Show the first link"); add.type = "button";
    var rule = el("div", "m-feedback", "<strong>The because test.</strong> Put <em>because</em> between two links and read it aloud: <em>The water spread into a pond <strong>because</strong> the dam blocked it.</em> If it makes sense, the links are connected. Watch for two traps: a fact that is <strong>true but not caused</strong> by the link before it, and a chain that runs <strong>backwards</strong>.");
    rule.hidden = true;
    add.addEventListener("click", function () {
      ol.appendChild(el("li", null, esc(links[k]))); k++;
      if (k < links.length) add.textContent = "Show the next link";
      else { add.remove(); rule.hidden = false; nb.disabled = false; emit("completed", "worked-example"); }
    });
    sec.appendChild(add); sec.appendChild(rule);
    var nb = nextBtn(sec, "Next", function () { go(2); }, true);
  }

  function quick(sec) {
    sec.appendChild(el("h2", null, "Quick check"));
    sec.appendChild(el("p", null, esc(QUICK.stem)));
    var fbBox = el("div"); var nb;
    sec.appendChild(choiceGroup(QUICK.opts, function (o, i, b, g) {
      g.querySelectorAll(".m-choice").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      fbBox.innerHTML = ""; var f = feedback(o.ok ? "good" : "weak", esc(o.fb)); fbBox.appendChild(f); say(o.fb);
      emit("answered", "item/" + QUICK.id, { response: i, success: !!o.ok, errorTag: o.tag || null });
      if (o.ok) nb.disabled = false;
    }, "Answer choices"));
    sec.appendChild(fbBox);
    nb = nextBtn(sec, "Next", function () { go(3); }, true);
  }

  function guided(sec) {
    sec.appendChild(el("h2", null, "Build a chain"));
    sec.appendChild(el("p", null, "Paragraph 4 tells who else the dam helps. Build the chain one link at a time. Choose what happens <strong>next</strong>."));
    sec.appendChild(passage([P4], "One Dam, Many Neighbors", 4));
    S.guidedStep = 0;
    var ol = el("ol", "l-chain"); sec.appendChild(ol);
    var area = el("div"); sec.appendChild(area);
    var nb;
    function step() {
      var g = GUIDED[S.guidedStep];
      if (!ol.children.length) ol.appendChild(el("li", null, esc(g.start)));
      area.innerHTML = "";
      area.appendChild(el("p", "l-q", "<strong>What happens next?</strong>"));
      var misses = 0; var fbBox = el("div");
      area.appendChild(choiceGroup(g.opts, function (o, i, b, grp) {
        if (b.disabled) return;
        emit("answered", "guided/step" + (S.guidedStep + 1), { response: i, success: !!o.ok, errorTag: o.tag || null, attempt: misses + 1 });
        if (o.ok) {
          ol.appendChild(el("li", null, esc(o.t)));
          grp.querySelectorAll(".m-choice").forEach(function (x) { x.disabled = true; });
          fbBox.innerHTML = ""; var m = "Yes. That link is added to your chain."; fbBox.appendChild(feedback("good", m)); say(m);
          S.guidedStep++;
          if (S.guidedStep < GUIDED.length) setTimeout(step, 900);
          else { area.appendChild(feedback("good", "<strong>Your chain is complete.</strong> One dam set off a chain of changes, and each one helped another living thing. That is why scientists call beavers ecosystem engineers.")); nb.disabled = false; emit("completed", "guided-practice", { hintsUsed: S.hintsUsed, answersShown: S.shown }); }
          return;
        }
        misses++; b.disabled = true; b.classList.add("l-wrong");
        S.errors[o.tag] = (S.errors[o.tag] || 0) + 1;
        fbBox.innerHTML = "";
        var html = esc(o.fb);
        if (misses === 1) { html += "<br><strong>Hint:</strong> " + esc(g.hint); S.hintsUsed++; emit("hinted", "guided/step" + (S.guidedStep + 1)); }
        if (misses >= 2) {
          var right = g.opts.filter(function (x) { return x.ok; })[0];
          html += "<br><strong>Here is the answer:</strong> " + esc(right.t) + " Read it with \"because\" to see why it fits.";
          S.shown++; emit("shown-answer", "guided/step" + (S.guidedStep + 1));
        }
        var f = feedback("weak", html); fbBox.appendChild(f); say(f.textContent);
      }, "Choices for the next link"));
      area.appendChild(fbBox);
    }
    step();
    nb = nextBtn(sec, "Next", function () { go(4); }, true);
  }

  function write(sec) {
    sec.appendChild(el("h2", null, "Write it"));
    sec.appendChild(el("p", null, "Use your chain to explain who the beaver's dam helps. Write two or three sentences. Try starting with <em>Because the beavers built a dam, …</em>"));
    var f = el("div", "m-field");
    f.innerHTML = '<label for="l-write">Your explanation</label><textarea id="l-write" rows="5"></textarea>';
    sec.appendChild(f);
    sec.appendChild(el("p", null, "<strong>Check your writing.</strong> Tick each one that is true."));
    var items = ["My explanation starts with the dam.", "It has at least two links, in order.", "It names at least one living thing the dam helps.", "Every link passes the because test."];
    var ul = el("ul", "l-checklist");
    items.forEach(function (t, i) { ul.appendChild(el("li", null, '<label><input type="checkbox" id="lc' + i + '"> ' + esc(t) + "</label>")); });
    sec.appendChild(ul);
    sec.appendChild(el("p", "muted", "Your teacher reads this part. It is not scored by the computer."));
    nextBtn(sec, "Go to the mastery check", function () {
      var txt = (document.getElementById("l-write") || {}).value || "";
      var ticks = [0, 1, 2, 3].filter(function (i) { var c = document.getElementById("lc" + i); return c && c.checked; }).length;
      emit("responded", "constructed-response", { words: txt.trim() ? txt.trim().split(/\s+/).length : 0, selfCheckTicks: ticks, scoredBy: "teacher" });
      go(5);
    });
  }

  function check(sec) {
    var form = FORMS[S.form];
    S.attempts++;
    sec.appendChild(el("h2", null, "Mastery check" + (S.form === "B" ? ": second try" : "")));
    sec.appendChild(el("p", null, "This is a new text about a different animal builder. Read it, then answer the four questions. <strong>No hints this time</strong>, and you will see how you did at the end."));
    sec.appendChild(passage(TEXT2, "Builders Underground", 1));
    var answers = {};
    var fs = el("div", "l-items");
    form.forEach(function (it, n) {
      var box = el("fieldset", "l-item");
      box.appendChild(el("legend", null, "<span class=\"l-qn\">" + (n + 1) + ".</span> " + esc(it.stem)));
      it.opts.forEach(function (o, i) {
        var id = "r-" + it.id + "-" + i;
        var lab = el("label", "l-radio", '<input type="radio" name="' + it.id + '" id="' + id + '" value="' + i + '"> <span>' + esc(o.t) + "</span>");
        box.appendChild(lab);
      });
      box.addEventListener("change", function (e) { answers[it.id] = +e.target.value; sub.disabled = Object.keys(answers).length < form.length; });
      fs.appendChild(box);
    });
    sec.appendChild(fs);
    var res = el("div"); res.setAttribute("aria-live", "polite"); sec.appendChild(res);
    var sub = nextBtn(sec, "Submit my answers", function () {
      sub.disabled = true; fs.querySelectorAll("input").forEach(function (x) { x.disabled = true; });
      var score = 0, chainOk = false, tags = {};
      form.forEach(function (it) {
        var o = it.opts[answers[it.id]];
        if (o.ok) { score++; if (it.chain) chainOk = true; } else tags[o.tag] = (tags[o.tag] || 0) + 1;
        emit("answered", "item/" + it.id, { response: answers[it.id], success: !!o.ok, errorTag: o.tag || null, standard: it.std, form: S.form });
      });
      var pass = score >= 3 && chainOk;
      var top = Object.keys(tags).sort(function (a, b) { return tags[b] - tags[a]; })[0] || "notcaused";
      emit(pass ? "passed" : "failed", "mastery-check/form-" + S.form, { score: score, max: form.length, chainItemCorrect: chainOk, attempt: S.attempts, topError: pass ? null : top });
      var list = form.map(function (it, n) { var o = it.opts[answers[it.id]]; return "<li>Question " + (n + 1) + ": " + (o.ok ? "correct" : "not yet (" + esc(TAGS[o.tag]) + ")") + "</li>"; }).join("");
      var msg;
      if (pass) {
        msg = "<p><strong>You got " + score + " of 4, including the chain question. You've mastered this skill.</strong></p><ul>" + list + "</ul>";
        res.appendChild(feedback("good", msg)); say("You got " + score + " of 4. You've mastered this skill.");
        nextBtn(sec, "Finish", function () { go(6, { pass: true }); });
      } else if (S.form === "A") {
        msg = "<p><strong>You got " + score + " of 4" + (score >= 3 ? ", but the chain question was not right yet" : "") + ".</strong> That's okay. Let's look at one idea, then you'll try a second set of questions.</p><ul>" + list + "</ul>";
        res.appendChild(feedback("weak", msg)); say("You got " + score + " of 4. Let's look at one idea, then try again.");
        nextBtn(sec, "Show me the idea", function () { reteach(top); });
      } else {
        msg = "<p><strong>You got " + score + " of 4.</strong> You worked hard on this. Your teacher will meet with you to go over cause-and-effect chains together.</p><ul>" + list + "</ul>";
        res.appendChild(feedback("weak", msg)); say("You got " + score + " of 4. Your teacher will meet with you.");
        emit("flagged", "teacher-check-in", { reason: "not mastered after two forms", topError: top });
        nextBtn(sec, "Finish", function () { go(6, { pass: false }); });
      }
    }, true);
  }

  function reteach(tag) {
    var r = RETEACH[tag] || RETEACH.notcaused;
    root.innerHTML = ""; var sec = el("section", "l-screen"); root.appendChild(sec);
    var h = el("h2", null, esc(r.title)); h.id = "l-h"; h.setAttribute("tabindex", "-1"); sec.appendChild(h);
    sec.appendChild(el("p", "l-tag", "Practice for: " + esc(TAGS[tag] || TAGS.notcaused)));
    sec.appendChild(el("p", null, r.body));
    emit("experienced", "reteach/" + tag);
    var nb;
    if (r.check) {
      sec.appendChild(el("p", null, "<strong>" + esc(r.check.stem) + "</strong>"));
      var fbBox = el("div");
      sec.appendChild(choiceGroup(r.check.opts, function (o, i, b, g) {
        g.querySelectorAll(".m-choice").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); fbBox.innerHTML = "";
        var m = o.ok ? r.check.fb : "Not quite. Read both with \"because\" and think about which had to come first.";
        fbBox.appendChild(feedback(o.ok ? "good" : "weak", esc(m))); say(m);
        emit("answered", "reteach/" + tag, { response: i, success: !!o.ok });
        if (o.ok) nb.disabled = false;
      }, "Answer choices"));
      sec.appendChild(fbBox);
    }
    nb = nextBtn(sec, "Try the second set of questions", function () { S.form = "B"; go(5); }, !!r.check);
    h.focus({ preventScroll: true }); root.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function finish(sec, o) {
    sec.appendChild(el("h2", null, o.pass ? "Skill mastered" : "Lesson complete"));
    if (o.pass) {
      sec.appendChild(el("p", null, "You can explain how one change leads to another, and you used that skill on a text you had never read."));
      sec.appendChild(el("div", "m-feedback", "<strong>Challenge (optional):</strong> The last paragraph says the beaver and the tortoise are alike. Write one sentence that explains how. Use the word <em>because</em>."));
    } else {
      sec.appendChild(el("p", null, "Thank you for working through every step. Your teacher has your answers and will plan a short time to practice with you."));
    }
    emit("completed", "lesson", { mastered: !!o.pass, attempts: S.attempts, hintsUsed: S.hintsUsed, answersShown: S.shown });
    var row = el("p", "l-nav");
    var again = el("button", "btn ghost", "Start over"); again.type = "button";
    again.addEventListener("click", function () { S = fresh(); go(0); });
    row.appendChild(again); sec.appendChild(row);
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
    if (v === "reteach") { S.form = "A"; reteach("reversed"); }
    else if (v === "formB") { S.form = "B"; S.attempts = 1; go(5); }
    else go(+v);
    jump.value = "";
  });

  go(0);
})();
