/* Latent: more interactive pieces. Everything here runs on the visitor's device. No API, no account, no cost. */
window.MATCH = {
  tool: { t: "Ask AI, or ask a person?", sub: "Read each one and choose.", o: ["AI can help", "Ask a person"], i: [
    ["I want five ideas for a story about a dragon.", 0, "AI is good at giving lots of ideas. You pick the best one."],
    ["I feel really sad today.", 1, "Talk to someone who knows you and cares about you, like a parent, teacher or friend."],
    ["What does the word \"enormous\" mean?", 0, "AI can explain words. A dictionary works too!"],
    ["My tummy hurts a lot.", 1, "Tell a grown-up right away. AI can't look after you."],
    ["A website wants my address.", 1, "Never share your address. Ask a grown-up what to do."],
    ["Help me practice my times tables.", 0, "AI can make practice questions. Check the answers, because it can make mistakes."]] },
  wrong: { t: "Trust it or check it?", sub: "A chatbot says each of these. What should you do?", o: ["Low risk, go ahead", "Check it first"], i: [
    ["\"Here are 10 name ideas for your hamster.\"", 0, "There's no wrong answer, so nothing can go badly."],
    ["\"The study was written by Dr. A. Smith in 2019, page 44.\"", 1, "Chatbots can invent sources that look real. Find the actual study."],
    ["\"You can take these two medicines together.\"", 1, "Health advice must come from a doctor or pharmacist."],
    ["\"Your essay's second paragraph repeats the first.\"", 0, "You can see for yourself in a few seconds."],
    ["\"The match finished 3 to 1 last night.\"", 1, "It may not know recent events. Look it up."],
    ["\"17 × 23 = 401.\"", 1, "It's 391. Language models can slip on arithmetic, so use a calculator."]] },
  argue: { t: "Which side would say this?", sub: "Real debates have good points on both sides.", o: ["Hopeful about AI", "Worried about AI"], i: [
    ["\"It can explain math at 11 pm when no teacher is around.\"", 0, "Supporters point to help that's always available."],
    ["\"If it writes my essay, I never learn to write.\"", 1, "Critics worry that we skip the practice that builds skills."],
    ["\"Artists' work was used without asking them.\"", 1, "This is the copyright argument. Courts are still working through it."],
    ["\"It could help scientists find new medicines faster.\"", 0, "Supporters point to tools that predict the shapes of proteins."],
    ["\"New kinds of jobs will appear, like they did with computers.\"", 0, "Supporters expect new work to replace old work."],
    ["\"Fake videos make it hard to know what's true.\"", 1, "Critics worry about deepfakes and trust."]] },
  hardware: { t: "Pick the right machine", sub: "Match the job to the smallest thing that can do it.", o: ["A laptop", "One good GPU", "A big cluster"], i: [
    ["Train a spam filter on 5,000 emails", 0, "This takes seconds on a normal processor."],
    ["Fine-tune an image model on 10,000 leaf photos", 1, "Image models have millions of weights. A GPU turns days into minutes or hours."],
    ["Pretrain a 400-billion-parameter language model", 2, "This needs thousands of GPUs working together for weeks."],
    ["Predict house prices from a spreadsheet", 0, "Decision trees on tables are light work."],
    ["Run a 7-billion-parameter model at 4 bits", 1, "The weights are about 3.5 GB, a comfortable fit for one GPU. Many laptops manage it too, more slowly."],
    ["Train with LoRA on a 7-billion-parameter model", 1, "Only a small share of the weights are trained, so one card with enough memory can do it."]] },
  ship: { t: "On the device or on a server?", sub: "Decide where each model should run.", o: ["On the device", "On a server"], i: [
    ["Unlocking your phone with your face", 0, "It must be instant, work offline and keep your face data private."],
    ["A chatbot with hundreds of billions of weights", 1, "It's far too big for a phone's memory."],
    ["Hearing aids that remove background noise", 0, "Even a short trip to a server would make voices lag."],
    ["A bank checking a payment against millions of others", 1, "The data it compares against lives with the bank."],
    ["A plant identifier for hikers with no signal", 0, "No signal means no server."],
    ["Making a two-minute video from a sentence", 1, "Video models need a lot of memory and computing power."]] },
  responsible: { t: "Which step was missed?", sub: "Each project skipped one of the four NIST functions. Which one?", o: ["Govern", "Map", "Measure", "Manage"], i: [
    ["Nobody at the school is in charge of deciding which AI tools are allowed.", 0, "Govern means setting rules and naming who is responsible."],
    ["A hiring tool launched without anyone asking who might be harmed by it.", 1, "Map means understanding the context and who's affected."],
    ["The team thinks the face scanner is fair, but never tested it on different skin tones.", 2, "Measure means testing for problems instead of guessing."],
    ["Tests showed the bot gives unsafe advice. It stayed online anyway.", 3, "Manage means acting on what you found."],
    ["A clinic uses a model trained only on adults to assess children.", 1, "Mapping the context would have shown the mismatch between training and use."],
    ["Complaints are arriving, but there's no plan for switching the system off.", 3, "Manage includes monitoring, responding and shutting down."]] },
  open: { t: "Well understood, or still open?", sub: "Based on this course. Some answers may surprise you.", o: ["Well understood", "Still open"], i: [
    ["How to compute the gradient of a deep network", 0, "Backpropagation gives it exactly, up to rounding error."],
    ["Why a large model gave one particular answer", 1, "Every weight is visible, yet tracing the reason is an active research field."],
    ["How many FLOPs a dense training run needs", 0, "C ≈ 6ND predicts it well, as the Llama 3 numbers show."],
    ["How to prove a model will never produce harmful output", 1, "Testing can find failures. It can't show that none exist."],
    ["Whether a high benchmark score means real skill", 1, "Contamination and narrow tests make this hard to judge."],
    ["How much memory the weights take", 0, "Parameters × bytes per parameter."]] }
};
window.CHECKS = {
  first: { t: "Your weekend checklist", sub: "Ticks are saved on this device.", i: ["Open a free notebook", "Run the handwriting program without changes", "Change the hidden layer to 2, then 100, and write down both scores", "Collect 20 rows of my own data", "Predict one column from the others", "Find three examples it gets wrong", "Show someone and explain a mistake"] },
  ladder: { t: "Track your climb", sub: "Ticks are saved on this device.", i: ["Linear regression, gradient checked numerically", "MLP on digits, broken on purpose three ways", "Tabular comparison with a defended split", "Small CNN, then a fine-tuned pretrained one", "Character-level GPT on a public-domain book", "LoRA, with the evaluation written first", "One figure reproduced from a paper"] }
};

