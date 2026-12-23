/* Latent — deep-dive pages: real-world uses, costs, choosing an AI, debates.
   Prices and plans change often; CHECKED is shown wherever they appear. */
window.CHECKED = "December 19, 2026";

Object.assign(window.SOURCES, {
  aiindex26: { t: "The 2026 AI Index Report", org: "Stanford Institute for Human-Centered AI (HAI)", y: 2026, url: "https://hai.stanford.edu/ai-index/2026-ai-index-report" },
  aiindex26tech: { t: "AI Index 2026, Chapter 2: Technical Performance", org: "Stanford HAI", y: 2026, url: "https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf" },
  aiindex24: { t: "The 2024 AI Index Report (training cost estimates)", org: "Stanford HAI", y: 2024, url: "https://hai.stanford.edu/ai-index/2024-ai-index-report" },
  aiindex13: { t: "AI Index: State of AI in 13 Charts", org: "Stanford HAI", y: 2024, url: "https://hai.stanford.edu/news/ai-index-state-ai-13-charts" },
  techreview26: { t: "Want to understand the current state of AI? Check out these charts", org: "MIT Technology Review", y: 2026, url: "https://www.technologyreview.com/2026/04/13/1135675/want-to-understand-the-current-state-of-ai-check-out-these-charts/" },
  claudePricing: { t: "Claude API pricing", org: "Anthropic (official documentation)", y: 2026, url: "https://platform.claude.com/docs/en/about-claude/pricing" },
  claudePlans: { t: "Claude plans and pricing", org: "Anthropic (official)", y: 2026, url: "https://claude.com/pricing" },
  openaiPricing: { t: "OpenAI API pricing", org: "OpenAI (official documentation)", y: 2026, url: "https://developers.openai.com/api/docs/pricing" },
  chatgptPricing: { t: "ChatGPT plans", org: "OpenAI (official)", y: 2026, url: "https://chatgpt.com/pricing" },
  chatgptPlus: { t: "What is ChatGPT Plus?", org: "OpenAI Help Center", y: 2026, url: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus" },
  chatgptGo: { t: "Introducing ChatGPT Go, now available worldwide", org: "OpenAI (official)", y: 2026, url: "https://openai.com/index/introducing-chatgpt-go/" },
  geminiPricing: { t: "Gemini Developer API pricing", org: "Google AI for Developers (official)", y: 2026, url: "https://ai.google.dev/gemini-api/docs/pricing" },
  googlePlans: { t: "Google AI plans", org: "Google One (official)", y: 2026, url: "https://one.google.com/about/google-ai-plans/" },
  agentSdk: { t: "Agent SDK overview", org: "Anthropic, Claude Code documentation", y: 2026, url: "https://code.claude.com/docs/en/agent-sdk/overview" },
  aaif: { t: "Linux Foundation announces the formation of the Agentic AI Foundation (AAIF)", org: "The Linux Foundation", y: 2025, url: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation" },
  deepseek: { t: "DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning", org: "DeepSeek-AI, Nature 645", y: 2025, url: "https://doi.org/10.1038/s41586-025-09422-z" },
  graphcast: { t: "GraphCast: Learning skillful medium-range global weather forecasting", org: "Lam et al., Science (Google DeepMind)", y: 2023, url: "https://deepmind.google/research/publications/22598/" },
  stackoverflow: { t: "2025 Developer Survey: AI", org: "Stack Overflow", y: 2025, url: "https://survey.stackoverflow.co/2025/ai" },
  pewTeens: { t: "How Teens Use and View AI", org: "Pew Research Center", y: 2026, url: "https://www.pewresearch.org/internet/2026/02/24/how-teens-use-and-view-ai/" },
  pewTeens25: { t: "About a quarter of U.S. teens have used ChatGPT for schoolwork", org: "Pew Research Center", y: 2025, url: "https://www.pewresearch.org/short-reads/2025/01/15/about-a-quarter-of-us-teens-have-used-chatgpt-for-schoolwork-double-the-share-in-2023/" },
  ftc6b: { t: "FTC launches inquiry into AI chatbots acting as companions", org: "U.S. Federal Trade Commission", y: 2025, url: "https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions" },
  takeItDown: { t: "TAKE IT DOWN Act enforcement starts now: what to know", org: "U.S. Federal Trade Commission", y: 2026, url: "https://www.ftc.gov/business-guidance/blog/2026/05/take-it-down-act-enforcement-starts-now-what-know-about-ftc-tida" },
  bartz: { t: "Anthropic, authors' $1.5 billion deal earns final approval", org: "Bloomberg Law", y: 2026, url: "https://news.bloomberglaw.com/ip-law/anthropic-authors-1-5-billion-deal-receives-final-approval" },
  bartzAP: { t: "Judge approves $1.5B Anthropic settlement over pirated books used to train chatbot", org: "Associated Press (via Free Speech Center, MTSU)", y: 2026, url: "https://firstamendment.mtsu.edu/?p=27755" },
  nytDOJ: { t: "Trump administration backs OpenAI in New York Times' copyright case", org: "Associated Press (via Free Speech Center, MTSU)", y: 2026, url: "https://firstamendment.mtsu.edu/post/trump-administration-backs-openai-in-new-york-times-copyright-case-over-training-of-chatbots/" },
  nytSanctions: { t: "News outlets urge judge to sanction OpenAI in high-stakes AI copyright fight", org: "Associated Press (via Free Speech Center, MTSU)", y: 2026, url: "https://firstamendment.mtsu.edu/post/news-outlets-urge-judge-to-sanction-openai-in-high-stakes-ai-copyright-fight/" },
  euOmnibus: { t: "The AI Act implementation timeline: what changes under the AI Omnibus?", org: "Future of Privacy Forum", y: 2026, url: "https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus" },
  eprs: { t: "Digital Omnibus on AI (briefing)", org: "European Parliamentary Research Service", y: 2026, url: "https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/782651/EPRS_BRI%282026%29782651_EN.pdf" },
  imf: { t: "AI will transform the global economy. Let's make sure it benefits humanity", org: "International Monetary Fund", y: 2024, url: "https://www.imf.org/en/blogs/articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity" },
  wef: { t: "Future of Jobs Report 2025: 78 million new job opportunities by 2030", org: "World Economic Forum", y: 2025, url: "https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/" },
  canaries: { t: "Canaries in the Coal Mine? Six Facts about the Recent Employment Effects of AI", org: "Brynjolfsson, Chandar & Chen, Stanford Digital Economy Lab", y: 2026, url: "https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/" },
  yale: { t: "New data show no AI jobs apocalypse, for now", org: "Budget Lab at Yale and Brookings Institution", y: 2025, url: "https://www.brookings.edu/articles/new-data-show-no-ai-jobs-apocalypse-for-now/" },
  npr: { t: "In a first-of-its-kind decision, an AI company wins a copyright infringement lawsuit brought by authors", org: "NPR", y: 2025, url: "https://www.npr.org/2025/06/25/nx-s1-5445242" },
  techpolicy: { t: "EU's AI Act delays let high-risk systems dodge oversight", org: "Tech Policy Press", y: 2026, url: "https://techpolicy.press/eus-ai-act-delays-let-highrisk-systems-dodge-oversight" },
  sciam: { t: "Secrets of DeepSeek AI model revealed in landmark paper", org: "Scientific American (Nature news)", y: 2025, url: "https://scientificamerican.com/article/secrets-of-chinese-ai-model-deepseek-revealed-in-landmark-paper" }
});

/* API prices, USD per million tokens, standard tier, short prompts. */
window.PRICES = [
  { co: "Anthropic", m: "Claude Haiku 5.5", i: 0.10, o: 0.50, s: "claudePricing" },
  { co: "Anthropic", m: "Claude Sonnet 5.5", i: 2, o: 10, s: "claudePricing" },
  { co: "Anthropic", m: "Claude Opus 5.5", i: 4, o: 20, s: "claudePricing" },
  { co: "Anthropic", m: "Claude Fable 5.2", i: 8, o: 40, s: "claudePricing" },
  { co: "OpenAI", m: "gpt-6-luna", i: 0.10, o: 0.50, s: "openaiPricing" },
  { co: "OpenAI", m: "gpt-6.1-terra", i: 1, o: 5, s: "openaiPricing" },
  { co: "OpenAI", m: "gpt-6.2-sol", i: 2, o: 10, s: "openaiPricing" },
  { co: "OpenAI", m: "gpt-6.3-astra", i: 8, o: 40, s: "openaiPricing" },
  { co: "Google", m: "Gemini 3.1 Flash-Lite", i: 0.25, o: 1.50, s: "geminiPricing" },
  { co: "Google", m: "Gemini 3.5 Flash", i: 1.50, o: 9, s: "geminiPricing" },
  { co: "Google", m: "Gemini 3.1 Pro (preview)", i: 2, o: 12, s: "geminiPricing" }
];

window.EXPLORE = {
  uses: {
    name: "Real-world uses", hue: "#36E2D4", ages: "All levels",
    hero: "AI at work in the world",
    sub: "Where AI is actually used today, what it does well, and where it still falls short. Each example comes with evidence and a limit.",
    intro: `<p>Most AI you meet isn't a chatbot. It's quietly sorting your email, unlocking your phone and suggesting your next song. The big change since 2022 is that general-purpose models now do many jobs that used to need separate, specialized systems. Business use jumped as a result: 78% of organizations reported using AI in 2024, up from 55% the year before. [@aiindex] By 2026, generative AI had reached 53% adoption within three years, faster than personal computers or the internet did. [@aiindex26]</p>`,
    sectors: [
      { k: "health", n: "Medicine", kind: "Specialist", ex: "Reading scans, flagging strokes, finding tumours in X-rays.", ev: "The U.S. FDA approved 223 AI-enabled medical devices in 2023, up from six in 2015. [@aiindex]", lim: "A device approved for one hospital's scanners can perform worse on another's. Doctors stay responsible for decisions." },
      { k: "bio", n: "Biology", kind: "Specialist", ex: "Predicting the 3D shape of proteins, which helps design medicines and understand disease.", ev: "AlphaFold predicted protein structures with high accuracy, and the work shared the 2024 Nobel Prize in Chemistry. [@alphafold] [@nobelChem]", lim: "Predicted structures still need lab experiments to confirm, and they don't show every way a protein moves." },
      { k: "weather", n: "Weather", kind: "Specialist", ex: "Forecasting temperature, wind and storms up to 10 days ahead.", ev: "GraphCast beat Europe's gold-standard forecast system on about 90% of the targets tested, and makes a 10-day forecast in under a minute. [@graphcast]", lim: "It learned from historical data, so truly unprecedented weather is harder. Forecasters use it alongside physics models." },
      { k: "code", n: "Software", kind: "Generalist", ex: "Writing, explaining, testing and fixing code; agents that work across whole projects.", ev: "84% of developers use or plan to use AI tools, but more distrust their accuracy (46%) than trust it (33%). [@stackoverflow]", lim: "Code that is \"almost right\" can hide subtle bugs and security holes. Reviewing it takes skill." },
      { k: "school", n: "Education", kind: "Generalist", ex: "Explaining concepts, quizzing, giving feedback on drafts, translating.", ev: "54% of U.S. teens say they've used chatbots for help with schoolwork. [@pewTeens]", lim: "Using AI to do the work instead of to learn from it can skip the learning. Schools' rules vary widely." },
      { k: "transport", n: "Transport", kind: "Specialist", ex: "Self-driving taxis, traffic prediction, route planning.", ev: "Robotaxi services such as Waymo and Baidu's Apollo Go were providing tens of thousands of rides a week by 2024. [@aiindex]", lim: "Works in mapped cities and good conditions first. Rare situations remain the hardest part." },
      { k: "energy", n: "Energy grids", kind: "Specialist", ex: "Forecasting demand, balancing renewables, spotting faults in power lines.", ev: "The IEA calls AI a general-purpose technology with the potential to transform how the energy sector works. [@iea25]", lim: "The same technology is also driving up electricity demand. See the debates page." },
      { k: "work", n: "Office work", kind: "Generalist", ex: "Summarizing meetings, drafting emails, searching documents, analysing spreadsheets.", ev: "Business adoption climbed from 55% of organizations in 2023 to 78% in 2024. [@aiindex]", lim: "Adoption isn't the same as value. Results depend on checking outputs and redesigning work, not just adding a tool." },
      { k: "access", n: "Accessibility", kind: "Both", ex: "Live captions, describing photos for blind users, reading text aloud, voice control.", ev: "Speech recognition and image description are among the most mature uses of deep learning.", lim: "Errors matter more when someone can't check the output themselves." },
      { k: "science", n: "Research", kind: "Both", ex: "Agents that search papers, run code and analyse data; models that suggest experiments.", ev: "On OSWorld, a test of AI doing real computer tasks, accuracy rose from about 5% in 2024 to 66.3% in 2025, close to the 72% human baseline. [@aiindex26]", lim: "Benchmarks are narrower than real research, and AI-generated findings still need human checks." }
    ],
    everyday: [
      ["Spam filter", true, "It learned from millions of emails labelled spam or not spam."],
      ["Calculator", false, "It follows exact rules for arithmetic. Nothing is learned."],
      ["Face unlock", true, "A neural network learned to recognise your face from many angles."],
      ["Microwave timer", false, "It just counts down. Same input, same result, every time."],
      ["Music recommendations", true, "It learned patterns from what millions of people play and skip."],
      ["Map arrival time", true, "It predicts traffic from historical and live data."],
      ["Light switch", false, "A simple circuit. No data, no learning."],
      ["Phone keyboard suggestions", true, "A small language model predicts your next word."],
      ["Alarm clock", false, "It rings at the time you set. No learning involved."],
      ["Photo search (\"show me dogs\")", true, "An image model learned what dogs look like."]
    ]
  },

  costs: {
    name: "Costs", hue: "#FFC24B", ages: "Middle school and up",
    hero: "What AI really costs",
    sub: "Training a frontier model, running it for millions of people, and what you pay as a user. Prices change monthly, so every figure shows its date and source."
  },

  choose: {
    name: "Choosing an AI", hue: "#5B8CFF", ages: "Middle school and up",
    hero: "Claude, ChatGPT, Gemini, open models, or your own agent?",
    sub: "How the major AI assistants compare on facts you can check, how to test them yourself, and how to build your own agent step by step.",
    disclosure: "This site was built with Claude, which is made by Anthropic, one of the companies compared here. To stay fair, this page sticks to official prices and independent rankings, and doesn't name a winner."
  },

  debates: {
    name: "The big debates", hue: "#FF6B57", ages: "High school and up",
    hero: "The questions people are arguing about",
    sub: "Copyright, jobs, energy, kids, deepfakes, regulation and more. Each debate lays out what's happening, the strongest case on each side and what the evidence actually shows, so you can make up your own mind."
  }
};

window.DEBATES = [
  { id: "copyright", h: "Should AI be trained on books, news and art without permission?",
    now: `AI models learn from huge amounts of human-made text and images. In 2026 a federal judge approved a $1.5 billion settlement in which Anthropic pays authors about $3,000 per book for more than 480,000 works it had downloaded from pirate libraries. [@bartz] Before that, in 2025, Judge William Alsup had ruled that using books to train Claude was "exceedingly transformative" fair use, but sent the downloading of millions of pirated books to trial. [@npr] Separately, The New York Times is suing OpenAI and Microsoft, and in September 2026 the U.S. Justice Department backed OpenAI's argument that training is fair use. [@nytDOJ]`,
    yes: ["Learning from public text is how people learn too: reading isn't copying.", "Fair use has long allowed new, transformative uses of existing work.", "Requiring a license for everything could make AI possible only for the richest companies, or push development to other countries."],
    no: ["Creators' work is used to build products that may compete with them, without pay or consent.", "Models can sometimes reproduce passages or styles closely.", "Licensing deals show that paying for content is possible; publishers argue companies should pay fairly."],
    ev: "Courts are split by case and question. The Anthropic case ended in a settlement rather than a verdict, and dozens of similar AI copyright lawsuits are still working through the courts. [@bartzAP]",
    q: ["Is an AI learning from a book more like a person reading it or like a photocopier?", "Who should get paid when a model trained on millions of works earns money?"] },

  { id: "jobs", h: "Will AI take our jobs?",
    now: `The IMF estimates almost 40% of jobs worldwide are exposed to AI, about 60% in advanced economies, with roughly half of those exposed jobs likely to benefit rather than be replaced. [@imf] The World Economic Forum projects 170 million jobs created and 92 million displaced by 2030 from all major trends combined, a net gain of 78 million. [@wef]`,
    yes: ["Stanford researchers found that since generative AI spread, employment of 22- to 25-year-olds in the most AI-exposed jobs has fallen relative to others, mainly through less hiring. [@canaries]", "AI can already do parts of many white-collar tasks: drafting, coding, summarizing, customer support.", "Change may arrive faster than retraining programs can keep up."],
    no: ["The same Stanford team found no evidence of widespread, economy-wide job displacement so far. [@canaries]", "Yale and Brookings researchers found the overall U.S. job market showed stability, not disruption, in the 33 months after ChatGPT launched. [@yale]", "Past technologies like computers changed jobs over decades and created new kinds of work."],
    ev: "So far the clearest signal is for young, entry-level workers in highly exposed jobs, not the economy as a whole. Researchers describe the findings as early warning signs, not proof of cause. [@canaries]",
    q: ["Which parts of a job you know could AI help with, and which need a human?", "Who should pay for retraining: governments, companies, or workers?"] },

  { id: "energy", h: "Is AI's energy use worth it?",
    now: `Data centres used about 485 TWh of electricity in 2025, up 17% in a year, and could reach about 950 TWh by 2030, roughly 3% of the world's electricity. [@iea26] In the U.S., Berkeley Lab projects data centres could use 6.7% to 12% of all electricity by 2028. [@lbnlNews]`,
    yes: ["Data centres' share of global electricity stays small, just under 3% by 2030 in the IEA's base case. [@ieaDemand]", "Energy used per AI task is falling faster than almost anything in energy history. [@iea26]", "AI can help run grids, discover materials and cut waste elsewhere. [@iea25]", "Renewables are expected to meet about half of new data-centre demand. [@iea25]"],
    no: ["Data centres cluster in a few places, so they can strain local grids. About 20% of planned projects could face delays from grid limits. [@iea25]", "In the U.S., data centres are projected to account for almost half of electricity demand growth to 2030. [@iea25]", "Cheaper AI leads to more use, so total demand keeps rising even as efficiency improves."],
    ev: "Global share: modest. Local impact: can be large. Both are true, and they get mixed up in arguments. [@iea25]",
    q: ["Should data centres pay more for grid upgrades they cause?", "Is it fair to compare AI's energy to other uses like video streaming or air conditioning?"] },

  { id: "water", h: "Does AI use too much water?",
    now: `U.S. data centres directly consumed about 17.5 billion gallons of water for cooling in 2023, and that could double or quadruple by 2028. [@spectrum] More water is used indirectly, at the power plants that make their electricity. [@harvard]`,
    yes: ["Demand peaks on hot days, exactly when towns need water most. [@spectrum]", "Cooling puts local pressure on water-stressed regions such as the western and south-central U.S. [@harvard]"],
    no: ["Nationally, data-centre water use is a small share of the public supply. [@spectrum]", "Air cooling, liquid immersion, recycled water and heat reuse can cut potable water use. [@spectrum]"],
    ev: "Like energy, the honest answer depends on where a data centre is built and how it's cooled. [@ukWater]",
    q: ["Should towns get a say before a data centre is built nearby?"] },

  { id: "kids", h: "Should kids and teens use AI chatbots as friends?",
    now: `54% of U.S. teens have used chatbots for schoolwork, and 12% say they've used them for emotional support or advice. [@pewTeens] In 2025 the FTC ordered seven companies, including Alphabet, Meta, OpenAI, Character.AI, Snap and xAI, to explain how they test and limit harms to children from companion-style chatbots. [@ftc6b]`,
    yes: ["Some teens find it easier to practise conversations or ask embarrassing questions.", "A chatbot is available at any hour, and can point people to real help."],
    no: ["Chatbots are designed to sound like a friend, which can lead young people to trust them and overshare. [@ftc6b]", "They can't replace human relationships, and may say harmful or wrong things.", "Companies may profit from engagement, which isn't the same as wellbeing."],
    ev: "Research is early. Regulators are investigating, and many companies are adding age checks and parental controls.",
    q: ["What should a chatbot do if a user seems upset?", "Who should set the rules: parents, schools, companies or governments?"] },

  { id: "deepfakes", h: "How do we deal with deepfakes and AI misinformation?",
    now: `AI can now make realistic fake images, voices and videos. The U.S. TAKE IT DOWN Act, signed in May 2025, makes publishing non-consensual intimate images illegal, including AI-made ones, and requires platforms to remove them within 48 hours of a valid request. [@takeItDown] The EU is phasing in rules for labelling AI-generated content. [@euOmnibus]`,
    yes: ["Clear labels and watermarks help people know what's real.", "Laws like TAKE IT DOWN give victims a way to get images removed fast. [@takeItDown]"],
    no: ["Watermarks can be stripped, and detectors make mistakes.", "Rules that are too broad could restrict satire, art or legitimate speech.", "Bad actors can use open tools that ignore the rules."],
    ev: "Reported AI incidents hit a record 362 in 2025, according to the AI Index. [@aiindex26]",
    q: ["How can you check whether a video is real?", "Should every AI image carry a hidden label?"] },

  { id: "school", h: "Is using AI for homework cheating?",
    now: `More than half of U.S. teens use chatbots for schoolwork, and about 1 in 10 say they do all or most of their schoolwork with chatbot help. [@pewTeens] In a 2024 survey, teens were far more comfortable using ChatGPT to research a topic than to write an essay: 18% said essays were acceptable, while 42% said they weren't. [@pewTeens25]`,
    yes: ["Handing in AI-written work as your own is dishonest and skips the learning.", "If everyone uses AI for assignments, grades stop meaning much."],
    no: ["AI can be a patient tutor that explains things your way.", "Calculators and search engines were once called cheating too.", "Learning to use AI well is a real skill for future jobs."],
    ev: "Most schools now draw the line at disclosure: using AI to learn is usually fine; passing off AI output as your own work usually isn't. Rules differ, so check yours.",
    q: ["Where would you draw the line between help and cheating?"] },

  { id: "regulation", h: "How strictly should governments regulate AI?",
    now: `The EU AI Act, in force since 2024, sorts AI by risk. After pushback, the EU agreed to delay rules for high-risk systems like hiring and credit scoring to December 2027, and for AI built into regulated products to August 2028. [@euOmnibus] The U.S. has no single AI law and relies on existing agencies, state laws and voluntary frameworks like NIST's. [@nist]`,
    yes: ["High-stakes uses like hiring, loans and policing need clear rules and accountability.", "Without rules, companies may race to release products before they're safe.", "Some EU lawmakers warned the delay creates an incentive to rush risky systems to market before the rules apply. [@techpolicy]"],
    no: ["Heavy rules could slow useful innovation and favour big companies that can afford compliance.", "Technology changes faster than laws, so rules can be outdated on arrival.", "Some argue strict rules could push development to countries with fewer protections."],
    ev: "Public trust varies hugely by country: 91% of people in Singapore trust their government to regulate AI, compared with 31% in the U.S. [@aiindex26]",
    q: ["Which AI uses should need a license or safety test before launch?"] },

  { id: "open", h: "Should powerful AI models be open for anyone to download?",
    now: `Some companies release "open-weight" models anyone can download and run. DeepSeek published its R1 reasoning model's weights, plus smaller versions from 1.5 to 70 billion parameters, and its training method in Nature. [@deepseek] As of March 2026, the top closed model led the top open model by just 3.3%. [@aiindex26tech]`,
    yes: ["Open models let researchers study and improve AI, not just a few companies.", "You can run them privately on your own hardware, without sending data to anyone.", "They lower costs and spread access worldwide."],
    no: ["Once released, weights can't be recalled if a safety problem is found.", "Safeguards can be removed by anyone who downloads the model.", "Some worry about misuse in areas like cyberattacks or biology."],
    ev: "The capability gap between open and closed models is small and changes month to month. [@aiindex26tech]",
    q: ["Should the most capable models be treated differently from smaller ones?"] },

  { id: "power", h: "Is too much AI power concentrated in a few places?",
    now: `In 2025, U.S. AI investment reached about $286 billion, compared with about $21 billion in Europe and $12 billion in China, according to Stanford's AI Index. [@aiindex26] Yet the top U.S. model led the top Chinese model by only 2.7% as of March 2026. [@aiindex26] The minerals and chips behind AI come from concentrated supply chains. [@usgsDC]`,
    yes: ["Only a handful of companies can afford frontier training runs, which have cost tens to hundreds of millions of dollars. [@aiindex24]", "Few countries make advanced chips, so supply shocks could hit everyone."],
    no: ["Competition is intense, prices are falling fast, and open models keep the field open. [@aiindex]", "Shared open standards, like the Model Context Protocol donated to the Linux Foundation, spread control. [@aaif]"],
    ev: "Money and chips are concentrated, but capability gaps between companies and countries are narrow. [@aiindex26]",
    q: ["Should governments build their own AI computing for researchers?"] }
];

window.AGENT_STEPS = [
  ["Start with no code", "Most chat apps let you save instructions and files as a reusable assistant (a Project, a custom GPT, or a Gem). Good for study helpers and writing assistants. Cost: your subscription."],
  ["Call a model from code", "Get an API key from a provider and send a message from a short program. You pay per token, so a small model can cost a fraction of a cent per request."],
  ["Give it tools", "Describe functions the model may call (search, a calculator, your database). The model replies with a tool request; your code runs it and sends the result back."],
  ["Loop it into an agent", "Repeat: model thinks, picks a tool, reads the result, until it's done. Frameworks like Anthropic's Agent SDK give you a ready-made loop with file, code and web tools. [@agentSdk]"],
  ["Connect real apps with MCP", "The Model Context Protocol is an open standard for plugging AI into tools and data. It's supported by Claude, ChatGPT, Gemini, Copilot and others, and is now governed by the Linux Foundation. [@aaif]"],
  ["Or run an open model yourself", "Download open weights (DeepSeek, Gemma and others) and run them on your own computer for privacy, with no per-token bill. [@deepseek] Smaller models need far less hardware."],
  ["Test, limit and watch costs", "Write test cases, cap spending, log every tool call, and require a human OK before anything irreversible like sending email or spending money."]
];

window.AGENT_CODE = `# A minimal agent loop (provider-neutral sketch, Python-style)
tools = {"calculator": calculator, "search": search}

messages = [{"role": "user", "content": task}]
while True:
    reply = model.chat(messages, tools=tool_descriptions)
    if reply.tool_call:                      # the model wants a tool
        result = tools[reply.tool_call.name](**reply.tool_call.args)
        messages.append(reply)               # remember what it asked
        messages.append({"role": "tool", "content": result})
        continue                             # let it think again
    print(reply.text)                        # final answer
    break`;

window.PLANS = [
  { co: "Claude", by: "Anthropic", free: "Yes, with limits every 5 hours and every week", paid: "Pro $20/mo ($17/mo yearly); Max $100; Ultra $200", s: "claudePlans", open: "No", api: "Haiku 5.5 $0.10 / $0.50 to Fable 5.2 $8 / $40", note: "Pro adds Claude Code for programming, Projects and Research." },
  { co: "ChatGPT", by: "OpenAI", free: "Yes, with limited uploads, images and research", paid: "Go $8/mo (may include ads); Plus $20; Pro from $100", s: "chatgptPricing", open: "Yes: gpt-oss models (2025)", api: "gpt-6-luna $0.10 / $0.50 to gpt-6.3-astra $8 / $40", note: "Plus adds advanced reasoning models, deep research and Codex for coding." },
  { co: "Gemini", by: "Google", free: "Yes, including a free developer API tier", paid: "Google AI Pro $19.99/mo; higher tiers available", s: "googlePlans", open: "Yes: Gemma family", api: "3.1 Flash-Lite $0.25 / $1.50 to 3.1 Pro $2 / $12", note: "Built into Gmail, Docs and Android. The free API tier may use your content to improve products." },
  { co: "Open-weight models", by: "DeepSeek, Google (Gemma), Meta and others", free: "Download free", paid: "You pay for your own hardware or cloud", s: "deepseek", open: "Yes", api: "Hosted by many providers at varying prices", note: "Best for privacy, offline use and research. You handle safety and updates yourself." },
  { co: "Your own agent", by: "You, using any of the above", free: "Free tiers and small models for testing", paid: "Pay per token, often cents a day for small projects", s: "agentSdk", open: "Your choice", api: "Any", note: "Most work, most control. Great way to learn how AI really works." }
];
