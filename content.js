/* Latent — content data. Every level page, fact and source lives here,
   so the site can be split into real pages later without touching app.js. */

window.SOURCES = {
  iea25: { t: "Energy and AI (Executive summary)", org: "International Energy Agency", y: 2025, url: "https://www.iea.org/reports/energy-and-ai/executive-summary" },
  ieaDemand: { t: "Energy and AI: Energy demand from AI", org: "International Energy Agency", y: 2025, url: "https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai" },
  ieaNews: { t: "AI is set to drive surging electricity demand from data centres", org: "International Energy Agency (press release)", y: 2025, url: "https://www.iea.org/news/ai-is-set-to-drive-surging-electricity-demand-from-data-centres-while-offering-the-potential-to-transform-how-the-energy-sector-works" },
  iea26: { t: "Key Questions on Energy and AI (Executive summary)", org: "International Energy Agency", y: 2026, url: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary" },
  lbnl: { t: "2024 United States Data Center Energy Usage Report", org: "Lawrence Berkeley National Laboratory / U.S. Dept. of Energy", y: 2024, url: "https://eta-publications.lbl.gov/publications/2024-lbnl-data-center-energy-usage-report" },
  lbnlNews: { t: "Berkeley Lab report evaluates increase in electricity demand from data centers", org: "Lawrence Berkeley National Laboratory", y: 2025, url: "https://newscenter.lbl.gov/2025/01/15/berkeley-lab-report-evaluates-increase-in-electricity-demand-from-data-centers/" },
  spectrum: { t: "The real story on AI's water use, and how to tackle it", org: "IEEE Spectrum", y: 2025, url: "https://spectrum.ieee.org/ai-water-usage-2673937827" },
  harvard: { t: "Study maps water footprint of AI data centers", org: "Harvard T.H. Chan School of Public Health, Salata Institute", y: 2026, url: "https://salatainstitute.harvard.edu/study-maps-water-footprint-of-ai-data-centers/" },
  ukWater: { t: "Water use in data centre and AI report", org: "UK Government (GOV.UK)", y: 2025, url: "https://assets.publishing.service.gov.uk/media/688cb407dc6688ed50878367/Water_use_in_data_centre_and_AI_report.pdf" },
  usgsDC: { t: "Key Minerals in Data Centers (infographic)", org: "U.S. Geological Survey", y: 2025, url: "https://www.usgs.gov/media/images/key-minerals-data-centers-infographic" },
  usgsList: { t: "About the 2025 List of Critical Minerals", org: "U.S. Geological Survey", y: 2025, url: "https://www.usgs.gov/programs/mineral-resources-program/science/about-2025-list-critical-minerals" },
  aiindex: { t: "The 2025 AI Index Report", org: "Stanford Institute for Human-Centered AI (HAI)", y: 2025, url: "https://hai.stanford.edu/ai-index/2025-ai-index-report" },
  aiindexRD: { t: "AI Index 2025, Chapter 1: Research and Development", org: "Stanford HAI", y: 2025, url: "https://hai.stanford.edu/ai-index/2025-ai-index-report/research-and-development" },
  nist: { t: "AI Risk Management Framework (AI RMF 1.0)", org: "U.S. National Institute of Standards and Technology", y: 2023, url: "https://www.nist.gov/itl/ai-risk-management-framework" },
  turing: { t: "Computing Machinery and Intelligence", org: "A. M. Turing, Mind 59(236)", y: 1950, url: "https://doi.org/10.1093/mind/LIX.236.433" },
  dartmouth: { t: "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence", org: "McCarthy, Minsky, Rochester, Shannon (hosted by Stanford)", y: 1955, url: "http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf" },
  rosenblatt: { t: "The Perceptron: a probabilistic model for information storage and organization in the brain", org: "F. Rosenblatt, Psychological Review 65(6)", y: 1958, url: "https://doi.org/10.1037/h0042519" },
  rumelhart: { t: "Learning representations by back-propagating errors", org: "Rumelhart, Hinton & Williams, Nature 323", y: 1986, url: "https://doi.org/10.1038/323533a0" },
  lstm: { t: "Long Short-Term Memory", org: "Hochreiter & Schmidhuber, Neural Computation 9(8)", y: 1997, url: "https://doi.org/10.1162/neco.1997.9.8.1735" },
  lecun: { t: "Gradient-based learning applied to document recognition", org: "LeCun, Bottou, Bengio & Haffner, Proceedings of the IEEE", y: 1998, url: "https://doi.org/10.1109/5.726791" },
  imagenet: { t: "ImageNet: A large-scale hierarchical image database", org: "Deng et al., IEEE CVPR", y: 2009, url: "https://doi.org/10.1109/CVPR.2009.5206848" },
  alexnet: { t: "ImageNet Classification with Deep Convolutional Neural Networks", org: "Krizhevsky, Sutskever & Hinton, NeurIPS", y: 2012, url: "https://proceedings.neurips.cc/paper_files/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html" },
  word2vec: { t: "Efficient Estimation of Word Representations in Vector Space", org: "Mikolov et al., arXiv", y: 2013, url: "https://arxiv.org/abs/1301.3781" },
  bpe: { t: "Neural Machine Translation of Rare Words with Subword Units", org: "Sennrich, Haddow & Birch, ACL", y: 2016, url: "https://arxiv.org/abs/1508.07909" },
  alphago: { t: "Mastering the game of Go with deep neural networks and tree search", org: "Silver et al., Nature 529", y: 2016, url: "https://doi.org/10.1038/nature16961" },
  vaswani: { t: "Attention Is All You Need", org: "Vaswani et al., NeurIPS", y: 2017, url: "https://arxiv.org/abs/1706.03762" },
  kaplan: { t: "Scaling Laws for Neural Language Models", org: "Kaplan et al., arXiv", y: 2020, url: "https://arxiv.org/abs/2001.08361" },
  gpt3: { t: "Language Models are Few-Shot Learners", org: "Brown et al., NeurIPS", y: 2020, url: "https://arxiv.org/abs/2005.14165" },
  rag: { t: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", org: "Lewis et al., NeurIPS", y: 2020, url: "https://arxiv.org/abs/2005.11401" },
  alphafold: { t: "Highly accurate protein structure prediction with AlphaFold", org: "Jumper et al., Nature 596", y: 2021, url: "https://doi.org/10.1038/s41586-021-03819-2" },
  chinchilla: { t: "Training Compute-Optimal Large Language Models", org: "Hoffmann et al., NeurIPS", y: 2022, url: "https://arxiv.org/abs/2203.15556" },
  ouyang: { t: "Training language models to follow instructions with human feedback", org: "Ouyang et al., NeurIPS", y: 2022, url: "https://arxiv.org/abs/2203.02155" },
  cot: { t: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models", org: "Wei et al., NeurIPS", y: 2022, url: "https://arxiv.org/abs/2201.11903" },
  react: { t: "ReAct: Synergizing Reasoning and Acting in Language Models", org: "Yao et al., ICLR", y: 2023, url: "https://arxiv.org/abs/2210.03629" },
  nobelPhys: { t: "The Nobel Prize in Physics 2024", org: "Nobel Prize Outreach", y: 2024, url: "https://www.nobelprize.org/prizes/physics/2024/summary/" },
  nobelChem: { t: "The Nobel Prize in Chemistry 2024", org: "Nobel Prize Outreach", y: 2024, url: "https://www.nobelprize.org/prizes/chemistry/2024/summary/" },
  dlbook: { t: "Deep Learning (textbook, free online)", org: "Goodfellow, Bengio & Courville, MIT Press", y: 2016, url: "https://www.deeplearningbook.org/" }
};

window.LEVELS = {
  primary: {
    name: "Primary", ages: "Ages 6 to 10", hue: "#FFC24B",
    blurb: "What AI is, how a computer learns from examples, and where AI lives.",
    hero: "Computers that learn",
    sub: "AI is a way of building computers that get better at a job by looking at lots of examples. Let's find out how.",
    sections: [
      { id: "what", h: "What is AI?", body: `
        <p>Most computer programs follow steps that a person wrote down, like a recipe. <b>Artificial intelligence</b>, or <b>AI</b>, is different. People give the computer lots and lots of examples, and the computer finds the pattern by itself.</p>
        <p>Think about how you learned what a dog is. Nobody gave you a rule book. You just saw many dogs, big ones and small ones, and your brain figured it out. AI learns in a way that is a little bit like that, but it needs far more examples than you did.</p>
        <p class="note">Scientists describe AI as making machines able to learn tasks that usually need human thinking. [@iea25]</p>` },
      { id: "sort", h: "Teach the computer to sort", w: "sorter", wopt: { kid: true }, body: `
        <p>Here is a tiny AI you can teach. Each dot is a piece of fruit. Dots on the right are bigger, and dots near the top are redder.</p>
        <p>Tap <b>Learn</b> and watch the computer draw a line between apples and blueberries. Add your own fruit and teach it again. The line is the computer's guess about where apples stop and blueberries start.</p>
        <p>That's learning: guess, check, fix, and repeat.</p>` },
      { id: "talk", h: "How does a chatbot talk?", w: "nextword", wopt: { kid: true }, body: `
        <p>Finish this sentence: <i>Peanut butter and ___</i>. You probably said "jelly." You guessed the next word because you've heard it many times.</p>
        <p>Chatbots work the same way. They read a huge amount of writing, then they write by guessing the next word, again and again, really fast. Try it here. The longer bars are the words the computer thinks are most likely.</p>` },
      { id: "home", h: "Where does AI live?", w: "journey", body: `
        <p>When you ask a chatbot a question on a phone or tablet, the thinking doesn't happen inside the phone. Your question zooms through cables to a giant building called a <b>data centre</b>, packed with thousands of computers.</p>
        <p>Those computers need lots of electricity. One AI data centre can use as much electricity as 100,000 homes. [@iea25] They also get very hot, so they need fans, cold liquid, or sometimes water to cool down. [@spectrum]</p>
        <p>Tap through the trip your question takes.</p>` },
      { id: "made", h: "What is AI made of?", w: "minerals", wopt: { kid: true }, body: `
        <p>AI might feel like magic, but it is built from real stuff that comes out of the ground. Computer chips are made with <b>silicon</b>, which comes from a kind of rock called quartz. Wires are made of <b>copper</b>. Tiny bits of <b>gold</b> and <b>silver</b> help electricity flow. [@usgsDC]</p>
        <p>Tap a tile to find out what each material does.</p>` },
      { id: "spot", h: "Spot the AI", w: "isai", body: `
        <p>Lots of machines are smart-looking but aren't AI. A calculator follows exact rules. A spam filter <b>learned</b> from millions of emails. If it learned from examples, it's AI.</p>
        <p>Can you spot which everyday things use AI? Explore more examples on the <a href="#uses">real-world uses</a> page.</p>` },
      { id: "tool", h: "AI is a tool, not a person", body: `
        <div class="grid3">
          <div class="pill-card"><h4>It doesn't have feelings</h4><p>AI can sound friendly, but it isn't alive and it doesn't feel happy or sad.</p></div>
          <div class="pill-card"><h4>It can be wrong</h4><p>AI makes mistakes, sometimes while sounding very sure. Check important things with a book, a teacher, or a grown-up.</p></div>
          <div class="pill-card"><h4>Keep secrets secret</h4><p>Never type your full name, address, school, or passwords into an AI. Ask a trusted adult first.</p></div>
        </div>` }
    ],
    quiz: [
      { q: "How does AI learn?", a: ["By looking at lots of examples", "By eating batteries", "Someone types every answer in"], c: 0, why: "AI finds patterns in many examples, a bit like how you learned what a dog looks like." },
      { q: "When you ask a chatbot something, where does the thinking happen?", a: ["Inside your phone's speaker", "In a big building full of computers called a data centre", "On the Moon"], c: 1, why: "Your question travels to a data centre, where powerful computers do the work." },
      { q: "Which material are computer chips mostly made from?", a: ["Silicon", "Chocolate", "Wood"], c: 0, why: "Silicon comes from quartz and is the base of almost every computer chip." },
      { q: "An AI tells you something surprising. What should you do?", a: ["Believe it, AI is always right", "Check it with a book, teacher, or grown-up", "Tell everyone straight away"], c: 1, why: "AI can be wrong while sounding sure, so it's smart to double-check." }
    ]
  },

  middle: {
    name: "Middle", ages: "Ages 11 to 14", hue: "#36E2D4",
    blurb: "Machine learning, training vs. using, tokens, models vs. LLMs, and AI's physical footprint.",
    hero: "How machines learn",
    sub: "From the difference between rules and learning, to tokens, to the power plants and metals behind every answer.",
    sections: [
      { id: "layers", h: "AI, machine learning and deep learning", w: "nest", body: `
        <p>These three words get mixed up all the time. They fit inside each other, like nesting dolls.</p>
        <ul>
          <li><b>Artificial intelligence</b> is the whole field: getting machines to do things that normally take human thinking. [@iea25] The name dates back to a 1955 proposal for a summer workshop at Dartmouth College. [@dartmouth]</li>
          <li><b>Machine learning</b> is the main way modern AI works. Instead of writing the rules, we let the computer learn them from data.</li>
          <li><b>Deep learning</b> is machine learning using <i>neural networks</i> with many layers. Almost every AI you hear about today, from chatbots to image generators, is deep learning.</li>
        </ul>` },
      { id: "rules", h: "Rules vs. learning", body: `
        <div class="vs">
          <div><h4>Traditional software</h4><p>A programmer writes exact rules: <code>if the email contains "free money", mark it as spam</code>. Same input, same output every time. It's predictable, but it breaks when spammers change their words.</p></div>
          <div><h4>Machine learning</h4><p>A programmer collects thousands of emails already labelled "spam" or "not spam." The computer learns which patterns matter. It adapts to new tricks, but it can make mistakes nobody predicted, and it's harder to explain why it decided something.</p></div>
        </div>
        <p>AI doesn't replace older technology. It's built on top of it: chips, the internet, cloud computers and the power grid all came first, and AI needs every one of them.</p>` },
      { id: "around", h: "AI around you", w: "isai", body: `
        <p>You probably use AI dozens of times a day without noticing: face unlock, music recommendations, the arrival time on a map, keyboard suggestions. Other gadgets just follow fixed rules.</p>
        <p>Machine learning is used where the rules are too messy to write by hand, like recognising a face in bad lighting. See ten fields where AI is doing real work, with the evidence and the limits, on the <a href="#uses">real-world uses</a> page.</p>` },
      { id: "train", h: "Training vs. using", body: `
        <p>Every AI has two lives.</p>
        <ol class="steps">
          <li><b>Training</b> is like studying for a test. The model looks at huge amounts of data and slowly adjusts millions or billions of internal numbers, called <b>parameters</b>, to get better. Training a large model can take months on thousands of chips.</li>
          <li><b>Inference</b> is taking the test. When you ask a chatbot a question, the finished model uses what it learned to produce an answer. This happens in seconds, but it happens billions of times a day around the world.</li>
        </ol>
        <p>The training needs keep growing fast. Stanford researchers found that the computing power used to train notable AI models doubles about every five months. [@aiindexRD]</p>` },
      { id: "models", h: "Models vs. LLMs", w: "compare", body: `
        <p>A <b>model</b> is what you get after training: a program that turns inputs into outputs. There are many kinds.</p>
        <p>A <b>specialized model</b> does one job. A spam filter, a model that spots tumours in X-rays, or AlphaFold, which predicts the 3D shape of proteins, are all specialized. [@alphafold] They're often smaller, faster and cheaper, and very good at their one thing.</p>
        <p>A <b>large language model (LLM)</b> is trained on enormous amounts of text to predict the next piece of text. Because language covers almost everything, one LLM can summarize, translate, explain, write code and chat. It's a generalist.</p>
        <p>Compare them below. The specialist is a tiny <b>sentiment model</b>: its only job is deciding whether text sounds positive or negative, which it does by adding up the weights of about 50 words it knows. It runs right in your browser. Next to it is a second small model with a few rules for context, and a sample of how an LLM answers. After you press Run, the demo shows the specialist's working step by step, so you can see exactly why it gets tricked.</p>` },
      { id: "tokens", h: "Tokens: how AI reads", w: "tokens", body: `
        <p>LLMs don't read letters or whole words. They read <b>tokens</b>, which are chunks of text. Common words are usually one token. Long or rare words get split into pieces, like <i>un</i> + <i>believ</i> + <i>able</i>. [@bpe]</p>
        <p>Each token becomes a number, and those numbers are what the model actually works with. Type below to see text broken into tokens.</p>` },
      { id: "next", h: "Predicting the next word", w: "nextword", body: `
        <p>At its core, an LLM does one thing over and over: look at the tokens so far and give a probability for every possible next token. Then it picks one, adds it, and repeats.</p>
        <p>The <b>temperature</b> setting controls how adventurous the pick is. Low temperature means it nearly always picks the top choice. High temperature means more surprising picks. This demo uses a tiny model trained on a few dozen sentences, so it's simple, but the idea is the same.</p>` },
      { id: "wrong", h: "Why AI gets things wrong", body: `
        <div class="grid3">
          <div class="pill-card"><h4>Making things up</h4><p>An LLM predicts likely-sounding text, not checked facts. Sometimes it confidently invents a quote or a source. This is often called <b>hallucination</b>.</p></div>
          <div class="pill-card"><h4>Bias in, bias out</h4><p>A model learns from its data. If the data is unfair or lopsided, the model can repeat those patterns.</p></div>
          <div class="pill-card"><h4>Out of date</h4><p>A model only knows what was in its training data, unless it's connected to tools like search.</p></div>
        </div>` },
      { id: "power", h: "AI runs on electricity", w: "energy", body: `
        <p>In 2024, data centres around the world used about 415 terawatt-hours of electricity. That's roughly 1.5% of all the electricity on Earth. [@iea25] The International Energy Agency expects that to roughly double to around 945 TWh by 2030, a bit more than all of Japan uses today, with AI as the biggest reason. [@ieaNews]</p>
        <p>Cooling matters too. Many data centres use water to carry heat away, and more water is used at power plants to make their electricity. [@harvard]</p>` },
      { id: "rocks", h: "AI runs on rocks", w: "minerals", body: `
        <p>The U.S. Geological Survey lists the key minerals inside a data centre: copper and aluminium to move heat and electricity, silicon, gallium and germanium for chips, and gold, silver, tin and tantalum for circuit boards. [@usgsDC] For some of them, like gallium and germanium, the U.S. imports 100% of what it uses, which makes supply chains a big deal.</p>` },
      { id: "argue", h: "What people argue about", body: `
        <div class="grid3">
          <div class="pill-card"><h4>Copyright</h4><p>Should AI learn from books and art without paying the people who made them? One AI company agreed to a $1.5 billion settlement with authors. [@bartz]</p></div>
          <div class="pill-card"><h4>Jobs</h4><p>The IMF estimates almost 40% of jobs worldwide are exposed to AI. Some will be helped, some replaced. [@imf]</p></div>
          <div class="pill-card"><h4>Kids and chatbots</h4><p>12% of U.S. teens say they've used chatbots for emotional support. Regulators are asking companies how they protect young users. [@pewTeens] [@ftc6b]</p></div>
        </div>
        <p>Read both sides of ten big debates on <a href="#debates">the debates page</a>.</p>` },
      { id: "history", h: "How we got here", w: "timeline", body: `<p>AI is older than you might think. Scroll through 75 years of ideas, setbacks and breakthroughs.</p>` }
    ],
    quiz: [
      { q: "What's the main difference between traditional software and machine learning?", a: ["ML learns rules from data instead of being given them", "ML doesn't need a computer", "Traditional software is always smarter"], c: 0, why: "In ML the patterns come from data, not from rules a programmer typed in." },
      { q: "What is a token?", a: ["A coin used to pay for AI", "A chunk of text that an LLM reads as a unit", "A type of computer chip"], c: 1, why: "LLMs break text into tokens, which are often whole words or pieces of words." },
      { q: "Raising the temperature of an LLM makes its word choices…", a: ["More predictable", "More random and surprising", "Faster"], c: 1, why: "Higher temperature spreads probability across more options." },
      { q: "About how much of the world's electricity did data centres use in 2024?", a: ["About 1.5%", "About 25%", "About 0.001%"], c: 0, why: "The IEA estimates around 415 TWh, roughly 1.5% of global electricity." },
      { q: "Which is a specialized model?", a: ["A chatbot that writes essays and code", "A model that only predicts protein shapes", "Both"], c: 1, why: "AlphaFold-style models do one job extremely well. Chatbots are generalists." }
    ]
  },

  high: {
    name: "High school", ages: "Ages 14 to 18", hue: "#5B8CFF",
    blurb: "Neurons, loss and gradient descent, transformers, how LLMs are built, agents, and the infrastructure behind it all.",
    hero: "Inside the network",
    sub: "Open the box: the math idea behind a neuron, how networks learn, why transformers changed everything, and what it costs to run them.",
    sections: [
      { id: "neuron", h: "One artificial neuron", w: "neuron", body: `
        <p>An artificial neuron is simple. It takes some numbers in, multiplies each one by a <b>weight</b>, adds them up with a <b>bias</b>, then passes the total through an <b>activation function</b> that squashes it into a useful range.</p>
        <p class="formula" data-fx="neuron">output = σ(w₁x₁ + w₂x₂ + w₃x₃ + b)</p>
        <p>The weights are what gets learned. A large language model is billions of these little units wired together in layers. Move the sliders to see how weights change what the neuron "pays attention" to.</p>` },
      { id: "loss", h: "Learning = going downhill", w: "gradient", body: `
        <p>How does a network find good weights? First, it measures how wrong it is with a <b>loss function</b>. Big loss means bad predictions. Then it uses calculus to work out which direction each weight should move to make the loss smaller. That direction is the <b>gradient</b>.</p>
        <p>Take a small step downhill, measure again, and repeat millions of times. That's <b>gradient descent</b>. The trick for computing gradients efficiently through many layers is <b>backpropagation</b>, popularized in a 1986 Nature paper. [@rumelhart]</p>
        <p>The <b>learning rate</b> is the step size. Too small and training crawls. Too big and you overshoot the valley. Try both.</p>` },
      { id: "perceptron", h: "From one neuron to deep networks", w: "sorter", body: `
        <p>In 1958 Frank Rosenblatt built the <b>perceptron</b>, a single neuron that learned to separate two groups with a straight line. [@rosenblatt] That's exactly what this demo does.</p>
        <p>The catch: a single line can't separate every pattern. Try placing points so apples surround the blueberries. One neuron fails. Stacking neurons in layers, plus backpropagation, fixed this and led to deep learning. Deep networks really took off in 2012, when a GPU-trained network called AlexNet won the ImageNet image-recognition challenge by a wide margin. [@alexnet] [@imagenet]</p>` },
      { id: "attention", h: "Transformers and attention", w: "attention", body: `
        <p>In 2017 a Google team published <i>Attention Is All You Need</i>, introducing the <b>transformer</b>. [@vaswani] It's the architecture behind essentially every modern LLM.</p>
        <p>The key idea is <b>attention</b>: when processing each word, the model looks at every other word and decides how much each one matters. In "The robot picked up the ball because <i>it</i> was light," the word <i>it</i> should attend to <i>ball</i>. Change <i>light</i> to <i>strong</i> and <i>it</i> should attend to <i>robot</i>. Click a word to see an illustration.</p>
        <p>Because attention handles all the words at once instead of one by one, transformers can be trained in parallel on GPUs, which is what made scaling to huge datasets practical.</p>` },
      { id: "build", h: "How an LLM is built", body: `
        <ol class="steps">
          <li><b>Collect and clean data.</b> Huge amounts of text and code are gathered, filtered and tokenized. Stanford's AI Index found training dataset sizes for LLMs double about every eight months. [@aiindexRD]</li>
          <li><b>Pretraining.</b> The model learns to predict the next token over and over across trillions of tokens. This is where most of the compute goes, and where the model picks up grammar, facts and reasoning patterns.</li>
          <li><b>Fine-tuning.</b> The model is trained further on examples of helpful conversations, so it answers questions instead of just continuing text.</li>
          <li><b>Learning from human feedback.</b> People rank different answers, and the model is tuned toward the ones they prefer. This technique, called RLHF, was a big reason chatbots became useful. [@ouyang]</li>
          <li><b>Evaluation and safety testing.</b> The model is tested on benchmarks and checked for harmful behavior before release.</li>
        </ol>` },
      { id: "generalist", h: "Generalist vs. specialist", w: "compare", body: `
        <p>A big LLM is a generalist. A specialized model is trained for one task. Neither is simply "better." It depends on the job.</p>
        <div class="tradeoffs" data-rows='[["Range of tasks","Specialist",15,"LLM",95],["Speed per answer","Specialist",95,"LLM",35],["Cost to run","Specialist",10,"LLM",70],["Peak accuracy on its one task","Specialist",90,"LLM",65]]'></div>
        <p class="tiny">Bars are a rough illustration of typical trade-offs, not measurements.</p>
        <p>The specialist in the demo below is a sentiment model: roughly a single neuron whose inputs are about 50 known words and whose weights say how positive or negative each one is. Try the tricky presets. Sarcasm and phrases like "not bad" fool it, because it adds up words without reading them together. The LLM's attention lets every word affect every other, which is exactly what those sentences need.</p>` },
      { id: "agents", h: "Agents: AI that takes steps", w: "agent", body: `
        <p>An <b>agent</b> is an LLM in a loop. Instead of answering in one go, it can decide to use a tool (a calculator, a search engine, code), read the result, and continue. The research pattern of mixing reasoning steps with actions is called ReAct. [@react]</p>
        <p>The demo below has three real tools: a calculator, a tokenizer and a lookup of this site's facts. Simple rules stand in for the LLM, so you can see the steps, and also where fixed rules run out.</p>` },
      { id: "infra", h: "The machine behind the answer", w: "journey", body: `
        <p>AI chips like GPUs are good at one thing: doing thousands of multiplications at the same time. Neural networks are mostly giant grids of multiplications, so the match is perfect. GPUs were first built for video games, which is a great example of AI relying on earlier technology.</p>
        <p>In the U.S., data centres used about 4.4% of all electricity in 2023, and the Department of Energy's Berkeley Lab projects 6.7% to 12% by 2028. [@lbnlNews] Inside a data centre, servers use around 60% of the power, and cooling can take from about 7% in efficient sites to over 30% in less efficient ones. [@ieaDemand]</p>` },
      { id: "energy", h: "Energy, in numbers", w: "energy", body: `
        <p>A typical AI-focused data centre uses as much electricity as 100,000 households, and the largest ones being built will use 20 times more. [@iea25] Electricity use by AI-focused data centres grew about 50% in 2025 alone. [@iea26]</p>
        <p>There's another side. The IEA notes that the energy used per individual AI task is falling faster than almost any technology in energy history, [@iea26] and the cost of running a model at a fixed level of ability dropped more than 280-fold in about two years. [@aiindex]</p>
        <p>Water is a local issue more than a national one. U.S. data centres directly consumed about 17.5 billion gallons in 2023, a modest share nationally, but the demand peaks on hot days, exactly when towns need water most. [@spectrum]</p>` },
      { id: "cost", h: "What it costs to run", w: "cost", body: `
        <p>Every answer costs money. Developers pay per <b>token</b>, with output tokens costing more than input: the prompt is processed all at once, but each output token is generated one at a time with its own pass through the model. Prices range from about $0.10 per million input tokens for small models to $8 for the most capable. [@claudePricing] [@openaiPricing]</p>
        <p>Training costs far more: Stanford estimates GPT-4's training compute cost about $78 million. [@aiindex24] Try the calculator to see how model choice changes a monthly bill, and read the full breakdown on the <a href="#costs">costs page</a>.</p>` },
      { id: "minerals", h: "Supply chains and critical minerals", w: "minerals", body: `
        <p>In 2025 the USGS expanded the U.S. List of Critical Minerals to 60, keeping all 50 from the 2022 list and adding 10 more. The list now includes copper and silicon. [@usgsList] Many are essential to AI hardware, and the U.S. relies entirely on imports for several, including gallium, germanium, indium and tantalum. [@usgsDC]</p>` },
      { id: "choose", h: "Claude vs. ChatGPT vs. Gemini vs. your own", w: "picker", body: `
        <p>The big assistants are closer than their marketing suggests. As of March 2026 the top U.S. and Chinese models were within 2.7% of each other on the Arena leaderboard, and the best closed and open models within 3.3%. [@aiindex26] [@aiindex26tech] Price, privacy and features often matter more than raw scores.</p>
        <p>Compare plans, test model sizes live and learn to build your own agent on the <a href="#choose">choosing an AI</a> page.</p>` },
      { id: "responsible", h: "Using AI responsibly", body: `
        <p>The U.S. National Institute of Standards and Technology (NIST) built a voluntary framework for managing AI risks. It's organized around four functions. [@nist]</p>
        <div class="grid4">
          <div class="pill-card"><h4>Govern</h4><p>Set up the rules, roles and culture for managing AI risk.</p></div>
          <div class="pill-card"><h4>Map</h4><p>Understand the context: who uses the system, and what could go wrong.</p></div>
          <div class="pill-card"><h4>Measure</h4><p>Test and track risks like bias, errors and security problems.</p></div>
          <div class="pill-card"><h4>Manage</h4><p>Act on what you found: fix, monitor, or don't deploy.</p></div>
        </div>
        <p>Responsible use also means taking the big arguments seriously: copyright, jobs, energy, deepfakes and regulation. Each is laid out with both sides on <a href="#debates">the debates page</a>.</p>` }
    ],
    quiz: [
      { q: "What does gradient descent do?", a: ["Adjusts weights step by step to reduce the loss", "Deletes bad training data", "Makes the model bigger"], c: 0, why: "It moves each weight a small step in the direction that lowers the loss." },
      { q: "What problem did attention solve?", a: ["It lets each word weigh every other word, in parallel", "It made chips cooler", "It removed the need for data"], c: 0, why: "Attention connects every token to every other, and transformers compute it in parallel." },
      { q: "What is RLHF used for?", a: ["Compressing images", "Tuning a model toward answers people prefer", "Cooling data centres"], c: 1, why: "Human rankings train the model to be more helpful and less harmful." },
      { q: "Why are GPUs good for AI?", a: ["They do many multiplications at the same time", "They store the internet", "They have built-in chatbots"], c: 0, why: "Neural networks are mostly matrix multiplication, which GPUs parallelize." },
      { q: "A single perceptron can only separate data with…", a: ["A circle", "A straight line (or flat plane)", "Any shape at all"], c: 1, why: "One neuron makes a linear boundary. Layers are needed for curves." }
    ]
  },

  university: {
    name: "University", ages: "Undergraduate and beyond", hue: "#C38BFF",
    blurb: "Optimization, the transformer block, scaling laws, post-training, retrieval and agents, inference economics, and open problems.",
    hero: "The full stack",
    sub: "The math, the systems and the physical constraints of modern AI, with the primary literature linked throughout.",
    sections: [
      { id: "erm", h: "Learning as optimization", w: "gradient", body: `
        <p>Supervised learning picks parameters θ for a function f<sub>θ</sub> that minimize expected loss over a data distribution. We only have a finite sample, so we minimize empirical risk instead:</p>
        <p class="formula" data-fx="erm">θ* = argmin<sub>θ</sub> (1/n) Σ<sub>i</sub> ℓ(f<sub>θ</sub>(x<sub>i</sub>), y<sub>i</sub>)</p>
        <p>Stochastic gradient descent estimates the gradient on a small random batch of examples (a minibatch) and moves every parameter a small step downhill:</p>
        <p class="formula" data-fx="sgd">θ ← θ − η ∇<sub>θ</sub> L</p>
        <p> In practice, adaptive optimizers (Adam and its variants), learning-rate warmup and decay schedules, and gradient clipping are standard. The loss surface of a deep network is non-convex. The demo shows how step size interacts with local minima on a 1-D toy surface. A standard reference for all of this is Goodfellow, Bengio and Courville. [@dlbook]</p>` },
      { id: "backprop", h: "Backpropagation and autodiff", body: `
        <p>A network is a composition of differentiable functions. Backpropagation applies the chain rule in reverse over the computation graph, reusing intermediate results so the full gradient costs only a small constant multiple of the forward pass. [@rumelhart]</p>
        <p class="formula" data-fx="backprop">∂L/∂W<sub>l</sub> = δ<sub>l</sub> · a<sub>l−1</sub><sup>⊤</sup>,&nbsp;&nbsp; δ<sub>l</sub> = (W<sub>l+1</sub><sup>⊤</sup> δ<sub>l+1</sub>) ⊙ σ′(z<sub>l</sub>)</p>
        <p>Modern frameworks implement this as reverse-mode automatic differentiation. Memory, not arithmetic, is usually the binding constraint: activations from the forward pass must be stored (or recomputed, via activation checkpointing) for the backward pass.</p>` },
      { id: "lm", h: "The language modeling objective", w: "tokens", body: `
        <p>An autoregressive LM factorizes the probability of a token sequence with the chain rule and is trained to minimize cross-entropy on the next token:</p>
        <p class="formula" data-fx="lm">p(x<sub>1:T</sub>) = Π<sub>t</sub> p<sub>θ</sub>(x<sub>t</sub> | x<sub>&lt;t</sub>),&nbsp;&nbsp; L = −(1/T) Σ<sub>t</sub> log p<sub>θ</sub>(x<sub>t</sub> | x<sub>&lt;t</sub>)</p>
        <p>Perplexity is exp(L). Text is first segmented with a subword tokenizer. Byte-pair encoding, adapted to NLP by Sennrich et al., greedily merges the most frequent adjacent symbol pairs into a fixed-size vocabulary, so any string can be encoded without unknown tokens. [@bpe] Token embeddings descend from earlier work on learned word vectors. [@word2vec] The tokenizer below is a simplified illustration, not a trained BPE vocabulary.</p>` },
      { id: "transformer", h: "The transformer block", w: "attention", body: `
        <p>Scaled dot-product attention projects each token into queries, keys and values: [@vaswani]</p>
        <p class="formula" data-fx="attention">Attention(Q, K, V) = softmax(QK<sup>⊤</sup> / √d<sub>k</sub>) V</p>
        <p>Multi-head attention runs h of these in parallel on lower-dimensional projections and concatenates them. A decoder block is: masked multi-head self-attention, then a position-wise MLP, each wrapped in a residual connection with layer normalization. Position is injected through positional encodings or rotary embeddings. Causal masking ensures token t only attends to tokens ≤ t.</p>
        <p>Attention is O(T²) in sequence length for both compute and memory, which drives research into efficient attention kernels and long-context methods. At inference time, keys and values for past tokens are cached (the <b>KV cache</b>), so generating each new token costs O(T) attention rather than recomputing everything.</p>` },
      { id: "scaling", h: "Scaling laws and compute", w: "flops", body: `
        <p>Kaplan et al. found that LM test loss falls as a smooth power law in parameters N, data D and compute C across many orders of magnitude, and gave the widely used approximation that training costs about 6 FLOPs per parameter per token: [@kaplan]</p>
        <p class="formula" data-fx="flops">C ≈ 6 · N · D</p>
        <p>Hoffmann et al. (Chinchilla) revisited the optimal split and found that for a fixed compute budget, parameters and tokens should grow in roughly equal proportion, which works out to about 20 training tokens per parameter. Many earlier models were undertrained by this standard. [@chinchilla] Stanford's AI Index reports that training compute for notable models has been doubling roughly every five months. [@aiindexRD]</p>
        <p>Estimate a training run below. Utilization (MFU) is the fraction of peak hardware throughput actually achieved, and is often well below 100% because of communication and memory overheads.</p>` },
      { id: "econ", h: "The economics of frontier AI", w: "traincost", body: `
        <p>Stanford's AI Index estimated training compute at about $78 million for GPT-4 and $191 million for Gemini Ultra, versus about $900 for the original 2017 transformer. [@aiindex24] [@aiindex13] DeepSeek reported roughly $300,000 for R1's reinforcement-learning stage, but that sat on top of a separately trained base model, so headline comparisons can mislead. [@sciam] [@deepseek]</p>
        <p>Capital is concentrated: U.S. AI investment was about $286 billion in 2025, more than ten times Europe's or China's. [@aiindex26] Meanwhile per-token prices fall steeply and competition is tight, with frontier labs separated by small margins on public leaderboards. [@aiindex] [@techreview26] Whether falling unit prices and rising total demand produce sustainable returns is an open economic question. See the <a href="#costs">costs</a> and <a href="#debates">debates</a> pages.</p>` },
      { id: "post", h: "Post-training", body: `
        <p>A pretrained model is a strong next-token predictor, not an assistant. Post-training shapes its behavior.</p>
        <ol class="steps">
          <li><b>Supervised fine-tuning (SFT)</b> on curated demonstrations of desired responses.</li>
          <li><b>Preference learning.</b> InstructGPT collected human rankings of outputs, trained a reward model on them, and optimized the policy against it with PPO under a KL penalty to the SFT model. Labelers preferred outputs from a 1.3B-parameter InstructGPT model over those of the 175B GPT-3. [@ouyang] [@gpt3] Variants that skip the explicit reward model, or use AI-generated feedback, are now common.</li>
          <li><b>Reasoning.</b> Prompting a model to produce intermediate steps (chain of thought) markedly improves multi-step reasoning in large models. [@cot] Later systems train models to produce and use such reasoning directly, trading extra inference compute for accuracy.</li>
        </ol>` },
      { id: "rag", h: "Retrieval, tools and agents", w: "agent", body: `
        <p>Parametric knowledge is frozen at training time and hard to attribute. Retrieval-augmented generation pairs a generator with a retriever over an external index, conditioning outputs on retrieved passages. [@rag] Tool use generalizes this: the model emits structured calls, the runtime executes them, and results are appended to context. Interleaving reasoning traces with actions (ReAct) improved both task success and interpretability of agent trajectories. [@react]</p>
        <p>The demo exposes three tools defined by this page (a calculator, a tokenizer, and a lookup over this site's sourced facts) to a live model. Note that the agent's reliability is bounded by its tools and by how well it decides when to call them.</p>` },
      { id: "systems", h: "Inference systems and economics", w: "energy", body: `
        <p>Training is compute-bound. Autoregressive decoding is usually <b>memory-bandwidth-bound</b>: each new token requires reading all the weights (and the KV cache) from high-bandwidth memory, while doing relatively little arithmetic per byte. Batching many requests amortizes weight reads, which is why serving systems batch aggressively. Quantization, speculative decoding and distillation all attack the same bottleneck.</p>
        <p>The results are dramatic: Stanford's AI Index reports that the price of querying a model at GPT-3.5's level of performance fell from about $20 to $0.07 per million tokens between late 2022 and late 2024. [@aiindex] Yet total demand is rising faster. The IEA estimates global data-centre electricity use at about 485 TWh in 2025, up 17% in a year, heading to about 950 TWh by 2030. [@iea26] Accelerated servers account for almost half of the projected net increase. [@ieaDemand] Grid connection is a hard constraint: the IEA estimates around 20% of planned data-centre projects could face delays. [@iea25]</p>
        <p>Facility efficiency matters: cooling ranges from about 7% of consumption in efficient hyperscale sites to over 30% in less efficient enterprise ones. [@ieaDemand] Water use splits into direct (on-site cooling, a local burden concentrated in hot periods) and indirect (water consumed generating the electricity). [@harvard] [@ukWater]</p>` },
      { id: "materials", h: "Materials and supply chains", w: "minerals", body: `
        <p>The USGS 2025 Critical Minerals List contains 60 minerals, adding 10 to the 2022 list. [@usgsList] AI hardware draws on several: high-purity silicon for wafers; gallium, germanium and arsenic for compound and specialty semiconductors; copper and aluminium for power distribution and thermal management; tantalum for capacitors; and tin, silver, gold, palladium and platinum for interconnects and contacts. The USGS reports 100% U.S. net import reliance for gallium, germanium, indium, tantalum and arsenic. [@usgsDC] Concentrated refining capacity turns minerals into a policy and security question, not only an engineering one.</p>` },
      { id: "open", h: "Open problems", body: `
        <div class="grid3">
          <div class="pill-card"><h4>Interpretability</h4><p>We can read every weight but still struggle to explain what computation a model performs. Mechanistic interpretability tries to reverse-engineer circuits inside networks.</p></div>
          <div class="pill-card"><h4>Evaluation</h4><p>Benchmarks saturate quickly and can leak into training data. Measuring real-world capability and reliability remains hard.</p></div>
          <div class="pill-card"><h4>Alignment and safety</h4><p>Ensuring capable systems reliably pursue intended goals, resist misuse and fail safely. NIST's AI RMF frames risk management for practitioners. [@nist]</p></div>
          <div class="pill-card"><h4>Efficiency</h4><p>Compute, energy and memory bandwidth grow faster than hardware efficiency. Better algorithms, sparsity and specialized chips are active areas.</p></div>
          <div class="pill-card"><h4>Data</h4><p>High-quality human text is finite. Synthetic data, multimodal data and data curation are open questions.</p></div>
          <div class="pill-card"><h4>Science</h4><p>Specialized models like AlphaFold show AI as a scientific instrument. [@alphafold] The 2024 Nobel Prizes in Physics and Chemistry both recognized AI-related work. [@nobelPhys] [@nobelChem]</p></div>
        </div>` },
      { id: "build", h: "Building agents in practice", w: "agentcode", body: `
        <p>A production agent is a loop around a model plus tools, state and guardrails. Frameworks such as Anthropic's Agent SDK package that loop with file, shell and web tools, subagents and hooks. [@agentSdk] The Model Context Protocol standardizes how agents connect to external tools and data, and is now stewarded by the Linux Foundation's Agentic AI Foundation with support from the major labs. [@aaif]</p>
        <p>The hard parts are evaluation (task-level test suites, not benchmarks), cost control (routing easy steps to small models, caching, batching) and safety (least-privilege tools, human approval for irreversible actions). The <a href="#choose">choosing an AI</a> page walks through the full path.</p>` },
      { id: "reading", h: "Core reading list", w: "reading", body: `<p>Primary sources, in the order the field developed. Every one is a peer-reviewed paper or a widely cited preprint from the original authors.</p>` }
    ],
    quiz: [
      { q: "Using C ≈ 6ND, about how many FLOPs to train a 70B-parameter model on 1.4T tokens?", a: ["≈ 5.9 × 10²³", "≈ 5.9 × 10¹⁸", "≈ 9.8 × 10²⁵"], c: 0, why: "6 × 7×10¹⁰ × 1.4×10¹² ≈ 5.9×10²³ FLOPs." },
      { q: "Why divide QKᵀ by √dₖ in attention?", a: ["To keep dot products from growing large and saturating the softmax", "To make the model smaller", "To enforce causality"], c: 0, why: "Dot products scale with dimension. Scaling keeps softmax gradients healthy." },
      { q: "Autoregressive decoding is usually bound by…", a: ["Memory bandwidth", "Disk space", "Network latency inside the GPU"], c: 0, why: "Each token requires reading weights and KV cache, with little arithmetic per byte." },
      { q: "The Chinchilla result suggests that for a fixed compute budget you should…", a: ["Scale parameters and tokens roughly equally", "Put nearly all compute into more parameters", "Train on fewer tokens"], c: 0, why: "Roughly 20 tokens per parameter is the compute-optimal rule of thumb." },
      { q: "What does the KV cache save?", a: ["Recomputing keys and values for past tokens", "Training data", "The tokenizer vocabulary"], c: 0, why: "Cached K and V make each new token cost O(T) attention instead of recomputing the prefix." }
    ]
  }
};

window.TIMELINE = [
  { y: "1943", h: "An artificial neuron on paper", p: "McCulloch and Pitts describe a simplified mathematical model of a neuron." },
  { y: "1950", h: "Can machines think?", p: "Alan Turing proposes the imitation game, now called the Turing test.", s: "turing" },
  { y: "1956", h: "AI gets its name", p: "The Dartmouth workshop, proposed in 1955, launches 'artificial intelligence' as a field.", s: "dartmouth" },
  { y: "1958", h: "The perceptron", p: "Frank Rosenblatt's perceptron learns to classify simple patterns.", s: "rosenblatt" },
  { y: "1970s", h: "First AI winter", p: "Early promises outrun results, and funding dries up." },
  { y: "1986", h: "Backpropagation", p: "Rumelhart, Hinton and Williams show how multilayer networks can learn useful internal representations.", s: "rumelhart" },
  { y: "1997", h: "LSTM, and Deep Blue", p: "LSTMs help networks remember across long sequences. IBM's Deep Blue beats chess champion Garry Kasparov.", s: "lstm" },
  { y: "1998", h: "Reading handwriting", p: "LeCun's convolutional networks read handwritten digits on checks.", s: "lecun" },
  { y: "2009", h: "ImageNet", p: "A dataset of millions of labelled images becomes the field's benchmark.", s: "imagenet" },
  { y: "2012", h: "The deep learning moment", p: "AlexNet, trained on GPUs, wins ImageNet by a huge margin.", s: "alexnet" },
  { y: "2016", h: "AlphaGo", p: "DeepMind's AlphaGo defeats Go champion Lee Sedol.", s: "alphago" },
  { y: "2017", h: "The transformer", p: "'Attention Is All You Need' introduces the architecture behind today's LLMs.", s: "vaswani" },
  { y: "2020", h: "Scale", p: "Scaling laws and GPT-3 show that bigger models trained on more data gain new abilities.", s: "kaplan" },
  { y: "2021", h: "AlphaFold", p: "AI predicts protein structures with high accuracy, transforming biology.", s: "alphafold" },
  { y: "2022", h: "Chatbots go mainstream", p: "Instruction tuning with human feedback makes LLMs useful assistants, and public chatbots launch.", s: "ouyang" },
  { y: "2024", h: "Nobel recognition", p: "Physics and Chemistry Nobel Prizes honor work on neural networks and protein structure prediction.", s: "nobelPhys" },
  { y: "2025", h: "Open reasoning models", p: "DeepSeek releases R1's weights and publishes its reinforcement-learning training method in Nature.", s: "deepseek" },
  { y: "2025", h: "Agents get shared standards", p: "The Model Context Protocol and other agent tools move to a neutral Linux Foundation home.", s: "aaif" },
  { y: "2026", h: "Copyright reckoning", p: "A judge approves a $1.5 billion settlement between Anthropic and authors over pirated books, the largest copyright class-action settlement in U.S. history.", s: "bartz" },
  { y: "Now", h: "Agents and infrastructure", p: "AI systems use tools and take multi-step actions, while data-centre energy demand climbs.", s: "iea26" }
];

window.GLOSSARY = [
  ["Activation function", "A function applied to a neuron's weighted sum, such as sigmoid or ReLU, that lets networks learn non-linear patterns."],
  ["Agent", "An AI system, usually an LLM in a loop, that can choose and use tools and take multiple steps toward a goal."],
  ["Algorithm", "A precise set of steps for solving a problem."],
  ["API", "Application programming interface: how programs talk to an AI model, usually paid per token."],
  ["Batch processing", "Sending many requests to run when capacity is free, usually at about half price."],
  ["Artificial intelligence (AI)", "The science of making machines able to perform tasks that normally require human intelligence."],
  ["Attention", "A mechanism that lets a model weigh how relevant every other token is when processing a token."],
  ["Backpropagation", "The method for efficiently computing how much each weight contributed to the error, using the chain rule backwards through the network."],
  ["Benchmark", "A standard test used to compare models."],
  ["Bias (in data)", "Systematic skew in training data that can lead a model to unfair or inaccurate outputs."],
  ["Context window", "The maximum number of tokens a model can consider at once."],
  ["Data centre", "A building full of servers, networking and cooling equipment that stores data and runs computations, including AI."],
  ["Deep learning", "Machine learning with neural networks that have many layers."],
  ["Deepfake", "Realistic fake images, audio or video made with AI, often of a real person."],
  ["Distillation", "Training a smaller model to copy a bigger model's behaviour, making it cheaper to run."],
  ["Embedding", "A list of numbers representing a token or item, placed so that similar things end up close together."],
  ["Fair use", "A U.S. legal doctrine allowing some uses of copyrighted work without permission. Whether AI training qualifies is being decided in court."],
  ["Fine-tuning", "Further training a pretrained model on a smaller, focused dataset."],
  ["FLOP", "One floating-point operation, like a single multiplication. Training compute is measured in FLOPs."],
  ["GPU", "Graphics processing unit. A chip that does many calculations in parallel, ideal for neural networks."],
  ["Gradient descent", "Repeatedly nudging parameters in the direction that reduces the loss."],
  ["Hallucination", "When a model produces confident-sounding information that is false or made up."],
  ["Inference", "Using a trained model to produce outputs."],
  ["KV cache", "Stored keys and values from earlier tokens, so a transformer doesn't recompute them for each new token."],
  ["Large language model (LLM)", "A very large neural network trained on text to predict the next token, usable for many language tasks."],
  ["Learning rate", "The size of each step in gradient descent."],
  ["Loss function", "A measure of how wrong a model's predictions are."],
  ["Machine learning", "Getting computers to learn patterns from data instead of following hand-written rules."],
  ["MCP (Model Context Protocol)", "An open standard for connecting AI models to tools and data, supported by most major AI apps."],
  ["Model", "The trained result of machine learning: a function that maps inputs to outputs."],
  ["Neural network", "Layers of simple connected units (neurons) whose weights are learned from data."],
  ["Open weights", "A model whose trained parameters are published, so anyone can download and run it."],
  ["Parameter", "A number inside a model, such as a weight or bias, that is adjusted during training."],
  ["Pretraining", "The first, largest phase of training an LLM, learning to predict the next token on huge datasets."],
  ["Prompt", "The input text you give an AI model."],
  ["Quantization", "Storing a model's numbers with fewer bits so it runs faster and fits on smaller hardware."],
  ["RAG", "Retrieval-augmented generation: looking up relevant documents and giving them to the model as context."],
  ["Reasoning model", "A model trained to work through a problem step by step before answering, using more compute per answer."],
  ["RLHF", "Reinforcement learning from human feedback: tuning a model toward outputs people rate higher."],
  ["Specialized model", "A model trained for one narrow task, such as spam filtering or protein structure prediction."],
  ["Temperature", "A setting that controls randomness when a model picks the next token."],
  ["Token", "A chunk of text, often a word or part of a word, that a language model processes as one unit."],
  ["Subscription", "A flat monthly fee for a chat app, with usage limits. Different from paying per token through an API."],
  ["Training", "The process of adjusting a model's parameters using data."],
  ["Transformer", "The neural network architecture, built around attention, behind modern LLMs."],
  ["TWh", "Terawatt-hour: a billion kilowatt-hours. Used to measure electricity use of countries and data centres."],
  ["Weight", "A parameter that sets how strongly one input or neuron influences another."]
];

window.READING = ["turing","dartmouth","rosenblatt","rumelhart","lstm","lecun","imagenet","alexnet","word2vec","bpe","alphago","vaswani","kaplan","gpt3","rag","alphafold","chinchilla","ouyang","cot","react","dlbook"];

/* Facts the agent demo can look up. Each carries its source id. */
window.FACTS = [
  { k: "data centre electricity 2024 global", v: "Data centres used about 415 TWh in 2024, about 1.5% of world electricity.", s: "iea25" },
  { k: "data centre electricity 2025 global", v: "Data-centre electricity use was about 485 TWh in 2025, up 17% from 2024; AI-focused data centres grew about 50%.", s: "iea26" },
  { k: "data centre electricity 2030 projection", v: "The IEA projects roughly 945 to 950 TWh by 2030, just under 3% of global electricity.", s: "iea26" },
  { k: "AI data centre households", v: "A typical AI-focused data centre uses as much electricity as 100,000 households; the largest under construction will use 20 times as much.", s: "iea25" },
  { k: "US data centre electricity share", v: "US data centres used 176 TWh (4.4% of US electricity) in 2023, projected at 325 to 580 TWh (6.7% to 12%) by 2028.", s: "lbnlNews" },
  { k: "US data centre water", v: "US data centres directly consumed roughly 17.5 billion gallons of water in 2023, which could double or quadruple by 2028.", s: "spectrum" },
  { k: "data centre cooling share", v: "Cooling uses about 7% of data-centre electricity in efficient hyperscale sites and over 30% in less efficient enterprise sites; servers use about 60%.", s: "ieaDemand" },
  { k: "training compute growth", v: "Training compute for notable AI models doubles about every five months; datasets every eight months; power use annually.", s: "aiindexRD" },
  { k: "inference cost decline", v: "The cost of querying a model at GPT-3.5 level fell from about $20 to $0.07 per million tokens between late 2022 and late 2024, over 280-fold.", s: "aiindex" },
  { k: "critical minerals list", v: "The 2025 US Critical Minerals List has 60 minerals: the 50 from 2022 plus 10 new ones, including copper and silicon.", s: "usgsList" },
  { k: "minerals import reliance", v: "US net import reliance: gallium, germanium, indium, tantalum, arsenic 100%; platinum 85%; tin 73%; silver 64%; aluminium 47%; copper 45%.", s: "usgsDC" },
  { k: "transformer origin", v: "The transformer architecture was introduced in 'Attention Is All You Need' (2017).", s: "vaswani" },
  { k: "chinchilla tokens per parameter", v: "Compute-optimal training uses roughly 20 tokens per parameter, scaling parameters and data equally.", s: "chinchilla" },
  { k: "training flops rule", v: "Training compute is approximately 6 x parameters x tokens FLOPs.", s: "kaplan" },
  { k: "training cost gpt-4 gemini ultra transformer", v: "Estimated training compute cost: GPT-4 about $78 million, Gemini Ultra about $191 million; the 2017 transformer about $900.", s: "aiindex24" },
  { k: "api price claude haiku sonnet opus fable", v: "Claude API per million tokens (input/output): Haiku 5.5 $0.10/$0.50, Sonnet 5.5 $2/$10, Opus 5.5 $4/$20, Fable 5.2 $8/$40 (checked Dec 2026).", s: "claudePricing" },
  { k: "api price openai gpt", v: "OpenAI API per million tokens (input/output): gpt-6-luna $0.10/$0.50, gpt-6.1-terra $1/$5, gpt-6.2-sol $2/$10, gpt-6.3-astra $8/$40 (checked Dec 2026).", s: "openaiPricing" },
  { k: "api price gemini google", v: "Gemini API per million tokens (input/output): 3.1 Flash-Lite $0.25/$1.50, 3.5 Flash $1.50/$9, 3.1 Pro preview $2/$12 (checked Dec 2026).", s: "geminiPricing" },
  { k: "subscription price plan claude chatgpt gemini", v: "Typical paid plans: Claude Pro $20/month, ChatGPT Plus $20/month, Google AI Pro $19.99/month; each has a free tier.", s: "claudePlans" },
  { k: "ai investment 2025 us europe china", v: "AI investment in 2025: United States about $286 billion, Europe about $21 billion, China about $12 billion.", s: "aiindex26" },
  { k: "jobs exposed imf", v: "Almost 40% of global employment is exposed to AI; about 60% in advanced economies.", s: "imf" },
  { k: "jobs created displaced 2030 wef", v: "By 2030, 170 million jobs created and 92 million displaced by all major trends, a net gain of 78 million.", s: "wef" },
  { k: "teens schoolwork chatbots pew", v: "54% of U.S. teens have used chatbots for schoolwork; 12% for emotional support or advice.", s: "pewTeens" },
  { k: "developers ai tools trust survey", v: "84% of developers use or plan to use AI tools; 46% distrust their accuracy versus 33% who trust it.", s: "stackoverflow" }
];

window.MINERALS = [
  { sym: "Cu", n: "Copper", part: "Wiring, circuit boards, heat sinks", imp: 45, kid: "Copper wires carry electricity all over the building." },
  { sym: "Al", n: "Aluminium", part: "Heat sinks and frames", imp: 47, kid: "Light metal fins pull heat away from hot chips." },
  { sym: "Si", n: "Silicon", part: "Chip wafers", imp: "<50", kid: "Comes from quartz. Almost every chip is built on a thin slice of it." },
  { sym: "Ga", n: "Gallium", part: "Semiconductors", imp: 100, kid: "A metal that melts in your hand! It helps make special fast chips." },
  { sym: "Ge", n: "Germanium", part: "Semiconductors, fibre optics", imp: 100, kid: "Helps chips and the glass cables that carry light signals." },
  { sym: "As", n: "Arsenic", part: "Semiconductors", imp: 100, kid: "Used in tiny amounts, very carefully, inside some chips." },
  { sym: "Au", n: "Gold", part: "Connectors and contacts", imp: 0, kid: "Gold doesn't rust, so it's perfect for tiny electric connections." },
  { sym: "Ag", n: "Silver", part: "Circuitry and contacts", imp: 64, kid: "Silver carries electricity even better than copper." },
  { sym: "Sn", n: "Tin", part: "Solder joining parts", imp: 73, kid: "Melted tin glues electronic parts onto boards." },
  { sym: "Ta", n: "Tantalum", part: "Capacitors", imp: 100, kid: "Makes tiny parts that store a little electricity." },
  { sym: "Pd", n: "Palladium", part: "Circuitry", imp: 36, kid: "A shiny metal used in small electronic parts." },
  { sym: "Pt", n: "Platinum", part: "Circuitry", imp: 85, kid: "A rare metal used in some electronic parts." },
  { sym: "In", n: "Indium", part: "Semiconductors and displays", imp: 100, kid: "Helps make screens you can touch." }
];

/* Plain-English explainers for every formula: what it says, each symbol, a worked example, and how to say it aloud. */
window.FORMULAS = {
  neuron: { plain: "Multiply each input by how much it matters, add everything up with a starting nudge, then squash the total into a number between 0 and 1.",
    say: "output equals sigma of: w one times x one, plus w two times x two, plus w three times x three, plus b.",
    sym: [["output", "The neuron's answer, between 0 (no) and 1 (yes)."], ["σ (sigma)", "The sigmoid function. It squashes any number into the range 0 to 1: big positive numbers become close to 1, big negative numbers close to 0."], ["x₁, x₂, x₃", "The inputs: the facts the neuron looks at, like \"is it sunny?\" as a number from 0 to 1."], ["w₁, w₂, w₃", "The weights: how much each input matters. Positive pushes toward yes, negative toward no. These are what training adjusts."], ["b", "The bias: a starting nudge added before squashing. A negative bias makes the neuron harder to switch on."]],
    ex: "Inputs 1, 0.5 and 0 with weights 2, 1 and 3, and bias −2: 2×1 + 1×0.5 + 3×0 − 2 = 0.5. Then σ(0.5) ≈ 0.62, so the neuron leans toward yes." },
  erm: { plain: "Pick the settings that make the average mistake across all your training examples as small as possible.",
    say: "theta star equals the theta that minimizes: one over n, times the sum over all examples, of the loss between the model's prediction and the right answer.",
    sym: [["θ (theta)", "All the model's adjustable numbers (its parameters) bundled together."], ["θ*", "The best possible settings: the ones we're searching for."], ["argmin over θ", "\"The θ that makes what follows as small as possible.\""], ["n", "How many training examples there are."], ["Σᵢ (sigma)", "Add up the next part for every example i, from 1 to n."], ["(1/n) Σᵢ", "Together: take the average over all examples."], ["ℓ (loss)", "A score for how wrong one prediction is. 0 means perfect."], ["f_θ(xᵢ)", "The model's prediction for example i, using settings θ."], ["yᵢ", "The correct answer for example i."]],
    ex: "Three examples with losses 0.2, 0.5 and 0.2 give an average of (0.2 + 0.5 + 0.2) / 3 = 0.3. Training searches for the θ that pushes that 0.3 as low as it can go." },
  sgd: { plain: "Measure which direction makes the error grow, then take a small step the opposite way. Repeat millions of times.",
    say: "theta becomes theta minus eta times the gradient of the loss with respect to theta.",
    sym: [["θ", "The model's parameters."], ["←", "\"Replace with\": the new value of θ is what's on the right."], ["η (eta)", "The learning rate: how big a step to take. Too big and you overshoot; too small and training crawls."], ["∇θ L (nabla)", "The gradient: for every parameter, how fast the loss L goes up if you increase that parameter. It points uphill."], ["minus sign", "Step against the gradient, which means downhill, toward lower loss."]],
    ex: "If a weight is 2, its gradient is 4 and the learning rate is 0.1, the update is 2 − 0.1 × 4 = 1.6. The weight moves down because increasing it was making the loss worse." },
  backprop: { plain: "Work backwards from the output. Each layer's share of the blame equals the next layer's blame, passed back through the connecting weights, scaled by how sensitive this layer was.",
    say: "The change in loss for layer l's weights equals that layer's error signal times the previous layer's activations, transposed. And layer l's error signal equals the next layer's weights, transposed, times the next layer's error signal, multiplied element by element by the slope of the activation function.",
    sym: [["∂L/∂W_l", "How much the loss L changes if you nudge the weights W in layer l. This is what gradient descent needs."], ["l, l−1, l+1", "Layer numbers: this layer, the one before it, the one after it."], ["δ_l (delta)", "Layer l's error signal: how much each of its neurons contributed to the mistake."], ["a_{l−1}", "The outputs (activations) of the previous layer, which were this layer's inputs."], ["⊤ (transpose)", "Flip a grid of numbers so rows become columns. Needed to make the multiplication line up."], ["W_{l+1}", "The weights connecting this layer to the next one."], ["⊙", "Multiply matching entries one by one, rather than full matrix multiplication."], ["σ′(z_l)", "The slope of the activation function at this layer's input z. A flat slope means small changes barely matter."]],
    ex: "In a two-layer network, the output layer's error is simply prediction minus target. Backprop sends that error through the output weights to give the hidden layer its error, then each layer's weight gradient is its error times its inputs. One backward pass gives every gradient at once." },
  lm: { plain: "The chance of a whole sentence is the chance of each word given the words before it, all multiplied together. Training makes the model less surprised by the real next word, on average.",
    say: "The probability of the whole sequence equals the product, over every position t, of the probability of token t given all earlier tokens. The loss L equals minus one over T, times the sum of the log of those probabilities.",
    sym: [["x_{1:T}", "A sequence of T tokens, from position 1 to position T."], ["x_t", "The token at position t."], ["x_{<t}", "All the tokens before position t: the context so far."], ["p(a | b)", "The probability of a, given b. The bar means \"given\"."], ["p_θ", "Probabilities as predicted by the model with parameters θ."], ["Πₜ (pi)", "Multiply the next part together for every position t."], ["log", "Logarithm. Turns multiplying tiny probabilities into adding, which is easier for computers."], ["−(1/T) Σₜ", "The average over all positions, with a minus sign so lower is better."], ["L", "The loss, also called cross-entropy. 0 would mean the model was certain and right every time."]],
    ex: "If the model gives the real next tokens probabilities 0.5 and 0.25, the loss is −(ln 0.5 + ln 0.25) / 2 ≈ 1.04. Perplexity is e^1.04 ≈ 2.8, which means the model was about as unsure as choosing between 2.8 equally likely words." },
  attention: { plain: "Every word asks a question, every word offers a label, and every word carries information. Match each question against all the labels, turn the match scores into percentages, then blend everyone's information by those percentages.",
    say: "Attention of Q, K and V equals softmax of Q times K transposed, divided by the square root of d k, all multiplied by V.",
    sym: [["Q (queries)", "One vector per token describing what it's looking for, like \"which noun do I refer to?\""], ["K (keys)", "One vector per token describing what it offers, like \"I'm a noun that can be light\"."], ["V (values)", "One vector per token holding the information it passes along if chosen."], ["QK⊤", "Dot products between every query and every key: a grid of match scores for every pair of tokens."], ["d_k", "The length of each key vector. Dividing by √d_k keeps the scores from getting too large, which would make softmax too extreme."], ["softmax", "Turns a list of scores into positive weights that add up to 1, giving bigger scores much bigger weights."], ["× V", "Blend the value vectors using those weights. The result is each token's new, context-aware meaning."]],
    ex: "If \"it\" scores 2, 1 and 0 against \"ball\", \"robot\" and \"was\", softmax gives about 67%, 24% and 9%. So \"it\" becomes mostly the meaning of \"ball\", plus a bit of the others." },
  flops: { plain: "The total arithmetic to train a model is about six times the number of parameters times the number of training tokens.",
    say: "C is approximately six times N times D.",
    sym: [["C", "Total training compute, counted in FLOPs (floating-point operations, like single multiplications or additions)."], ["N", "Number of parameters in the model."], ["D", "Number of tokens the model trains on."], ["6", "About 2 operations per parameter per token for the forward pass (multiply and add), and about 4 for the backward pass that computes gradients."], ["≈", "Approximately. It ignores smaller costs like attention over long contexts."]],
    ex: "A 70-billion-parameter model trained on 1.4 trillion tokens: 6 × 7×10¹⁰ × 1.4×10¹² ≈ 5.9×10²³ FLOPs. At 10¹⁸ useful FLOPs per second, that's about a week." }
};