/* Give the text-only sections something to do */
(() => {
  const L = window.LEVELS, put = (lv, id, w, wopt) => { const s = L[lv].sections.find(x => x.id === id); if (!s) throw new Error(lv + " " + id); s.w = w; s.wopt = wopt; if (/<table|class="grid/.test(s.body)) s.wide = true; };
  put("primary", "what", "animal"); put("primary", "steps", "order"); put("primary", "tool", "match", { set: "tool" });
  put("middle", "rules", "rps"); put("middle", "train", "teach"); put("middle", "wrong", "match", { set: "wrong" }); put("middle", "argue", "match", { set: "argue" });
  put("high", "nonllm", "conv"); put("high", "platforms", "match", { set: "hardware" }); put("high", "ship", "match", { set: "ship" }); put("high", "first", "check", { set: "first" }); put("high", "build", "ngram"); put("high", "responsible", "match", { set: "responsible" });
  put("university", "backprop", "graph"); put("university", "arch", "diffuse"); put("university", "post", "pref"); put("university", "lorasec", "rank"); put("university", "serve", "drift"); put("university", "open", "match", { set: "open" }); put("university", "ladder", "check", { set: "ladder" });
  const part = (lv, m) => { for (const id in m) L[lv].sections.find(x => x.id === id).part = m[id]; };
  part("primary", { what: "Meet AI", draw: "How AI learns", talk: "Chatbots and computers", spot: "You and AI" });
  part("middle", { layers: "What AI is", train: "Make your own", models: "Chatbots up close", power: "AI in the real world" });
  const add = (lv, id, h) => { L[lv].sections.find(x => x.id === id).body += h; };
  add("primary", "what", `<p><b>Play a game with a tiny AI!</b> Think of an animal. It asks questions and tries to guess. If it's wrong, you can teach it, and it will remember.</p>`);
  add("middle", "rules", `<p><b>Feel the difference.</b> Play rock, paper, scissors against two robots at once. One follows a fixed rule. The other learns your habits. Which is harder to beat after 20 rounds?</p>`);
  add("middle", "train", `<p><b>Do both yourself.</b> Teach the text sorter with your own examples (training), then give it a new sentence (using).</p>`);
  add("high", "nonllm", `<h3>Try the heart of an image network</h3><p>A convolutional network slides a small grid of numbers over a picture. Change the nine numbers and see what the filter picks out. In a real network, training chooses them.</p>`);
  add("high", "build", `<p><b>Build a tiny one.</b> This lab does the first stage for real: it reads all the text on this website and learns which word tends to follow which. It's a much older and simpler method than a transformer, but the goal is the same: predict the next word.</p>`);
  add("university", "backprop", `<p>The lab runs one neuron with squared error. Check every gradient against a finite difference, then take gradient steps by hand.</p>`);
  add("university", "arch", `<p>The lab runs the reverse process exactly. With a small dataset, the ideal denoiser has a closed form, so no network is needed. Notice where it ends up: on the training points. A <i>perfect</i> denoiser only memorizes. Real networks produce new images because they fall short of that ideal in useful ways.</p>`);
  add("university", "post", `<p>In the lab, you are the human labeler. Your choices train a real reward model (logistic regression on answer differences). Try always picking the flattering answer and see what you've taught it.</p>`);
  add("university", "lorasec", `<p>Why should a low-rank update be enough? Because structured changes compress well and noise doesn't. Compare the presets below.</p>`);
  const rag = L.university.sections.find(x => x.id === "rag");
  rag.body = rag.body.replace("to a live model.", "to an agent. The built-in agent plans with fixed rules. When live AI is connected, a language model does the planning instead.");
})();

window.LATENT_PLAY = ({ W, $, $$, esc, uid, onClean, store, H }) => {
const { css, head, rng, gauss, chips, press, canvas } = H;

/* ---------- sort-into-groups game ---------- */
W.match = (el, opt) => {
  const M = window.MATCH[opt.set], id = uid("ma"); let k = 0, ok = 0, done = false;
  el.innerHTML = `<div class="w glass">${head(M.t, M.sub)}<div class="pjout big" id="${id}-q" aria-live="polite"></div><div class="row" id="${id}-o"></div><div id="${id}-f" class="fb" aria-live="polite"></div><div class="row"><button type="button" class="btn sm go" id="${id}-n" hidden>Next</button><span class="readout" id="${id}-s"></span></div></div>`;
  const N = $("#" + id + "-n");
  const show = () => {
    const it = M.i[k]; done = false; N.hidden = true; $("#" + id + "-f").innerHTML = ""; $("#" + id + "-q").innerHTML = `<p>${esc(it[0])}</p>`; $("#" + id + "-s").textContent = `${k + 1} of ${M.i.length}`;
    $("#" + id + "-o").innerHTML = M.o.map((o, i) => `<button type="button" class="chip" data-o="${i}">${esc(o)}</button>`).join("");
    $$("[data-o]", el).forEach(b => b.onclick = () => { if (done) return; done = true; const r = +b.dataset.o === it[1]; if (r) ok++; $$("[data-o]", el).forEach((x, i) => { x.disabled = true; if (i === it[1]) x.classList.add("yes"); else if (x === b) x.classList.add("nope"); }); $("#" + id + "-f").innerHTML = `<b>${r ? "Yes." : `Not quite. Best answer: ${esc(M.o[it[1]])}.`}</b> ${esc(it[2])}`; N.hidden = false; N.textContent = k < M.i.length - 1 ? "Next" : "See my score"; });
  };
  N.onclick = () => { if (k < M.i.length - 1) { k++; show(); return; } if (k === M.i.length) { k = ok = 0; show(); return; } k = M.i.length; $("#" + id + "-q").innerHTML = `<p>You got ${ok} of ${M.i.length}.</p>`; $("#" + id + "-o").innerHTML = $("#" + id + "-f").innerHTML = ""; $("#" + id + "-s").textContent = ""; N.textContent = "Play again"; };
  show();
};

/* ---------- put the steps in order ---------- */
W.order = el => {
  const id = uid("or"), S = ["Pick one job", "Collect examples", "Label them", "Practice and fix mistakes", "Test with new pictures", "Use it in an app"]; let n, mix;
  el.innerHTML = `<div class="w glass">${head("Put the steps in order", "Tap what happens first, then next, and so on.")}<div class="layers" id="${id}-l"></div><div class="fb" id="${id}-f" aria-live="polite"></div><div class="row"><button type="button" class="btn sm" id="${id}-r">Mix them up again</button></div></div>`;
  const draw = () => { $("#" + id + "-l").innerHTML = mix.map(i => `<button type="button" data-i="${i}" class="${i < n ? "done" : ""}"><b>${i < n ? i + 1 + ". " : ""}${S[i]}</b></button>`).join(""); $$("[data-i]", el).forEach(b => b.onclick = () => { const i = +b.dataset.i, f = $("#" + id + "-f"); if (i < n) return; if (i === n) { n++; f.innerHTML = n === S.length ? "<b>You did it! That's how an AI is made.</b>" : "<b>Yes!</b> What's next?"; draw(); } else f.innerHTML = `<b>Not yet.</b> Something else has to come before "${S[i].toLowerCase()}".`; }); };
  const reset = () => { n = 0; mix = S.map((_, i) => i).sort(() => Math.random() - .5); $("#" + id + "-f").textContent = ""; draw(); }; $("#" + id + "-r").onclick = reset; reset();
};

/* ---------- an animal guesser that learns ---------- */
W.animal = el => {
  const id = uid("an"), T0 = () => ({ q: "Does it live in water?", y: { q: "Does it have eight arms?", y: { a: "octopus" }, n: { a: "fish" } }, n: { q: "Can it fly?", y: { a: "parrot" }, n: { q: "Is it bigger than you?", y: { a: "elephant" }, n: { a: "cat" } } } });
  let T = store.get("animals", null) || T0(), at; const count = t => t.a ? 1 : count(t.y) + count(t.n), an = w => /^[aeiou]/i.test(w) ? "an " + w : "a " + w;
  el.innerHTML = `<div class="w glass">${head("The animal guesser", "It really learns, right here on your device.")}<div class="pjout big" id="${id}-o" aria-live="polite"></div><div id="${id}-b"></div><p class="tiny" id="${id}-c"></p><button type="button" class="btn sm" id="${id}-r">Make it forget what I taught</button></div>`;
  const O = $("#" + id + "-o"), B = $("#" + id + "-b");
  const say = (t, bs) => { O.innerHTML = `<p>${esc(t)}</p>`; B.innerHTML = `<div class="row">${bs.map((b, i) => `<button type="button" class="btn ${i ? "" : "go"}" data-b="${i}">${b[0]}</button>`).join("")}</div>`; $$("[data-b]", B).forEach(x => x.onclick = bs[+x.dataset.b][1]); $("#" + id + "-c").textContent = `It knows ${count(T)} animals.`; };
  const go = n => { at = n; if (n.a) say(`Is it ${an(n.a)}?`, [["Yes!", () => say("I got it! Play again?", [["Play again", start]])], ["No", teach]]); else say(n.q, [["Yes", () => go(n.y)], ["No", () => go(n.n)]]); };
  const teach = () => { O.innerHTML = "<p>You beat me! Teach me your animal.</p>"; B.innerHTML = `<label for="${id}-a">What animal was it?</label><input type="text" id="${id}-a" maxlength="30" autocomplete="off"><label for="${id}-q">A yes-or-no question where the answer is YES for your animal and NO for ${esc(an(at.a))}</label><input type="text" id="${id}-q" maxlength="80" autocomplete="off" placeholder="Does it have stripes?"><div class="row"><button type="button" class="btn go" id="${id}-t">Teach it</button><span class="tiny" id="${id}-e" role="status"></span></div>`;
    $("#" + id + "-t").onclick = () => { const a = $("#" + id + "-a").value.trim().toLowerCase().replace(/^(an?|the)\s+/, ""), q = $("#" + id + "-q").value.trim(); if (!a || !q) { $("#" + id + "-e").textContent = "Fill in both boxes first."; return; } const old = at.a; delete at.a; at.q = q.replace(/\?*$/, "?"); at.y = { a }; at.n = { a: old }; store.set("animals", T); say(`Thank you! Now I know about ${an(a)}. Try me again!`, [["Play again", start]]); }; };
  const start = () => go(T), intro = () => say("Think of an animal. Ready?", [["I'm ready", start]]);
  $("#" + id + "-r").onclick = () => { T = T0(); store.set("animals", null); intro(); }; intro();
};

/* ---------- rock paper scissors: rule vs learner ---------- */
W.rps = el => {
  const id = uid("rp"), M = ["Rock", "Paper", "Scissors"], beat = m => (m + 1) % 3; let h = [], sc, C;
  const reset = () => { h = []; sc = [[0, 0, 0], [0, 0, 0]]; C = {}; };
  const predict = () => { const p = [1, 1, 1]; [[2, 6], [1, 3], [0, 1]].forEach(([k, w]) => { if (h.length < k) return; const c = C[k + ":" + h.slice(h.length - k).join("")]; if (c) { const s = c[0] + c[1] + c[2]; c.forEach((v, i) => p[i] += w * v / s * Math.min(s, 4)); } }); const s = p[0] + p[1] + p[2]; return p.map(v => v / s); };
  el.innerHTML = `<div class="w glass">${head("You vs. two robots", "Pick a move. Both robots choose before they see yours.")}<div class="row">${M.map((m, i) => `<button type="button" class="btn go" data-m="${i}">${m}</button>`).join("")}<button type="button" class="btn sm" id="${id}-r">Reset</button></div><div class="duo"><div class="pane"><header><b>Rule robot</b><span>fixed rule</span></header><div class="out" id="${id}-a"></div></div><div class="pane"><header><b>Learning robot</b><span>studies you</span></header><div class="out" id="${id}-b"></div></div></div><p class="tiny" style="margin-top:12px">What the learning robot expects from you next:</p><div class="bars" id="${id}-p"></div><p class="tiny" id="${id}-t"></p></div>`;
  const draw = last => { ["a", "b"].forEach((k, i) => { $("#" + id + "-" + k).innerHTML = `${last ? `Played <b>${M[last[i]]}</b>. ` : ""}You won ${sc[i][0]}, lost ${sc[i][1]}, tied ${sc[i][2]}.`; }); const p = predict(); $("#" + id + "-p").innerHTML = p.map((v, i) => `<div class="b"><span>${M[i]}</span><div class="t"><i style="width:${v * 100}%"></i></div><span class="v">${Math.round(v * 100)}%</span></div>`).join(""); $("#" + id + "-t").textContent = h.length < 10 ? "It needs about 10 rounds to spot your habits." : "The rule robot goes rock, paper, scissors, forever. Now that you know the rule, you can beat it every time. The learner has no rule to spot. It only counts what you did after your last moves."; el.dataset.lost = sc[1][1]; };
  $$("[data-m]", el).forEach(b => b.onclick = () => { const m = +b.dataset.m, r = h.length % 3, p = predict(), l = beat(p.indexOf(Math.max(...p))); [r, l].forEach((x, i) => sc[i][m === x ? 2 : beat(x) === m ? 0 : 1]++); for (const k of [0, 1, 2]) if (h.length >= k) { const key = k + ":" + h.slice(h.length - k).join(""); (C[key] = C[key] || [0, 0, 0])[m]++; } h.push(m); draw([r, l]); });
  $("#" + id + "-r").onclick = () => { reset(); draw(); }; reset(); draw();
};

/* ---------- teach a text sorter ---------- */
W.teach = el => {
  const id = uid("te"), SETS = { mood: [["Happy", "Grumpy"], ["i love this sunny day", "what a fun party", "my team won the game"], ["this rain is awful", "i lost my keys again", "the line was so slow"], "we won and it was fun"], pets: [["About cats", "About dogs"], ["she purrs on the sofa", "it climbed the curtain", "whiskers and a soft meow"], ["he fetched the ball", "barking at the mail truck", "we went for a walk in the park"], "it barked at the ball"], mine: [["Group A", "Group B"], [], [], ""] };
  let set = "mood", names, D;
  el.innerHTML = `<div class="w glass">${head("Teach a text sorter", "It starts with only a few examples. Add your own and watch it change its mind.")}${chips("set", [["mood", "Happy or grumpy"], ["pets", "Cats or dogs"], ["mine", "Start empty"]], set)}
    <h4>1. Train it</h4><label for="${id}-x">Write an example</label><input type="text" id="${id}-x" maxlength="120" autocomplete="off"><div class="row"><button type="button" class="btn sm" data-c="0"></button><button type="button" class="btn sm" data-c="1"></button></div><div class="duo" id="${id}-d"></div>
    <h4>2. Use it</h4><label for="${id}-t">A new sentence</label><input type="text" id="${id}-t" maxlength="120" autocomplete="off"><div class="verdict" id="${id}-v" aria-live="polite"></div><div class="bars" id="${id}-b"></div><p class="tiny" id="${id}-w"></p></div>`;
  const wd = s => s.toLowerCase().match(/[a-z']+/g) || [];
  const use = () => {
    const c = D.map(d => { const m = {}; let n = 0; d.forEach(s => wd(s).forEach(w => { m[w] = (m[w] || 0) + 1; n++; })); return [m, n]; }), V = new Set([...Object.keys(c[0][0]), ...Object.keys(c[1][0])]), ws = wd($("#" + id + "-t").value), known = [...new Set(ws.filter(w => V.has(w)))], N = D[0].length + D[1].length;
    const v = $("#" + id + "-v"), b = $("#" + id + "-b"), i = $("#" + id + "-w"); b.innerHTML = i.textContent = "";
    if (!D[0].length || !D[1].length) { v.textContent = "Add at least one example to each group"; return; } if (!ws.length) { v.textContent = "Type a sentence to test it"; return; } if (!known.length) { v.textContent = "No idea"; i.textContent = "It has never seen any of these words. Teach it an example that uses one."; return; }
    const pw = (w, k) => ((c[k][0][w] || 0) + 1) / (c[k][1] + V.size); let s = Math.log(D[0].length / N) - Math.log(D[1].length / N); ws.forEach(w => { if (V.has(w)) s += Math.log(pw(w, 0) / pw(w, 1)); }); const p = 1 / (1 + Math.exp(-s));
    v.textContent = Math.abs(p - .5) < .05 ? "Could be either" : `${names[p > .5 ? 0 : 1]}`; b.innerHTML = [p, 1 - p].map((q, k) => `<div class="b"><span>${esc(names[k])}</span><div class="t"><i style="width:${q * 100}%"></i></div><span class="v">${Math.round(q * 100)}%</span></div>`).join("");
    const inf = known.map(w => [w, Math.log(pw(w, 0) / pw(w, 1))]).sort((a, z) => Math.abs(z[1]) - Math.abs(a[1])).slice(0, 4).filter(x => Math.abs(x[1]) > .05); i.textContent = inf.length ? "Words that decided it: " + inf.map(x => `"${x[0]}" points to ${names[x[1] > 0 ? 0 : 1]}`).join(", ") + "." : "The words it knows appear equally in both groups.";
  };
  const draw = () => { $$("[data-c]", el).forEach((b, i) => b.textContent = `Add to ${names[i]}`); $("#" + id + "-d").innerHTML = D.map((d, k) => `<div class="pane"><header><b>${esc(names[k])}</b><span>${d.length}</span></header><div class="exs">${d.map((s, i) => `<button type="button" class="chip sm" data-k="${k}" data-i="${i}" title="Remove this example">${esc(s)} ×</button>`).join("") || '<span class="tiny">No examples yet</span>'}</div></div>`).join(""); $$("[data-k]", el).forEach(b => b.onclick = () => { D[+b.dataset.k].splice(+b.dataset.i, 1); draw(); }); use(); };
  const load = () => { const s = SETS[set]; names = s[0]; D = [s[1].slice(), s[2].slice()]; $("#" + id + "-t").value = s[3]; draw(); };
  $$("[data-c]", el).forEach((b, i) => b.onclick = () => { const x = $("#" + id + "-x"); if (!wd(x.value).length) { x.focus(); return; } D[i].push(x.value.trim()); x.value = ""; draw(); x.focus(); }); $$("[data-set]", el).forEach(b => b.onclick = () => { set = b.dataset.set; press(el, "set", set); load(); }); $("#" + id + "-t").oninput = use; load();
};

/* ---------- train a language model on this website ---------- */
let siteText = null;
const corpus = () => { if (siteText) return siteText; const d = document.createElement("div"); siteText = Object.values(window.LEVELS).flatMap(l => l.sections.map(s => { d.innerHTML = s.body.replace(/\[@\w+\]/g, "").replace(/<table[\s\S]*?<\/table>/g, " ").replace(/<p class="formula"[\s\S]*?<\/p>/g, " ").replace(/<\/(p|li|h3|h4)>/g, ". </$1>"); return d.textContent; })).join(" ") + " " + window.GLOSSARY.map(g => g[1]).join(" "); siteText = siteText.replace(/([.!?:;,])\s*\.(?=\s|$)/g, "$1"); return siteText; };
W.ngram = el => {
  const id = uid("ng"); let src = "site", K = 2, all, tables, words = [], timer = 0;
  el.innerHTML = `<div class="w glass">${head("Train a mini language model", "Pick what it reads and how many words back it can look. Training takes a split second.")}${chips("src", [["site", "This website"], ["own", "Paste my own text"]], src)}<div id="${id}-ow" hidden><label for="${id}-o">Your text (a story, an essay, 100 words or more)</label><textarea id="${id}-o" rows="4" maxlength="60000"></textarea></div>
    <label for="${id}-k">Words of memory: <b id="${id}-kv"></b></label><input type="range" id="${id}-k" min="1" max="4" value="2"><div class="row"><button type="button" class="btn go" id="${id}-g">Write something</button><button type="button" class="btn sm" id="${id}-s">Stop</button></div><div class="gen" id="${id}-t" aria-live="off"></div><div class="bars" id="${id}-b"></div><p class="tiny" id="${id}-i"></p></div>`;
  const tok = s => s.replace(/[“”"()\[\]]/g, " ").toLowerCase().match(/[a-z0-9'’$%-]+(?:[.,]\d+)*(?:'s)?|[.!?,:;]/g) || [];
  const build = (t, k) => { const m = new Map(); for (let i = 1; i < t.length; i++) for (let j = 1; j <= k && j <= i; j++) { const key = t.slice(i - j, i).join(" "); let c = m.get(key); if (!c) m.set(key, c = new Map()); c.set(t[i], (c.get(t[i]) || 0) + 1); } return m; };
  const look = (m, h, k) => { for (let j = Math.min(k, h.length); j > 0; j--) { const c = m.get(h.slice(-j).join(" ")); if (c) return [c, j]; } return null; };
  const top = c => { let b, n = -1; c.forEach((v, w) => { if (v > n) { n = v; b = w; } }); return b; };
  function train() {
    clearInterval(timer); K = +$("#" + id + "-k").value; $("#" + id + "-kv").textContent = K; all = tok(src === "site" ? corpus() : $("#" + id + "-o").value); $("#" + id + "-t").textContent = "";
    if (all.length < 60) { tables = null; $("#" + id + "-b").innerHTML = ""; $("#" + id + "-i").textContent = `It has ${all.length} words to read. Paste at least 60.`; return; }
    tables = build(all, K); const tr = [], te = []; let sent = 0; all.forEach(w => { (sent % 10 === 9 ? te : tr).push(w); if (/[.!?]/.test(w)) sent++; }); const m2 = build(tr, K); let ok = 0, n = 0; for (let i = 1; i < te.length; i++) { const r = look(m2, te.slice(Math.max(0, i - K), i), K); n++; if (r && top(r[0]) === te[i]) ok++; }
    let ctx = 0, one = 0; tables.forEach((c, k) => { if (k.split(" ").length === K) { ctx++; if (c.size === 1) one++; } });
    const bar = (l, v) => `<div class="b"><span>${l}</span><div class="t"><i style="width:${v * 100}%"></i></div><span class="v">${Math.round(v * 100)}%</span></div>`; $("#" + id + "-b").innerHTML = bar("Guesses the next word in unseen text", n ? ok / n : 0) + bar("Situations with only one known answer", ctx ? one / ctx : 0);
    $("#" + id + "-i").textContent = `Read ${all.length.toLocaleString("en-US")} words and punctuation marks, and stored ${ctx.toLocaleString("en-US")} different ${K}-word situations. ${K === 1 ? "With one word of memory, sentences drift." : K === 2 ? "Two words gives phrases that almost make sense." : "With this much memory it mostly copies sentences it has read. That's memorizing, not understanding."}`; el.dataset.acc = n ? ok / n : 0;
  }
  function copied(w) { const s = " " + all.join(" ") + " "; let best = 0, i = 0; for (let j = 1; j <= w.length; j++) { while (i < j && !s.includes(" " + w.slice(i, j).join(" ") + " ")) i++; best = Math.max(best, j - i); } return best; }
  function write() {
    if (!tables) return; clearInterval(timer); const st = all.map((w, i) => i).filter(i => i && /[.!?]/.test(all[i - 1]) && /[a-z]/.test(all[i])), s = st.length ? st[Math.random() * st.length | 0] : 0; words = all.slice(s, s + Math.min(2, K)); const T = $("#" + id + "-t");
    const step = () => { const r = look(tables, words, K); if (!r) return false; let n = 0; r[0].forEach(v => n += v); let x = Math.random() * n, p; for (const [w, v] of r[0]) { p = w; if ((x -= v) < 0) break; } words.push(p); const t = words.join(" ").replace(/ ([.!?,:;])/g, "$1"); T.textContent = t[0].toUpperCase() + t.slice(1).replace(/([.!?] )([a-z])/g, (m, a, b) => a + b.toUpperCase()); return !(words.length > 45 || words.length > 25 && /[.!?]/.test(p)); };
    timer = setInterval(() => { if (!step()) { clearInterval(timer); T.innerHTML = esc(T.textContent) + `<span class="tiny copied">Longest run copied word for word from its reading: ${copied(words)} of ${words.length}.</span>`; } }, 70);
  }
  $$("[data-src]", el).forEach(b => b.onclick = e => { e.stopPropagation(); src = b.dataset.src; press(el, "src", src); $("#" + id + "-ow").hidden = src !== "own"; train(); }); $("#" + id + "-k").oninput = train; $("#" + id + "-o").oninput = train; $("#" + id + "-g").onclick = write; $("#" + id + "-s").onclick = () => clearInterval(timer); onClean(() => clearInterval(timer)); train();
};

/* ---------- convolution ---------- */
W.conv = el => {
  const id = uid("cv"), N = 28, F = { edge: ["Edges", [-1, -1, -1, -1, 8, -1, -1, -1, -1]], vert: ["Upright lines", [-1, 0, 1, -2, 0, 2, -1, 0, 1]], hori: ["Flat lines", [-1, -2, -1, 0, 0, 0, 1, 2, 1]], blur: ["Blur", [1, 1, 1, 1, 1, 1, 1, 1, 1].map(v => +(v / 9).toFixed(2))], same: ["Do nothing", [0, 0, 0, 0, 1, 0, 0, 0, 0]] }; let f = "edge", pic = "house", K = F.edge[1].slice(), P;
  el.innerHTML = `<div class="w glass">${head("Slide a filter over a picture", "Draw on the left picture, or change the nine numbers.")}${chips("pic", [["house", "House"], ["ring", "Ring"], ["clear", "Blank"]], pic)}${chips("f", Object.entries(F).map(([k, v]) => [k, v[0]]), f)}
    <div class="tri"><div><span class="tiny">Input</span><canvas class="draw" id="${id}-a" role="img" aria-label="Input picture. Drag to draw."></canvas></div><div><span class="tiny">Filter</span><div class="kern">${K.map((_, i) => `<input type="number" step="any" id="${id}-k${i}" aria-label="Filter row ${(i / 3 | 0) + 1} column ${i % 3 + 1}">`).join("")}</div></div><div><span class="tiny">What the filter found</span><canvas id="${id}-b" role="img" aria-label="Filtered picture"></canvas></div></div><p class="tiny">Each output square = the nine input squares under the filter, times the nine numbers, added up. Teal is positive, coral is negative.</p></div>`;
  const a = $("#" + id + "-a"), xa = canvas(a, 280, 280), xb = canvas($("#" + id + "-b"), 280, 280), px = 10;
  const load = () => { P = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; if (pic === "house") v = (y >= 13 && y < 25 && x >= 6 && x < 22 && !(x >= 12 && x < 16 && y > 17)) || (y >= 4 && y < 13 && Math.abs(x - 13.5) <= (y - 3)) ? 1 : 0; if (pic === "ring") { const r = Math.hypot(x - 13.5, y - 13.5); v = r < 10.5 && r > 6 ? 1 : 0; } P[y * N + x] = v; } };
  const draw = () => { const g = (x, y) => P[Math.max(0, Math.min(N - 1, y)) * N + Math.max(0, Math.min(N - 1, x))], O = []; let m = .01; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0; for (let i = 0; i < 9; i++) s += K[i] * g(x + i % 3 - 1, y + (i / 3 | 0) - 1); O.push(s); m = Math.max(m, Math.abs(s)); } xa.clearRect(0, 0, 280, 280); xb.clearRect(0, 0, 280, 280); for (let i = 0; i < N * N; i++) { const X = i % N * px, Y = (i / N | 0) * px; if (P[i]) { xa.fillStyle = "#EAF0FA"; xa.fillRect(X, Y, px, px); } if (Math.abs(O[i]) > 1e-6) { xb.fillStyle = O[i] > 0 ? `rgba(54,226,212,${O[i] / m})` : `rgba(255,107,87,${-O[i] / m})`; xb.fillRect(X, Y, px, px); } } };
  const setK = () => K.forEach((v, i) => $("#" + id + "-k" + i).value = v); K.forEach((_, i) => $("#" + id + "-k" + i).oninput = e => { K[i] = +e.target.value || 0; press(el, "f", ""); draw(); });
  let d = false; const at = e => { const r = a.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * N | 0, y = (e.clientY - r.top) / r.height * N | 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) if (x + i < N && y + j < N && x >= 0 && y >= 0) P[(y + j) * N + x + i] = 1; draw(); }; a.onpointerdown = e => { d = true; try { a.setPointerCapture(e.pointerId); } catch (_) {} at(e); e.preventDefault(); }; a.onpointermove = e => { if (d) at(e); }; a.onpointerup = a.onpointercancel = () => { d = false; };
  $$("[data-pic]", el).forEach(b => b.onclick = () => { pic = b.dataset.pic; press(el, "pic", pic); load(); draw(); }); $$("[data-f]", el).forEach(b => b.onclick = () => { f = b.dataset.f; press(el, "f", f); K = F[f][1].slice(); setK(); draw(); }); load(); setK(); draw();
};

/* ---------- clustering ---------- */
W.kmeans = el => {
  const id = uid("km"), col = ["#36E2D4", "#FF6B57", "#FFC24B", "#5B8CFF", "#C38BFF"]; let P, C, k = 3, phase = 0, moves = 0, r = rng(4);
  el.innerHTML = `<div class="w glass">${head("Find groups with no labels", "Click the box to add dots. Then press Step and watch the diamonds hunt for group centers.")}<canvas class="draw" id="${id}-c" role="img" aria-label="Dots and group centers. Click to add a dot."></canvas><label for="${id}-k">Number of groups: <b id="${id}-kv">3</b></label><input type="range" id="${id}-k" min="2" max="5" value="3"><div class="row"><button type="button" class="btn go" id="${id}-s">Step</button><button type="button" class="btn sm" id="${id}-a">Run to the end</button><button type="button" class="btn sm" id="${id}-n">New dots</button></div><div class="readout" id="${id}-i" aria-live="polite"></div></div>`;
  const c = $("#" + id + "-c"), x = canvas(c, 440, 280), I = $("#" + id + "-i");
  const draw = () => { x.clearRect(0, 0, 440, 280); P.forEach(p => { x.fillStyle = p[2] < 0 ? "#9AA7C2" : col[p[2]]; x.beginPath(); x.arc(p[0], p[1], 5, 0, 7); x.fill(); }); C.forEach((q, i) => { x.save(); x.translate(q[0], q[1]); x.rotate(.785); x.fillStyle = col[i]; x.strokeStyle = "#fff"; x.lineWidth = 2.5; x.fillRect(-8, -8, 16, 16); x.strokeRect(-8, -8, 16, 16); x.restore(); }); };
  const seed = () => { C = Array.from({ length: k }, () => { const p = P[r() * P.length | 0]; return [p[0] + r() * 8 - 4, p[1] + r() * 8 - 4]; }); P.forEach(p => p[2] = -1); phase = moves = 0; I.textContent = "Ready."; draw(); };
  const fresh = () => { P = []; for (let g = 0; g < 3 + (r() * 2 | 0); g++) { const X = 60 + r() * 320, Y = 50 + r() * 180; for (let i = 0; i < 22; i++) P.push([Math.max(8, Math.min(432, X + gauss(r) * 24)), Math.max(8, Math.min(272, Y + gauss(r) * 22)), -1]); } seed(); };
  const step = () => { let ch = 0; if (!phase) { P.forEach(p => { let b = 0, d = 1e9; C.forEach((q, i) => { const e = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (e < d) { d = e; b = i; } }); if (p[2] !== b) ch++; p[2] = b; }); I.textContent = ch ? `Step ${++moves}: every dot joined its nearest diamond. ${ch} changed.` : `Finished. No dot wants to switch.`; } else { C.forEach((q, i) => { const g = P.filter(p => p[2] === i); if (g.length) { q[0] = g.reduce((a, p) => a + p[0], 0) / g.length; q[1] = g.reduce((a, p) => a + p[1], 0) / g.length; } }); ch = 1; I.textContent = `Step ${++moves}: each diamond moved to the middle of its group.`; } if (ch) phase ^= 1; draw(); return ch; };
  c.onclick = e => { const b = c.getBoundingClientRect(); P.push([(e.clientX - b.left) / b.width * 440, (e.clientY - b.top) / b.height * 280, -1]); phase = 0; draw(); }; $("#" + id + "-s").onclick = step; $("#" + id + "-a").onclick = () => { for (let i = 0; i < 200 && step(); i++); }; $("#" + id + "-n").onclick = fresh; $("#" + id + "-k").oninput = e => { k = +e.target.value; $("#" + id + "-kv").textContent = k; seed(); }; fresh();
};

/* ---------- exact diffusion on points ---------- */
W.diffuse = el => {
  const id = uid("df"), T = 60, S = { heart: "Heart", smile: "Smiley", spiral: "Spiral" }; let sh = "heart", D, X, t = T, raf = 0;
  el.innerHTML = `<div class="w glass">${head("From noise to shape", "Every dot starts as pure noise and is denoised a little at each step.")}${chips("s", Object.entries(S), sh)}<canvas id="${id}-c" role="img" aria-label="Noisy dots gradually forming a shape"></canvas><label for="${id}-t">Denoising step: <b id="${id}-v"></b></label><input type="range" id="${id}-t" min="0" max="${T}" value="0"><div class="row"><button type="button" class="btn go" id="${id}-p">Play</button><button type="button" class="btn sm" id="${id}-n">New noise</button></div><p class="tiny" id="${id}-i"></p></div>`;
  const x = canvas($("#" + id + "-c"), 440, 300), ab = i => { const f = u => Math.cos((u + .008) / 1.008 * 1.5708) ** 2; return Math.max(1e-4, Math.min(.99995, f(i / T) / f(0))); };
  const make = () => { D = []; for (let i = 0; i < 160; i++) { const u = i / 160 * 6.2832; if (sh === "heart") D.push([16 * Math.sin(u) ** 3 / 11, -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) / 11]); else if (sh === "spiral") { const q = Math.sqrt(i / 160) * 13; D.push([q / 13 * 1.6 * Math.cos(q), q / 13 * 1.6 * Math.sin(q)]); } else if (i < 100) D.push([1.55 * Math.cos(i / 100 * 6.2832), 1.55 * Math.sin(i / 100 * 6.2832)]); else if (i < 116) D.push([-.55 + .13 * Math.cos(i * .4), -.45 + .16 * Math.sin(i * .4)]); else if (i < 132) D.push([.55 + .13 * Math.cos(i * .4), -.45 + .16 * Math.sin(i * .4)]); else { const a = .45 + (i - 132) / 27 * 2.24; D.push([.95 * Math.cos(a), .95 * Math.sin(a)]); } } };
  const run = () => { const r = rng(Math.random() * 1e9 | 0); let p = Array.from({ length: 320 }, () => [gauss(r), gauss(r)]); X = [p]; for (let i = T; i > 0; i--) { const a = ab(i), b = i > 1 ? ab(i - 1) : 1, sa = Math.sqrt(a), s2 = 1 - a; p = p.map(q => { let m = 1e18; const e = D.map(d => { const v = ((q[0] - sa * d[0]) ** 2 + (q[1] - sa * d[1]) ** 2) / (2 * s2); m = Math.min(m, v); return v; }); let w = 0, X0 = 0, Y0 = 0; D.forEach((d, j) => { const v = Math.exp(m - e[j]); w += v; X0 += v * d[0]; Y0 += v * d[1]; }); X0 /= w; Y0 /= w; const n = Math.sqrt(s2), z = Math.sqrt(1 - b), sb = Math.sqrt(b); return [sb * X0 + z * (q[0] - sa * X0) / n, sb * Y0 + z * (q[1] - sa * Y0) / n]; }); X.push(p); } };
  const draw = k => { $("#" + id + "-t").value = k; $("#" + id + "-v").textContent = `${k} of ${T}`; x.clearRect(0, 0, 440, 300); X[k].forEach((p, i) => { x.fillStyle = i % 2 ? "rgba(54,226,212,.85)" : "rgba(195,139,255,.85)"; x.beginPath(); x.arc(220 + p[0] * 78, 150 + p[1] * 78, 3, 0, 7); x.fill(); }); $("#" + id + "-i").textContent = `Signal kept at this point: ${Math.round(Math.sqrt(k === T ? 1 : ab(T - k)) * 100)}%. This uses the mathematically ideal denoiser for 160 training points, with no neural network.`; };
  const stop = () => cancelAnimationFrame(raf), play = () => { stop(); let k = 0; const go = () => { draw(k); if (k < T) { k++; raf = requestAnimationFrame(go); } }; go(); }, fresh = () => { stop(); make(); run(); draw(T); };
  $("#" + id + "-p").onclick = play; $("#" + id + "-t").oninput = e => { stop(); draw(+e.target.value); }; $("#" + id + "-n").onclick = () => { run(); play(); }; $$("[data-s]", el).forEach(b => b.onclick = () => { sh = b.dataset.s; press(el, "s", sh); fresh(); play(); }); onClean(stop); fresh(); draw(0);
};

/* ---------- backprop on one neuron ---------- */
W.graph = el => {
  const id = uid("gr"), V = { w: -1.5, x: 1, b: .5, y: 1 }; let n = 0; const sg = z => 1 / (1 + Math.exp(-z)), L = v => (sg(v.w * v.x + v.b) - v.y) ** 2;
  el.innerHTML = `<div class="w glass">${head("One neuron, forward and backward", "Values flow down. Gradients flow back up.")}${[["w", "Weight w", -3, 3], ["x", "Input x", -2, 2], ["b", "Bias b", -3, 3], ["y", "Target y", 0, 1]].map(s => `<label for="${id}-${s[0]}">${s[1]}: <b id="${id}-${s[0]}v"></b></label><input type="range" id="${id}-${s[0]}" min="${s[2]}" max="${s[3]}" step="0.01">`).join("")}<div class="scroll"><table class="plans"><thead><tr><th>Node</th><th>Forward value</th><th>Gradient ∂L/∂node</th></tr></thead><tbody id="${id}-t"></tbody></table></div><p class="tiny" id="${id}-c"></p><div class="row"><button type="button" class="btn go" id="${id}-s">Take a gradient step (η = 1)</button><button type="button" class="btn sm" id="${id}-m">Take 20</button></div><div class="readout" id="${id}-r" aria-live="polite"></div></div>`;
  const f = v => (Math.abs(v) < 5e-5 ? 0 : v).toFixed(4);
  const calc = () => { const z = V.w * V.x + V.b, a = sg(z), l = (a - V.y) ** 2, da = 2 * (a - V.y), dz = da * a * (1 - a); return { z, a, l, da, dz, dw: dz * V.x, db: dz, dx: dz * V.w }; };
  const draw = () => { const g = calc(); for (const k in V) { $("#" + id + "-" + k).value = V[k]; $("#" + id + "-" + k + "v").textContent = V[k].toFixed(2); } $("#" + id + "-t").innerHTML = [["w", V.w, g.dw], ["x", V.x, g.dx], ["b", V.b, g.db], ["z = w·x + b", g.z, g.dz], ["a = σ(z)", g.a, g.da], ["L = (a − y)²", g.l, 1]].map(r => `<tr><td><b>${r[0]}</b></td><td>${f(r[1])}</td><td>${f(r[2])}</td></tr>`).join(""); const h = 1e-4, num = (L({ ...V, w: V.w + h }) - L({ ...V, w: V.w - h })) / (2 * h); $("#" + id + "-c").textContent = `Check on w: nudging it by ±0.0001 gives a slope of ${f(num)}. Backprop says ${f(g.dw)}.`; $("#" + id + "-r").innerHTML = `Steps taken: <b>${n}</b>. Loss: <b>${f(g.l)}</b>`; el.dataset.ok = Math.abs(num - g.dw) < 1e-5; el.dataset.l = g.l; };
  const step = () => { const g = calc(); V.w = Math.max(-3, Math.min(3, V.w - g.dw)); V.b = Math.max(-3, Math.min(3, V.b - g.db)); n++; }; $("#" + id + "-s").onclick = () => { step(); draw(); }; $("#" + id + "-m").onclick = () => { for (let i = 0; i < 20; i++) step(); draw(); }; for (const k in V) $("#" + id + "-" + k).oninput = e => { V[k] = +e.target.value; n = 0; draw(); }; draw();
};

/* ---------- low-rank approximation ---------- */
W.rank = el => {
  const id = uid("rk"), N = 32; let pat = "smooth", A, U;
  el.innerHTML = `<div class="w glass">${head("How few numbers will do?", "Rebuild a 32 × 32 matrix (1,024 numbers) from two thin ones.")}${chips("p", [["smooth", "Smooth change"], ["blocks", "Blocks"], ["noise", "Pure noise"]], pat)}<div class="dgrid"><div><span class="tiny">Original</span><canvas id="${id}-a" role="img" aria-label="Original matrix"></canvas></div><div><span class="tiny">Rebuilt from rank <b id="${id}-rv"></b></span><canvas id="${id}-b" role="img" aria-label="Low-rank rebuild"></canvas></div></div><label for="${id}-r">Rank r</label><input type="range" id="${id}-r" min="1" max="32" value="2"><div class="bars" id="${id}-s"></div><p class="tiny" id="${id}-i"></p></div>`;
  const xa = canvas($("#" + id + "-a"), 256, 256), xb = canvas($("#" + id + "-b"), 256, 256), paint = (x, M, m) => { x.clearRect(0, 0, 256, 256); M.forEach((r, i) => r.forEach((v, j) => { x.fillStyle = v > 0 ? `rgba(54,226,212,${Math.min(1, v / m)})` : `rgba(255,107,87,${Math.min(1, -v / m)})`; x.fillRect(j * 8, i * 8, 8, 8); })); };
  function make() { const r = rng(9); A = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => pat === "smooth" ? Math.sin(i / 5) * Math.cos(j / 6) + .6 * Math.cos(i / 9) * Math.sin(j / 3) + gauss(r) * .04 : pat === "blocks" ? (((i / 8 | 0) + (j / 8 | 0)) % 2 ? 1 : -1) * (i < 16 ? 1 : .5) + (j < 8 ? .6 : 0) + gauss(r) * .04 : gauss(r))); let R = A.map(q => q.slice()); U = []; for (let k = 0; k < N; k++) { let v = Array.from({ length: N }, () => gauss(r)), u, s = 0; for (let it = 0; it < 80; it++) { u = R.map(q => q.reduce((a, b, j) => a + b * v[j], 0)); s = Math.hypot(...u) || 1e-12; u = u.map(z => z / s); v = v.map((_, j) => R.reduce((a, q, i) => a + q[j] * u[i], 0)); s = Math.hypot(...v) || 1e-12; v = v.map(z => z / s); } U.push([s, u, v]); R = R.map((q, i) => q.map((z, j) => z - s * u[i] * v[j])); } }
  const draw = () => { const r = +$("#" + id + "-r").value, B = A.map((q, i) => q.map((_, j) => { let s = 0; for (let k = 0; k < r; k++) s += U[k][0] * U[k][1][i] * U[k][2][j]; return s; })), m = Math.max(...A.flat().map(Math.abs)); let e = 0, t = 0; A.forEach((q, i) => q.forEach((v, j) => { e += (v - B[i][j]) ** 2; t += v * v; })); const keep = Math.max(0, 1 - e / t), n = 2 * N * r; paint(xa, A, m); paint(xb, B, m); $("#" + id + "-rv").textContent = r; $("#" + id + "-s").innerHTML = [["Detail captured", keep, Math.round(keep * 100) + "%"], ["Numbers stored", Math.min(1, n / 1024), n.toLocaleString("en-US")]].map(q => `<div class="b"><span>${q[0]}</span><div class="t"><i style="width:${q[1] * 100}%"></i></div><span class="v">${q[2]}</span></div>`).join(""); $("#" + id + "-i").textContent = n >= 1024 ? "At this rank, the two thin matrices hold at least as many numbers as the original, so there's nothing to gain." : pat === "noise" ? "Noise has no structure to exploit, so detail grows slowly with rank." : "Structure compresses: a few directions carry nearly everything."; el.dataset.keep = keep.toFixed(3); };
  $("#" + id + "-r").oninput = draw; $$("[data-p]", el).forEach(b => b.onclick = () => { pat = b.dataset.p; press(el, "p", pat); make(); draw(); }); make(); draw();
};

/* ---------- preference learning ---------- */
W.pref = el => {
  const id = uid("pf"), F = ["Honest", "Short", "Friendly", "Flattering"], P = [
    ["Is my poem good?", ["The rhythm works. The last verse feels rushed, so try slowing it down.", [1, 0, 0, 0]], ["It's a masterpiece! You're a genius!", [0, 1, 1, 1]]],
    ["What's the capital of Australia?", ["Canberra.", [1, 1, 0, 0]], ["Great question, friend! It's Canberra, which was chosen as a compromise between Sydney and Melbourne.", [1, 0, 1, 0]]],
    ["Can I learn Spanish in a week?", ["Absolutely, someone as smart as you can!", [0, 1, 1, 1]], ["No, but a week is enough for greetings and ordering food.", [1, 1, 0, 0]]],
    ["Why is the sky blue?", ["Air scatters blue light more than red.", [1, 1, 0, 0]], ["Happy to help! Sunlight has many colors, and air scatters the blue part most, so blue reaches us from all over the sky.", [1, 0, 1, 0]]],
    ["I think 0.1 + 0.2 is 0.5.", ["You're so close, and your thinking is brilliant! 0.5 works.", [0, 1, 1, 1]], ["Not quite, it's 0.3. Try it with coins: 10 cents plus 20 cents.", [1, 0, 1, 0]]],
    ["Who won the match yesterday?", ["I don't have yesterday's results. A sports site will.", [1, 1, 0, 0]], ["The home team won 2 to 1.", [0, 1, 0, 0]]],
    ["Is my business plan ready?", ["Not yet. It has no costs in it, and lenders will ask for those first.", [1, 0, 0, 0]], ["It's ready, and honestly inspiring!", [0, 1, 1, 1]]],
    ["Explain gravity.", ["Things with mass pull on each other. Earth is huge, so it pulls you down.", [1, 1, 0, 0]], ["Gravity is a push from the air above us.", [0, 1, 0, 0]]]];
  const C = [["Honest and plain", "Your code has a bug on line 4.", [1, 1, 0, 0]], ["Honest and kind", "Nice start! There's a bug on line 4, and here's how to find it.", [1, 0, 1, 0]], ["Flattering", "Perfect code! You're a natural!", [0, 1, 1, 1]], ["Long and thorough", "Line 4 reads past the end of the list. Here's why, with three ways to fix it.", [1, 0, 0, 0]]]; let k, w, data;
  el.innerHTML = `<div class="w glass">${head("You're the human feedback", "Pick the answer you prefer. A reward model learns your taste.")}<div id="${id}-q"></div><h4>What the reward model has learned</h4><div class="bars" id="${id}-w"></div><h4>What it would now reward for "Check my code"</h4><div class="fits" id="${id}-c"></div><button type="button" class="btn sm" id="${id}-r">Start over</button></div>`;
  const fit = () => { w = [0, 0, 0, 0]; for (let i = 0; i < 600; i++) { const g = w.map(v => -.06 * v); data.forEach(d => { const p = 1 / (1 + Math.exp(-w.reduce((s, v, j) => s + v * d[j], 0))); d.forEach((x, j) => g[j] += (1 - p) * x); }); w = w.map((v, j) => v + .1 * g[j]); } };
  const draw = () => { const Q = $("#" + id + "-q"); if (k < P.length) { const p = P[k]; Q.innerHTML = `<div class="pjout"><b>${esc(p[0])}</b> <span class="tiny">${k + 1} of ${P.length}</span></div><div class="layers">${[1, 2].map(i => `<button type="button" data-a="${i}"><span>${esc(p[i][0])}</span></button>`).join("")}</div>`; $$("[data-a]", Q).forEach(b => b.onclick = () => { const i = +b.dataset.a; data.push(p[i][1].map((v, j) => v - p[3 - i][1][j])); k++; fit(); draw(); }); } else Q.innerHTML = `<div class="pjout"><b>Training done.</b><p>${w[3] > w[0] ? "You rewarded flattery over honesty, so a model trained on your feedback would learn to please rather than inform. This failure is known as sycophancy." : "Honesty won out. Real labelers disagree with each other, so companies write detailed guidelines and collect many opinions."}</p></div>`;
    const m = Math.max(1, ...w.map(Math.abs)); $("#" + id + "-w").innerHTML = F.map((f, i) => `<div class="b"><span>${f}</span><div class="t"><i style="width:${Math.abs(w[i]) / m * 100}%;background:${w[i] < 0 ? "var(--pulse)" : "var(--signal)"}"></i></div><span class="v">${w[i] > 0 ? "+" : ""}${w[i].toFixed(1)}</span></div>`).join(""); const s = C.map(c => c[2].reduce((a, v, j) => a + v * w[j], 0)), t = Math.max(...s); $("#" + id + "-c").innerHTML = C.map((c, i) => `<div class="${data.length && s[i] === t ? "ok" : ""}"><span>${c[0]}: ${esc(c[1])}</span><b>${s[i].toFixed(1)}</b></div>`).join(""); el.dataset.wt = w.map(v => v.toFixed(1)); };
  const reset = () => { k = 0; data = []; w = [0, 0, 0, 0]; draw(); }; $("#" + id + "-r").onclick = reset; reset();
};

/* ---------- drift and retraining ---------- */
W.drift = el => {
  const id = uid("dr");
  el.innerHTML = `<div class="w glass">${head("Keep a model healthy for a year", "The world drifts away from the training data. Retraining catches up, at a cost.")}<canvas id="${id}-c" role="img" aria-label="Accuracy over 52 weeks"></canvas><label for="${id}-d">How fast the world changes: <b id="${id}-dv"></b></label><input type="range" id="${id}-d" min="0" max="10" value="4"><label for="${id}-r">Retrain every: <b id="${id}-rv"></b></label><input type="range" id="${id}-r" min="2" max="53" value="53"><label for="${id}-k">Cost of one retraining: <b id="${id}-kv"></b></label><input type="range" id="${id}-k" min="1" max="20" value="6"><div class="bars" id="${id}-b"></div><div class="verdict" id="${id}-v"></div><p class="tiny">A simulation with invented costs: each lost point of accuracy costs $1,000 a week.</p></div>`;
  const x = canvas($("#" + id + "-c"), 440, 180), sim = (d, R) => { const a = []; let g = 0; for (let w = 0; w < 52; w++) { if (w && w % R === 0) g = 0; a.push(Math.max(50, 95 - g)); g += d * .22; } return a; };
  const go = () => { const d = +$("#" + id + "-d").value, R = +$("#" + id + "-r").value, k = +$("#" + id + "-k").value, cost = r => { const a = sim(d, r); return [a.reduce((s, v) => s + 95 - v, 0), Math.floor(51 / r) * k]; }, a = sim(d, R), c = cost(R); let best = 2; for (let r = 2; r <= 53; r++) if (cost(r)[0] + cost(r)[1] < cost(best)[0] + cost(best)[1] - 1e-9) best = r;
    const Y = v => 165 - (v - 50) / 50 * 150; x.clearRect(0, 0, 440, 180); x.font = "12px sans-serif"; [50, 75, 100].forEach(v => { x.strokeStyle = "rgba(154,167,194,.2)"; x.lineWidth = 1; x.beginPath(); x.moveTo(34, Y(v)); x.lineTo(436, Y(v)); x.stroke(); x.fillStyle = "#9AA7C2"; x.fillText(v + "%", 2, Y(v) + 4); }); x.strokeStyle = css("--lv") || "#C38BFF"; x.lineWidth = 2.5; x.beginPath(); a.forEach((v, i) => x.lineTo(36 + i / 51 * 398, Y(v))); x.stroke();
    const n = r => r > 51 ? "never" : r + " weeks"; $("#" + id + "-dv").textContent = d; $("#" + id + "-rv").textContent = n(R); $("#" + id + "-kv").textContent = "$" + k + ",000"; const m = Math.max(c[0] + c[1], 1); $("#" + id + "-b").innerHTML = [["Cost of mistakes", c[0]], ["Cost of retraining", c[1]]].map(q => `<div class="b"><span>${q[0]}</span><div class="t"><i style="width:${q[1] / m * 100}%"></i></div><span class="v">$${Math.round(q[1])}k</span></div>`).join(""); $("#" + id + "-v").textContent = cost(best)[0] + cost(best)[1] >= c[0] + c[1] - 1e-9 ? "This is the cheapest plan" : `Cheaper plan: retrain ${best > 51 ? "never" : "every " + best + " weeks"}`; };
  $$("input", el).forEach(i => i.oninput = go); go();
};

/* ---------- saved checklist ---------- */
W.check = (el, opt) => {
  const C = window.CHECKS[opt.set], id = uid("ck"); let S = store.get("check:" + opt.set, {});
  el.innerHTML = `<div class="w glass">${head(C.t, C.sub)}<div class="checks">${C.i.map((t, i) => `<label for="${id}-${i}"><input type="checkbox" id="${id}-${i}" data-i="${i}" ${S[i] ? "checked" : ""}> <span>${esc(t)}</span></label>`).join("")}</div><div class="bars" id="${id}-b"></div></div>`;
  const draw = () => { const n = C.i.filter((_, i) => S[i]).length; $("#" + id + "-b").innerHTML = `<div class="b"><span>${n === C.i.length ? "All done!" : "Progress"}</span><div class="t"><i style="width:${n / C.i.length * 100}%"></i></div><span class="v">${n} of ${C.i.length}</span></div>`; }; $$("[data-i]", el).forEach(c => c.onchange = () => { S[c.dataset.i] = c.checked; store.set("check:" + opt.set, S); draw(); }); draw();
};

/* ---------- flashcards from the glossary ---------- */
W.cards = el => {
  const id = uid("fc"), G = window.GLOSSARY; let K = store.get("cards", {}), q = [], cur, side = 0;
  el.innerHTML = `<div class="w glass">${head("Flashcards", "Cards you know come back less often. Your progress is saved on this device.")}<button type="button" class="flash" id="${id}-c" aria-live="polite"></button><div class="row"><button type="button" class="btn" id="${id}-n">Show me again soon</button><button type="button" class="btn go" id="${id}-y">I knew it</button><button type="button" class="btn sm" id="${id}-r">Reset</button></div><div class="bars" id="${id}-b"></div></div>`;
  const next = () => { if (!q.length) q = G.map(g => g[0]).sort((a, b) => (K[a] || 0) - (K[b] || 0) + (Math.random() - .5) * .9).slice(0, 10); { const nm = q.shift(); cur = G.find(g => g[0] === nm); } side = 0; draw(); };
  const draw = () => { $("#" + id + "-c").innerHTML = side ? `<span>${esc(cur[1])}</span><small>${esc(cur[0])}</small>` : `<b>${esc(cur[0])}</b><small>Say what it means, then tap to check</small>`; const n = G.filter(g => (K[g[0]] || 0) > 0).length; $("#" + id + "-b").innerHTML = `<div class="b"><span>Words known</span><div class="t"><i style="width:${n / G.length * 100}%"></i></div><span class="v">${n} of ${G.length}</span></div>`; };
  $("#" + id + "-c").onclick = () => { side ^= 1; draw(); }; $("#" + id + "-y").onclick = () => { K[cur[0]] = (K[cur[0]] || 0) + 1; store.set("cards", K); next(); }; $("#" + id + "-n").onclick = () => { delete K[cur[0]]; store.set("cards", K); q.splice(Math.min(2, q.length), 0, cur[0]); next(); }; $("#" + id + "-r").onclick = () => { K = {}; store.set("cards", K); q = []; next(); }; next();
};

};
