/* Latent: the "Build one yourself" chapters. Loaded after content.js, before app.js. */
(() => {
const L = window.LEVELS, S = window.SOURCES;
Object.assign(S, {
  ptQuick: { t: "PyTorch Quickstart and Learn the Basics tutorials", org: "PyTorch Foundation", y: 2026, url: "https://docs.pytorch.org/tutorials/beginner/basics/quickstart_tutorial.html" },
  ptTrain: { t: "Training with PyTorch", org: "PyTorch Foundation", y: 2026, url: "https://docs.pytorch.org/tutorials/beginner/introyt/trainingyt.html" },
  sklearn: { t: "Getting Started with scikit-learn", org: "scikit-learn developers", y: 2026, url: "https://scikit-learn.org/stable/getting_started.html" },
  colab: { t: "Google Colab: Frequently Asked Questions", org: "Google", y: 2026, url: "https://research.google.com/colaboratory/faq.html" },
  safetensors: { t: "Safetensors documentation", org: "Hugging Face", y: 2026, url: "https://huggingface.co/docs/safetensors/index" },
  hfTrain: { t: "Transformers documentation: Fine-tuning", org: "Hugging Face", y: 2026, url: "https://huggingface.co/docs/transformers/training" },
  llama3: { t: "The Llama 3 Herd of Models", org: "Llama Team, Meta", y: 2024, url: "https://arxiv.org/abs/2407.21783" },
  lora: { t: "LoRA: Low-Rank Adaptation of Large Language Models", org: "Hu et al., ICLR 2022", y: 2021, url: "https://arxiv.org/abs/2106.09685" },
  h100: { t: "NVIDIA H100 GPU specifications", org: "NVIDIA", y: 2026, url: "https://www.nvidia.com/en-us/data-center/h100/" },
  dlFrameworks: { t: "Deep Learning Frameworks", org: "NVIDIA Developer", y: 2026, url: "https://developer.nvidia.com/deep-learning-frameworks" },
  jaxStack: { t: "Building production AI on Cloud TPUs with JAX", org: "Google Cloud", y: 2026, url: "https://docs.cloud.google.com/tpu/docs/jax-ai-stack" },
  adam: { t: "Adam: A Method for Stochastic Optimization", org: "Kingma and Ba, ICLR 2015", y: 2014, url: "https://arxiv.org/abs/1412.6980" },
  zero: { t: "ZeRO: Memory Optimizations Toward Training Trillion Parameter Models", org: "Rajbhandari et al., Microsoft", y: 2019, url: "https://arxiv.org/abs/1910.02054" },
  mixedPrec: { t: "Mixed Precision Training", org: "Micikevicius et al., ICLR 2018", y: 2017, url: "https://arxiv.org/abs/1710.03740" },
  doubleDescent: { t: "Deep Double Descent: Where Bigger Models and More Data Hurt", org: "Nakkiran et al.", y: 2019, url: "https://arxiv.org/abs/1912.02292" },
  ddpm: { t: "Denoising Diffusion Probabilistic Models", org: "Ho, Jain and Abbeel, NeurIPS 2020", y: 2020, url: "https://arxiv.org/abs/2006.11239" },
  uciDigits: { t: "Optical Recognition of Handwritten Digits (dataset, CC BY 4.0)", org: "Alpaydin and Kaynak, UCI Machine Learning Repository", y: 1998, url: "https://archive.ics.uci.edu/dataset/80/optical+recognition+of+handwritten+digits" }
});

/* ---------- code samples: each was run, and "out" is what it printed ---------- */
window.CODE = {
  scratch: { name: "No libraries", lang: "Python", file: "scratch.py", needs: "Nothing but Python", src: `# hours studied -> test score. No libraries at all.
hours  = [1, 2, 3, 4, 5]
scores = [52, 58, 65, 70, 77]

w, b = 0.0, 0.0
lr = 0.02

for step in range(5000):
    grad_w = grad_b = 0
    for x, y in zip(hours, scores):
        error = (w * x + b) - y
        grad_w += 2 * error * x / len(hours)
        grad_b += 2 * error / len(hours)
    w -= lr * grad_w
    b -= lr * grad_b

print(f"score = {w:.2f} * hours + {b:.2f}")
print(f"6 hours -> {w * 6 + b:.1f}")`, out: `score = 6.20 * hours + 45.80
6 hours -> 83.0`, notes: [
    [2, 3, "The data. Five students, with the hours they studied and the score they got. This is the \"feeding\": two lists of numbers."],
    [5, 5, "The model is just two numbers, w and b. They start at zero, so at first it knows nothing."],
    [6, 6, "The learning rate: how big each correction is."],
    [8, 8, "Go over the data 5,000 times."],
    [11, 11, "Make a guess, w * x + b, and measure how far off it is."],
    [12, 13, "Work out which way to nudge w and b to shrink the error. This is the gradient."],
    [14, 15, "Nudge them. These two lines are the learning."],
    [17, 18, "After training, the \"AI\" is the two numbers 6.20 and 45.80. Now it can answer a question it never saw: 6 hours."]] },
  spam: { name: "Spam filter", lang: "Python", file: "spam.py", needs: "pip install scikit-learn", src: `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

texts  = ["win a free prize now", "claim your free money", "urgent prize waiting",
          "are we still on for lunch", "notes from math class", "see you at practice"]
labels = ["spam", "spam", "spam", "ok", "ok", "ok"]

model = make_pipeline(CountVectorizer(), MultinomialNB())
model.fit(texts, labels)

print(model.predict(["free prize for you", "lunch after class"]))`, out: `['spam' 'ok']`, notes: [
    [1, 3, "Borrow tools other people wrote. scikit-learn is a free library of ready-made learning algorithms."],
    [5, 7, "The data: six messages, and a label for each. A real filter would use many thousands."],
    [9, 9, "Two pieces joined together. CountVectorizer turns text into word counts (numbers). MultinomialNB learns which words go with which label."],
    [10, 10, "fit means train. This one line is where the learning happens."],
    [12, 12, "predict means use. These two messages weren't in the training data."]] },
  digits: { name: "Read handwriting", lang: "Python", file: "digits.py", needs: "pip install scikit-learn", src: `from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = load_digits(return_X_y=True)
print("shape:", X.shape)

X_train, X_test, y_train, y_test = train_test_split(
    X / 16, y, test_size=0.2, random_state=0)

model = MLPClassifier(hidden_layer_sizes=(32,), max_iter=500, random_state=0)
model.fit(X_train, y_train)

print("train accuracy:", round(model.score(X_train, y_train), 3))
print("test accuracy: ", round(model.score(X_test, y_test), 3))`, out: `shape: (1797, 64)
train accuracy: 1.0
test accuracy:  0.978`, notes: [
    [5, 6, "Load 1,797 tiny pictures of digits. Each is 8 by 8 pixels, so 64 numbers per picture."],
    [8, 9, "Hide 20% of the pictures so we can test fairly later. Dividing by 16 scales every pixel to between 0 and 1."],
    [11, 11, "A neural network with one hidden layer of 32 neurons."],
    [12, 12, "Train it. This takes seconds on an ordinary laptop."],
    [14, 15, "It gets 100% on pictures it has seen but 97.8% on new ones. The second number is the honest one."]] },
  loop: { name: "PyTorch loop", lang: "Python", file: "loop.py", needs: "pip install torch scikit-learn", src: `import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset
from sklearn.datasets import load_digits

torch.manual_seed(0)
X, y = load_digits(return_X_y=True)
X = torch.tensor(X, dtype=torch.float32) / 16
y = torch.tensor(y)
order = torch.randperm(len(X))
train, test = order[:1437], order[1437:]

loader = DataLoader(TensorDataset(X[train], y[train]), batch_size=64, shuffle=True)
device = "cuda" if torch.cuda.is_available() else "cpu"
model = nn.Sequential(nn.Linear(64, 128), nn.ReLU(), nn.Linear(128, 10)).to(device)
opt = torch.optim.AdamW(model.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()

for epoch in range(20):
    model.train()
    for xb, yb in loader:
        xb, yb = xb.to(device), yb.to(device)
        loss = loss_fn(model(xb), yb)
        opt.zero_grad()
        loss.backward()
        opt.step()

model.eval()
with torch.no_grad():
    pred = model(X[test].to(device)).argmax(1).cpu()
print("parameters:", sum(p.numel() for p in model.parameters()))
print("test accuracy:", round((pred == y[test]).float().mean().item(), 3))
torch.save(model.state_dict(), "digits.pt")`, out: `parameters: 9610
test accuracy: 0.95`, notes: [
    [6, 11, "Fix the random seed, load data as float32 tensors, and split by a random permutation so train and test never overlap."],
    [13, 13, "The DataLoader shuffles and serves mini-batches of 64. Shuffling keeps gradient estimates close to unbiased."],
    [14, 14, "The same code runs on a CPU or an NVIDIA GPU. \"cuda\" sends the arithmetic to the GPU."],
    [15, 15, "Architecture: 64 → 128 → 10. Parameters: 64×128 + 128 + 128×10 + 10 = 9,610."],
    [16, 17, "Optimizer and loss. CrossEntropyLoss takes raw logits and applies log-softmax internally, so there's no softmax in the model."],
    [22, 23, "Move the batch to the device, then forward pass and loss."],
    [24, 24, "Gradients accumulate by default, so clear them. Forgetting this line is a classic bug."],
    [25, 26, "Backward pass fills p.grad for every parameter, then the optimizer updates the weights."],
    [28, 30, "Evaluation mode, no gradient tracking, and argmax over the 10 class scores."],
    [33, 33, "Save the state dict. The file is about 40 KB: 9,610 numbers × 4 bytes, plus names and shapes."]] },
  autograd: { name: "Autograd from scratch", lang: "Python", file: "autograd.py", needs: "Nothing but Python", src: `class Value:
    def __init__(self, data, parents=(), backward=lambda: None):
        self.data, self.grad = data, 0.0
        self.parents, self._backward = parents, backward

    def __add__(self, other):
        out = Value(self.data + other.data, (self, other))
        def backward():
            self.grad  += out.grad
            other.grad += out.grad
        out._backward = backward
        return out

    def __mul__(self, other):
        out = Value(self.data * other.data, (self, other))
        def backward():
            self.grad  += other.data * out.grad
            other.grad += self.data * out.grad
        out._backward = backward
        return out

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v not in seen:
                seen.add(v)
                for p in v.parents: visit(p)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order): v._backward()

w, x, b = Value(3.0), Value(2.0), Value(1.0)
y = w * x + b
loss = y * y
loss.backward()
print(loss.data, w.grad, x.grad, b.grad)`, out: `49.0 28.0 42.0 14.0`, notes: [
    [1, 4, "Each Value remembers its number, its gradient, what it was computed from, and how to pass gradient back."],
    [6, 12, "Addition passes the gradient through unchanged to both inputs."],
    [14, 20, "Multiplication passes back the gradient times the other input: the product rule. Note += because a value may be used more than once."],
    [22, 31, "Sort the graph so each node comes after its inputs, seed the output with 1, then walk it in reverse."],
    [33, 36, "y = 3×2 + 1 = 7 and loss = 49. By hand: dL/dy = 2y = 14, so dL/dw = 14x = 28, dL/dx = 14w = 42, dL/db = 14."],
    [37, 37, "It matches. PyTorch's autograd does this for tensors, with hundreds of operations instead of two."]] },
  gpt: { name: "Tiny GPT", lang: "Python", file: "gpt.py", needs: "pip install torch", src: `import torch
from torch import nn
from torch.nn import functional as F

torch.manual_seed(0)
text = "the cat sat on the mat. the dog sat on the log. " * 20
chars = sorted(set(text))
ids = torch.tensor([chars.index(c) for c in text])
T, C = 32, 64                      # context length, width

class TinyGPT(nn.Module):
    def __init__(self):
        super().__init__()
        self.tok = nn.Embedding(len(chars), C)
        self.pos = nn.Embedding(T, C)
        self.block = nn.TransformerEncoderLayer(
            C, nhead=4, dim_feedforward=4 * C, dropout=0.0,
            batch_first=True, norm_first=True)
        self.head = nn.Linear(C, len(chars))

    def forward(self, x):
        n = x.shape[1]
        mask = nn.Transformer.generate_square_subsequent_mask(n)
        h = self.tok(x) + self.pos(torch.arange(n))
        return self.head(self.block(h, src_mask=mask, is_causal=True))

model = TinyGPT()
opt = torch.optim.AdamW(model.parameters(), lr=3e-3)
for step in range(301):
    i = torch.randint(len(ids) - T - 1, (16,))
    x = torch.stack([ids[j:j + T] for j in i])
    y = torch.stack([ids[j + 1:j + T + 1] for j in i])
    loss = F.cross_entropy(model(x).flatten(0, 1), y.flatten())
    opt.zero_grad(); loss.backward(); opt.step()
    if step % 100 == 0: print(step, round(loss.item(), 3))

out = ids[:4][None]
for _ in range(40):
    logits = model(out[:, -T:])[:, -1]
    out = torch.cat([out, torch.multinomial(logits.softmax(-1), 1)], 1)
print("".join(chars[i] for i in out[0]))
print("parameters:", sum(p.numel() for p in model.parameters()))`, out: `0 2.932
100 0.063
200 0.08
300 0.06
the dog sat on the log. the cat sat on the m
parameters: 53838`, notes: [
    [6, 8, "The corpus and the tokenizer. Here a token is one character, and its id is its position in the alphabet we found."],
    [14, 15, "Two learned tables: what the token is, and where it sits."],
    [16, 18, "One pre-norm transformer block: 4-head self-attention plus an MLP four times wider. Large models stack dozens or more."],
    [23, 23, "The causal mask. PyTorch calls the layer an \"encoder\" layer, but with this mask no position can see the future, which makes it GPT-style."],
    [31, 32, "The trick that needs no labels: the target is the input shifted by one character."],
    [33, 34, "Cross-entropy on every position at once, then the usual update. Loss falls from 2.932 to about 0.06."],
    [37, 40, "Generation: run the model, sample one character from the last position's distribution, append, repeat."],
    [41, 41, "It has memorized two sentences, because that's all it was given. Same algorithm, trillions of tokens and billions of parameters: that's an LLM's pretraining."]] },
  lora: { name: "LoRA layer", lang: "Python", file: "lora.py", needs: "pip install torch", src: `import torch
from torch import nn

class LoRALinear(nn.Module):
    def __init__(self, base, r=8, alpha=16):
        super().__init__()
        self.base = base.requires_grad_(False)      # freeze W
        self.A = nn.Parameter(torch.randn(r, base.in_features) * 0.01)
        self.B = nn.Parameter(torch.zeros(base.out_features, r))
        self.scale = alpha / r

    def forward(self, x):
        return self.base(x) + self.scale * (x @ self.A.T @ self.B.T)

layer = LoRALinear(nn.Linear(4096, 4096, bias=False))
total = sum(p.numel() for p in layer.parameters())
train = sum(p.numel() for p in layer.parameters() if p.requires_grad)
print(f"{train:,} of {total:,} weights train ({100 * train / total:.2f}%)")`, out: `65,536 of 16,842,752 weights train (0.39%)`, notes: [
    [7, 7, "Freeze the original weights. They never change."],
    [8, 9, "Two thin matrices. B starts at zero, so at step 0 the layer behaves exactly like the original."],
    [13, 13, "Output = original + a small learned correction of rank r."],
    [15, 18, "For a 4096 × 4096 layer at rank 8, only 0.39% of the numbers are trained."]] }
};

/* ---------- sections ---------- */
const N = {};
N.primary = [
  { after: "sort", id: "draw", h: "Draw a number for a real AI", w: "digit", wopt: { kid: true }, body: `
    <p>This AI is <b>real</b>, and it lives right inside this page. It learned to read numbers by looking at more than a thousand pictures of numbers that people wrote by hand. [@uciDigits]</p>
    <p>Draw a big number in the box. The AI will guess what it is.</p>
    <p><b>Try to trick it!</b> Draw a messy number, or a smiley face. It will still guess a number, because numbers are the only thing it ever learned.</p>` },
  { after: "draw", id: "pix", h: "Computers see numbers", w: "feed", wopt: { kid: true }, body: `
    <p>You see a picture. A computer sees a big grid of <b>numbers</b>.</p>
    <p>A dark square is a small number. A bright square is a big number. Tap the squares to paint, and watch the numbers change.</p>
    <p>That's how we "feed" pictures to an AI. We turn them into numbers first. We do the same with sounds and words.</p>` },
  { after: "pix", id: "steps", h: "How do you make an AI?", body: `
    <p>Making an AI is a bit like teaching a puppy a trick.</p>
    <ol class="steps">
      <li><b>Pick one job.</b> "Tell cats from dogs."</li>
      <li><b>Collect examples.</b> Lots of cat pictures and lots of dog pictures.</li>
      <li><b>Label them.</b> A person says which is which.</li>
      <li><b>Practice.</b> The computer guesses. If it's wrong, it changes itself a tiny bit. It does this again and again.</li>
      <li><b>Test it.</b> Show it <i>new</i> pictures it has never seen.</li>
      <li><b>Use it.</b> Put it in an app.</li>
    </ol>
    <p>People type instructions to make all of this happen. That's called <b>code</b>. The most popular code language for AI is named <b>Python</b>, like the snake!</p>` }
];
N.middle = [
  { after: "train", id: "make", h: "How do you make an AI?", w: "project", wopt: { kid: true }, body: `
    <p>Every AI, from a spam filter to a chatbot, is made with the same six steps: <b>pick a job, collect data, turn it into numbers, choose a model, train, then test</b>.</p>
    <p>What changes is the data. A music app learns from what people play. A game AI learns from its own wins and losses. Pick a project and walk through it.</p>` },
  { after: "make", id: "feed", h: "How do you \"feed\" data to an AI?", w: "feed", body: `
    <p>Nobody pours data into a computer. "Feeding" means a program <b>reads files, turns them into numbers, and passes them to the model in small groups</b> called batches.</p>
    <ul>
      <li><b>Pictures</b> become grids of brightness numbers.</li>
      <li><b>Sound</b> becomes thousands of height measurements per second.</li>
      <li><b>Words</b> become ID numbers.</li>
      <li><b>Tables</b> are already numbers, but they get resized so no column is unfairly huge.</li>
    </ul>
    <p>Try each tab to see the numbers a model really gets.</p>` },
  { after: "feed", id: "live", h: "Where does an AI live?", w: "digit", body: `
    <p>An AI model is a <b>file</b>, a bit like a photo or a song. But instead of pixels or sound, the file holds the numbers the model learned, called <b>weights</b>.</p>
    <p>A file can't do anything alone. A program opens it, takes your input, does the math, and gives an answer.</p>
    <ul>
      <li><b>Small models</b> can live on your phone or in a web page.</li>
      <li><b>Huge models</b> like chatbots live on computers in data centres. Your phone just sends messages back and forth.</li>
    </ul>
    <p>The model here is tiny: <b>2,410 numbers</b>. It's running on <i>your</i> device right now. Turn off your internet and it still works. It learned from digits that real people wrote by hand. [@uciDigits]</p>` },
  { after: "live", id: "code", h: "Is AI made of code?", w: "codelab", wopt: { set: ["scratch"] }, body: `
    <p>Partly. There are two pieces:</p>
    <ul>
      <li><b>Code</b> that people write. It says how to load data, how to learn, and how to answer.</li>
      <li><b>Weights</b> that nobody writes. The code <i>finds</i> them by practicing on data.</li>
    </ul>
    <p>Most AI code is written in <b>Python</b>, because it's easy to read. Here's a complete one that learns how study time affects a test score. The scores are made up, but the learning is real. Press through the notes to see what each part does.</p>` }
];
N.high = [
  { after: "perceptron", id: "trainlive", h: "Train a real network, right here", w: "trainer", body: `
    <p>This is not an animation. When you press <b>Train</b>, your device runs real backpropagation on a small neural network, thousands of times.</p>
    <p>The network sees only two numbers for each dot (its left-right and up-down position) and must learn which color it is. The background shows what it currently believes about every spot.</p>
    <h3>Experiments to try</h3>
    <ul>
      <li>Use <b>Circle</b> with 1 neuron per layer. It fails: one neuron can only bend space one way. Now try 4.</li>
      <li>Use <b>Spiral</b> with 2 neurons, then 8. The harder the pattern, the more neurons and time it needs.</li>
      <li>Turn the <b>learning rate</b> all the way up. Watch the loss curve jump around.</li>
      <li>Open <b>Look inside the model</b>. Those numbers <i>are</i> the AI. Everything it learned is in that list.</li>
    </ul>` },
  { part: "Build one yourself", id: "where", h: "Where does an AI actually live?", w: "filesize", body: `
    <p>A trained model is <b>a file full of numbers</b>. That's the whole physical thing. You can copy it, email it if it's small, or put it on a USB stick.</p>
    <p>To use it, three things have to come together:</p>
    <ol class="steps">
      <li><b>The weights file.</b> Often saved in a format such as safetensors, made for storing these grids of numbers safely and loading them fast. [@safetensors]</li>
      <li><b>The architecture code.</b> The recipe that says which numbers get multiplied by which.</li>
      <li><b>A machine with enough memory.</b> The numbers get loaded from disk into memory, next to a chip that does the math.</li>
    </ol>
    <p>So where does a chatbot live? The same file is copied onto many servers in many data centres. When you hit send, whichever copy is free answers you. It doesn't live in one place, and it isn't "awake" between messages. The file just sits there until someone runs it.</p>
    <p><b>The size math is easy:</b> number of parameters × bytes per parameter. A 7-billion-parameter model at 2 bytes each is 14 GB. Storing each number in 4 bits instead (called <b>quantization</b>) cuts it to 3.5 GB, with a small loss in quality.</p>` },
  { id: "recipe", h: "How to make an AI, start to finish", w: "project", body: `
    <p>Forget chatbots for a minute. Most AI in the world is smaller, does one job, and is made like this:</p>
    <ol class="steps">
      <li><b>Frame the problem.</b> What goes in? What should come out? "Email text in, spam or not out."</li>
      <li><b>Get data.</b> Examples of inputs, usually with the right answers attached (<b>labels</b>).</li>
      <li><b>Turn it into numbers.</b> Models only do arithmetic.</li>
      <li><b>Pick a model type.</b> Tables, images, text and games each suit different designs.</li>
      <li><b>Train.</b> Guess, measure the error, adjust, repeat.</li>
      <li><b>Test on data it has never seen,</b> then put it to work and keep checking it.</li>
    </ol>
    <p>In real projects, steps 2 and 3 often take the most time. The training line itself can be a single line of code. Pick a project and see how each step changes.</p>` },
  { id: "data", h: "How do you feed it data?", w: "feed", body: `
    <p>"Feeding data" sounds mysterious. Here's what literally happens:</p>
    <ol class="steps">
      <li>Your data sits in files: a spreadsheet, a folder of images, audio clips.</li>
      <li>A short program opens them and converts each example into a list or grid of numbers, called a <b>tensor</b>.</li>
      <li>The numbers are scaled to a similar range, so a column like "income" doesn't drown out "age."</li>
      <li>Examples are shuffled and grouped into <b>batches</b>, maybe 32 or 64 at a time.</li>
      <li>Each batch goes through the model. The error is measured. The weights shift a little. Next batch.</li>
    </ol>
    <p>One full pass through all the data is an <b>epoch</b>. Small models may take dozens or hundreds of epochs.</p>
    <h3>How each kind of data becomes numbers</h3>
    <table class="plans stack"><thead><tr><th>Data</th><th>Becomes</th><th>Example</th></tr></thead><tbody>
      <tr><td><b>Color photo</b></td><td>Height × width × 3 (red, green, blue)</td><td>224 × 224 × 3 = 150,528 numbers</td></tr>
      <tr><td><b>Sound</b></td><td>Samples per second</td><td>1 second at 16,000 samples = 16,000 numbers</td></tr>
      <tr><td><b>Text</b></td><td>One ID per token</td><td>"free prize" might become [4821, 9907]</td></tr>
      <tr><td><b>Category</b></td><td>One slot per option</td><td>Red, green or blue: green = [0, 1, 0]</td></tr>
      <tr><td><b>Table row</b></td><td>One number per column</td><td>[3 bedrooms, 120 m², built 1998]</td></tr>
    </tbody></table>` },
  { id: "clean", h: "Garbage in, garbage out", w: "filter", body: `
    <p>A model learns whatever is in its data, including the mistakes. So before training, people clean it.</p>
    <p>Meta described how it did this for Llama 3: removing duplicate pages, dropping sites with lots of personal information or adult content, and using small AI classifiers to judge page quality. [@llama3]</p>
    <p>Try being the filter. Notice that every rule has a cost: strict filters also throw away good pages. If they throw away one group's writing more than another's, the model gets worse for that group. That's one way <b>bias</b> gets in.</p>` },
  { id: "split", h: "Learning vs. memorizing", w: "overfit", body: `
    <p>Imagine a student who memorizes last year's answer key. Perfect on the practice test, lost on the real one. Models do this too. It's called <b>overfitting</b>.</p>
    <p>The defense is simple: split your data.</p>
    <ul>
      <li><b>Training set</b> (often around 80%): the model learns from this.</li>
      <li><b>Validation set:</b> you check this while making choices, like how big the model should be.</li>
      <li><b>Test set:</b> locked away until the very end. It gives the honest score.</li>
    </ul>
    <p>In the demo, raise the flexibility and watch the training error fall while the test error starts climbing. The best model is in the middle.</p>` },
  { id: "code", h: "Is it code? In what language?", w: "codelab", wopt: { set: ["spam", "scratch", "digits"] }, body: `
    <p>Yes and no. People write the <b>code</b> that does the training. Nobody writes the <b>weights</b>. That's the big difference from normal software: the rules are found, not typed.</p>
    <table class="plans stack"><thead><tr><th>Language</th><th>What it does in AI</th></tr></thead><tbody>
      <tr><td><b>Python</b></td><td>Where almost everyone starts. Loading data, describing the model, running training.</td></tr>
      <tr><td><b>C++ and CUDA</b></td><td>The fast layer underneath. When Python says "multiply these grids," compiled code on the GPU does the work.</td></tr>
      <tr><td><b>SQL</b></td><td>Pulling training data out of databases.</td></tr>
      <tr><td><b>JavaScript, Swift, Kotlin</b></td><td>Putting finished models into websites and phone apps.</td></tr>
      <tr><td><b>R and Julia</b></td><td>Used in statistics and science.</td></tr>
    </tbody></table>
    <p>You rarely start from zero. <b>Libraries</b> are free toolkits other people wrote: <b>scikit-learn</b> for classic machine learning, [@sklearn] and <b>PyTorch</b>, <b>TensorFlow</b> and <b>JAX</b> for neural networks. [@dlFrameworks] PyTorch's free beginner tutorial is a good next stop. [@ptQuick]</p>
    <p>The programs here are complete. We ran each one, and the output shown is what it really printed. Copy one and try it.</p>` },
  { id: "digitnet", h: "Meet a model that lives in this page", w: "digit", wopt: { inside: true }, body: `
    <p>We trained a close cousin of the "Read handwriting" program, then copied its numbers into this website. No server is involved. Your browser does the math.</p>
    <p>It has 64 inputs (one per pixel), 32 hidden neurons and 10 outputs. Count the weights:</p>
    <p class="formula">64×32 + 32 + 32×10 + 10 = 2,410</p>
    <p>On 360 test digits it had never seen, it got <b>97.2%</b> right. It trained on a public dataset of handwritten digits, [@uciDigits] plus computer-made pen strokes that we added so it copes better with drawings on a screen. Adding made-up variations like this is called <b>data augmentation</b>.</p>
    <p><b>Now break it.</b> Draw a letter, or a digit off to one side with a strange style. It never says "I don't know," because it was never taught to. It can also be confidently wrong. Much bigger models can have the same weakness.</p>` },
  { id: "nonllm", h: "AI that isn't a chatbot", body: `
    <p>LLMs get the headlines, but they're one branch of a big family. Each kind eats different data and learns in its own way.</p>
    <table class="plans stack"><thead><tr><th>Type</th><th>What you feed it</th><th>How it learns</th><th>Used for</th></tr></thead><tbody>
      <tr><td><b>Decision trees and forests</b></td><td>Tables, like spreadsheets</td><td>Finds the best yes/no questions to split the rows</td><td>Loan risk, prices, fraud</td></tr>
      <tr><td><b>Convolutional networks</b></td><td>Images</td><td>Slides small pattern detectors over the picture: edges, then shapes, then objects [@lecun]</td><td>Medical scans, factory checks, cameras</td></tr>
      <tr><td><b>Recommenders</b></td><td>Who clicked, watched or bought what</td><td>Finds people and items with similar patterns</td><td>Video, music and shopping feeds</td></tr>
      <tr><td><b>Reinforcement learning</b></td><td>No dataset. A world to act in, and a score</td><td>Tries things and repeats what earns reward</td><td>Games, robots, control systems</td></tr>
      <tr><td><b>Diffusion models</b></td><td>Images with captions</td><td>Practices removing noise that was added on purpose [@ddpm]</td><td>Image and video generators</td></tr>
      <tr><td><b>Clustering</b></td><td>Data with no labels at all</td><td>Groups things that sit close together</td><td>Customer groups, sorting photos</td></tr>
      <tr><td><b>Science models</b></td><td>Protein sequences, weather records</td><td>Learns the link between inputs and measured results [@alphafold]</td><td>Drug research, forecasting</td></tr>
    </tbody></table>
    <h3>Three ways to learn</h3>
    <ul>
      <li><b>Supervised:</b> examples come with answers. Most business AI.</li>
      <li><b>Self-supervised or unsupervised:</b> no human labels. An LLM hides the next word from itself and guesses it.</li>
      <li><b>Reinforcement:</b> no answers, only rewards.</li>
    </ul>` },
  { id: "reward", h: "Learning from rewards", w: "rl", body: `
    <p>How would you teach a robot with <b>no examples at all</b>? You let it try, and you keep score.</p>
    <p>This robot starts knowing nothing. Reaching the star earns +10, falling in the pit costs 10, and every step costs a little. At first it wanders. Then it starts to remember which moves led somewhere good, and that knowledge spreads backward from the star, square by square.</p>
    <p>This family of methods, with deep networks and search added, was behind AlphaGo's win over a Go champion. [@alphago] A version of the same idea helps tune chatbots.</p>
    <p><b>Watch out:</b> the robot does what you <i>reward</i>, not what you <i>meant</i>. If you score a cleaning robot on "dirt collected," it might dump dirt out to collect it again.</p>` },
  { id: "judge", h: "Is it any good?", w: "threshold", body: `
    <p>"It's 98% accurate" can be a trick. If only 2 in 100 payments are fraud, a model that always says "not fraud" is 98% accurate and completely useless.</p>
    <p>Better questions:</p>
    <ul>
      <li><b>Precision:</b> when it raises the alarm, how often is it right?</li>
      <li><b>Recall:</b> of all the real cases, how many did it catch?</li>
    </ul>
    <p>You usually can't max out both. Move the slider and watch them trade off. Which matters more depends on the job. A spam filter should almost never hide a real email. A safety check should almost never miss a real danger.</p>` },
  { id: "platforms", h: "What does it run on?", body: `
    <p>Training is billions of multiplications that don't depend on each other. A normal processor (CPU) has a few powerful cores. A <b>GPU</b> has thousands of small ones that work at the same time, which suits this job.</p>
    <table class="plans stack"><thead><tr><th>Where</th><th>Good for</th><th>What it takes</th></tr></thead><tbody>
      <tr><td><b>Your laptop</b></td><td>Spreadsheets, spam filters, small images</td><td>Free. Install Python and a library</td></tr>
      <tr><td><b>Free online notebooks</b></td><td>Learning, small neural networks</td><td>A browser. Google Colab offers some free GPU time, but it isn't guaranteed and the limits change [@colab]</td></tr>
      <tr><td><b>A gaming GPU</b></td><td>Image models, adjusting small LLMs</td><td>A PC with a good graphics card</td></tr>
      <tr><td><b>Rented cloud GPUs</b></td><td>Startups, research, bigger jobs</td><td>Pay by the hour, with nothing to buy</td></tr>
      <tr><td><b>A supercomputer cluster</b></td><td>Frontier LLMs</td><td>Llama 3's largest model used up to 16,000 H100 GPUs at once [@llama3]</td></tr>
    </tbody></table>
    <p>One H100 has 80 GB of very fast memory and can draw up to 700 watts. [@h100] Google also designs its own AI chips, called <b>TPUs</b>. [@jaxStack]</p>` },
  { id: "ship", h: "From a file to an app", body: `
    <p>You trained a model. How does anyone use it?</p>
    <ol class="steps">
      <li><b>Save it.</b> The weights go into a file.</li>
      <li><b>Pick where it runs.</b> On the user's device (private, works offline, must be small) or on a server (any size, but it needs internet and costs money for every use).</li>
      <li><b>Wrap it in an API.</b> A small program waits for requests, runs the model, and sends the answer back.</li>
      <li><b>Build the screen.</b> The app or website people see. It's ordinary software.</li>
      <li><b>Keep watching.</b> The world changes. Spammers invent new tricks. Old models get worse, so they get retrained.</li>
    </ol>
    <p>Everything on this site runs <b>on your device</b>, including the digit reader. A full chatbot has to run on <b>a server</b>, because that model is far too big for a web page.</p>
    <h3>Do you always train from scratch?</h3>
    <p>Almost never. You can take a model someone else trained and continue its training on your own smaller dataset. This is <b>fine-tuning</b>, and it takes much less data and computing power. [@hfTrain]</p>` },
  { id: "first", h: "Your first model this weekend", body: `
    <ol class="steps">
      <li><b>Open a notebook.</b> Search for Google Colab. It runs Python in your browser, with nothing to install.</li>
      <li><b>Paste in "Read handwriting"</b> from the code section above and press run.</li>
      <li><b>Change one thing.</b> Set the hidden layer to 2 neurons, then 100. What happens to the two accuracy numbers?</li>
      <li><b>Use your own data.</b> Track something in a spreadsheet: sleep, practice time, plant growth. Try to predict one column from the others.</li>
      <li><b>Show someone,</b> and tell them where it fails. That's the part professionals care about.</li>
    </ol>
    <h3>When it doesn't work</h3>
    <ul>
      <li><b>The loss won't go down:</b> make the learning rate smaller, and check that the labels match the examples.</li>
      <li><b>Great in training, bad in testing:</b> overfitting. Get more data or use a smaller model.</li>
      <li><b>Too good to be true:</b> the answer probably leaked into the inputs. Look for a column that gives it away.</li>
      <li><b>Bad at everything:</b> look at 20 examples yourself. If you can't tell the answer, the model may not be able to either.</li>
    </ul>
    <p>Use data you're allowed to use. Don't upload other people's private information.</p>` }
];
N.university = [
  { after: "backprop", id: "autograd", h: "Autodiff in 37 lines", w: "codelab", wopt: { set: ["autograd", "loop", "gpt", "lora"] }, body: `
    <p>Everything in a deep learning framework rests on one idea: record each operation as it happens, then replay the record backward. The first program implements this for scalars.</p>
    <p>The others build up from there: a standard PyTorch training loop, a working GPT-style character model, and a LoRA layer. All four are complete, and the output shown is what they printed when we ran them on a CPU. Expect small differences on other versions or hardware.</p>
    <h3>Suggested exercises</h3>
    <ul>
      <li>Add <code>tanh</code> to the autograd class and check its gradient against finite differences.</li>
      <li>Delete <code>opt.zero_grad()</code> from the training loop. Explain the result.</li>
      <li>Remove the causal mask from Tiny GPT. Training loss drops, and generation falls apart. Why?</li>
    </ul>` },
  { id: "optim", h: "Optimizers", w: "optims", body: `
    <p>Loss surfaces are often badly conditioned: steep in some directions and nearly flat in others. Plain gradient descent must keep its step small enough for the steepest direction, so it crawls along the flat ones.</p>
    <ul>
      <li><b>Momentum</b> averages past gradients. Oscillations cancel and consistent directions build up.</li>
      <li><b>Adam</b> also tracks the average squared gradient and rescales each parameter's step by it. [@adam] Variants such as AdamW, which decouples weight decay, are a common default for transformers.</li>
    </ul>
    <p class="formula" data-fx="adam">θ ← θ − η · m̂ / (√v̂ + ε)</p>
    <p>The price is memory. Adam stores two extra numbers per parameter, which matters a great deal at scale.</p>
    <p><b>Schedules matter as much as the optimizer.</b> A typical large run warms the learning rate up over the first steps, then decays it. Gradient clipping caps rare huge updates. Careful initialization, normalization layers and residual connections keep signal sizes stable through depth.</p>` },
  { id: "gen", h: "Generalization", w: "overfit", wopt: { uni: true }, body: `
    <p>Training error is not the goal. The gap between training and test error is governed by data size, model capacity, noise, and the biases of the optimizer and architecture.</p>
    <p>The classical account is the <b>bias-variance tradeoff</b>: simple models underfit, flexible ones chase noise. Regularization constrains the fit: weight decay (ridge), dropout, augmentation, early stopping.</p>
    <p>Large networks complicate the story. In <b>double descent</b>, test error rises as capacity approaches the point of fitting the training set exactly, then falls again as the model keeps growing. The same shape can appear over training time, and in some regimes adding samples can hurt. [@doubleDescent]</p>
    <p>In the demo, set degree 9 with no penalty, then raise λ. The model keeps its capacity, but the penalty stops it from using that capacity on noise.</p>` },
  { part: "Engineering a model", id: "playground", h: "Watch optimization happen", w: "trainer", wopt: { uni: true }, body: `
    <p>A two-hidden-layer tanh MLP with a sigmoid output, trained in your browser on binary cross-entropy with Adam and mini-batches of 32. Gradients are computed by hand-written backprop.</p>
    <p>Things worth observing:</p>
    <ul>
      <li>Loss often falls in plateaus and drops, rather than smoothly, as hidden units find useful directions.</li>
      <li>Reset several times with a narrow network. Different initializations reach different solutions, and some get stuck.</li>
      <li>Permuting hidden units leaves the function unchanged, so every solution has many equivalent copies.</li>
      <li>High label noise plus a wide network gives a jagged boundary: memorization you can see.</li>
    </ul>` },
  { id: "stack", h: "The software stack", w: "stackw", body: `
    <p>Is AI "written in Python"? Python describes the computation. Almost none of the arithmetic happens there. Click down through the layers to follow one matrix multiply from your script to the silicon.</p>
    <p>This split explains some everyday facts. Python loops over tensor elements are slow because each step crosses the whole stack. Vectorized code is fast because one call hands over a large block of work. And GPU calls are <b>asynchronous</b>: Python queues work and moves on, so naive timing code measures nothing useful unless you synchronize first.</p>
    <p>Framework choice matters less than people expect. PyTorch, TensorFlow and JAX all sit on GPU-accelerated libraries. [@dlFrameworks] JAX traces functions and compiles them with XLA for CPUs, GPUs and TPUs. [@jaxStack]</p>` },
  { id: "pipeline", h: "Data pipelines and tensors", w: "shapes", body: `
    <p>Frameworks separate two concerns. A <b>Dataset</b> knows how to fetch one example. A <b>DataLoader</b> shuffles, batches and parallelizes. [@ptTrain] What reaches the model is a dense array with a fixed shape and type.</p>
    <h3>Decisions that quietly decide results</h3>
    <ul>
      <li><b>Normalization.</b> Compute mean and variance on the training split only, then reuse them everywhere.</li>
      <li><b>Leakage.</b> Split by the unit you'll generalize over. For medical images, split by patient, not by image. For forecasts, split by time.</li>
      <li><b>Imbalance.</b> Reweight the loss, resample, or move the decision threshold. Don't just report accuracy.</li>
      <li><b>Augmentation.</b> Encode known invariances. Flipping a cat is fine. Flipping a "b" makes a "d."</li>
      <li><b>Padding.</b> Sequences differ in length, so pad within a batch and mask the padding out of attention and loss.</li>
      <li><b>Throughput.</b> If the GPU waits on JPEG decoding, the bottleneck is your CPU or disk. Add loader workers or preprocess ahead of time.</li>
    </ul>` },
  { id: "eval", h: "Evaluation that means something", w: "threshold", wopt: { uni: true }, body: `
    <p>A classifier outputs a score. A <b>threshold</b> turns it into a decision, and that choice belongs to the application, not the model.</p>
    <p class="formula" data-fx="prf">P = TP / (TP + FP),&nbsp;&nbsp; R = TP / (TP + FN),&nbsp;&nbsp; F₁ = 2PR / (P + R)</p>
    <p>Precision depends on prevalence. Switch the demo to the rare case: the score distributions stay the same, but precision collapses, because false alarms from the huge negative class swamp the true positives.</p>
    <h3>Practices worth copying</h3>
    <ul>
      <li>Compare against a trivial baseline and a simple model before a deep one.</li>
      <li>Report variation over several seeds, not the best run.</li>
      <li>Break results down by subgroup. Averages hide failures.</li>
      <li>Check <b>calibration</b>: of cases scored 0.8, about 80% should be positive.</li>
      <li>For LLMs, look for benchmark contamination: test questions may be in the training corpus.</li>
    </ul>` },
  { part: "Beyond language models", id: "arch", h: "Architectures encode assumptions", body: `
    <p>An architecture is a bet about structure in the data. The right bet means fewer examples are needed.</p>
    <table class="plans stack"><thead><tr><th>Model</th><th>Built-in assumption</th><th>Training signal</th><th>Input shape</th></tr></thead><tbody>
      <tr><td><b>Gradient-boosted trees</b></td><td>Axis-aligned splits, irregular tables</td><td>Each tree fits the previous errors</td><td>rows × columns</td></tr>
      <tr><td><b>CNN</b></td><td>Locality and translation equivariance [@lecun]</td><td>Class labels, boxes, masks</td><td>N × C × H × W</td></tr>
      <tr><td><b>RNN / LSTM</b></td><td>Order, with a compressed state [@lstm]</td><td>Next step or sequence label</td><td>N × T × D</td></tr>
      <tr><td><b>Transformer</b></td><td>Any element may matter to any other [@vaswani]</td><td>Next token, masked token</td><td>N × T × D</td></tr>
      <tr><td><b>Graph network</b></td><td>Relations; node order is irrelevant</td><td>Node, edge or graph labels</td><td>nodes + edge list</td></tr>
      <tr><td><b>Diffusion</b></td><td>Generation as gradual denoising [@ddpm]</td><td>Predict the noise that was added</td><td>Same as the output</td></tr>
      <tr><td><b>Two-tower recommender</b></td><td>Match is a dot product of embeddings</td><td>Clicks, against sampled non-clicks</td><td>user IDs, item IDs</td></tr>
    </tbody></table>
    <h3>Diffusion in one line</h3>
    <p class="formula" data-fx="ddpm">L = E‖ ε − ε<sub>θ</sub>(√ᾱ<sub>t</sub> x₀ + √(1−ᾱ<sub>t</sub>) ε, t) ‖²</p>
    <p>Take a clean image, mix in a known amount of noise, and train the network to say what the noise was. To generate, start from pure noise and remove the prediction step by step. The training loop is the same one you've already seen. Only the inputs, targets and loss changed.</p>
    <p>For ordinary tables, start with boosted trees. They're quick to train, need little preprocessing, and are hard to beat.</p>` },
  { id: "rl", h: "Reinforcement learning", w: "rl", wopt: { uni: true }, body: `
    <p>With no labels, the learner generates its own data by acting. The setting is a Markov decision process: states, actions, transitions, rewards and a discount γ. Tabular Q-learning estimates the value of each action directly:</p>
    <p class="formula" data-fx="qlearn">Q(s,a) ← Q(s,a) + α [ r + γ max<sub>a′</sub> Q(s′,a′) − Q(s,a) ]</p>
    <p>The bracket is the <b>temporal-difference error</b>: what you just saw, minus what you expected. When the state space is too large for a table, a neural network stands in for Q or for the policy.</p>
    <ul>
      <li><b>Set ε to 0.</b> With no exploration the agent can settle on whatever it finds first.</li>
      <li><b>Lower γ.</b> Distant reward fades and early squares lose their signal.</li>
      <li><b>Raise α.</b> Learning speeds up here because this world is deterministic. In a noisy one it would thrash.</li>
    </ul>
    <p>RLHF applies policy optimization to a language model, with a learned reward model standing in for the environment. [@ouyang]</p>` },
  { after: "scaling", id: "corpus", h: "Case study: pretraining a 405B model", w: "filter", wopt: { uni: true }, body: `
    <p>Few organizations publish the details of a frontier run. Meta's Llama 3 paper is an exception. [@llama3]</p>
    <table class="plans stack"><thead><tr><th>Item</th><th>Llama 3 405B</th></tr></thead><tbody>
      <tr><td><b>Parameters</b></td><td>405 billion, dense transformer</td></tr>
      <tr><td><b>Training text</b></td><td>About 15.6 trillion tokens</td></tr>
      <tr><td><b>Compute</b></td><td>3.8 × 10²⁵ FLOPs</td></tr>
      <tr><td><b>Hardware</b></td><td>Up to 16,000 H100 GPUs</td></tr>
      <tr><td><b>Final data mix</b></td><td>About 50% general, 25% math and reasoning, 17% code, 8% multilingual</td></tr>
    </tbody></table>
    <p><b>Check it with C ≈ 6ND:</b> 6 × 15.6 × 10¹² × 405 × 10⁹ ≈ 3.8 × 10²⁵. The rule of thumb lands on the reported number.</p>
    <p><b>How long is that?</b> Suppose each GPU sustains 400 trillion useful operations per second (our assumption). Then 16,000 of them do 6.4 × 10¹⁸ per second, and the run takes about 5.9 million seconds, or 69 days.</p>
    <h3>The cleaning funnel</h3>
    <p>Text is extracted from HTML, then de-duplicated three ways: by URL, by near-duplicate document (MinHash), and by repeated line. Heuristics remove repetitive or odd text. Classifiers then score quality, with separate pipelines for code and math.</p>` },
  { id: "memory", h: "The memory budget", w: "vram", body: `
    <p>Ask what limits a training job and the answer is often memory. With Adam and mixed precision, a common accounting per parameter is:</p>
    <ul>
      <li>2 bytes for the half-precision weight, and 2 for its gradient</li>
      <li>4 bytes for a full-precision master copy</li>
      <li>8 bytes for Adam's two running averages</li>
    </ul>
    <p>That's <b>16 bytes per parameter</b> before storing a single activation. A 7B model needs 112 GB to train, though its 16-bit weights fill only 14 GB. One H100 has 80 GB. [@h100]</p>
    <p>Ways to fit:</p>
    <ul>
      <li><b>Mixed precision</b> stores activations and gradients in 16 bits, with a master copy and loss scaling to protect small values. [@mixedPrec]</li>
      <li><b>Activation checkpointing</b> discards activations and recomputes them, trading time for space.</li>
      <li><b>Sharding</b> (ZeRO) splits optimizer state, gradients and weights across GPUs instead of copying them. [@zero]</li>
      <li><b>Gradient accumulation</b> simulates a large batch with several small ones.</li>
      <li><b>Training fewer parameters,</b> as in LoRA.</li>
    </ul>` },
  { id: "distributed", h: "Training on thousands of GPUs", w: "ckpt", body: `
    <p>One GPU can't hold or finish a frontier model, so the work is split along several axes at once:</p>
    <ul>
      <li><b>Data parallel:</b> every GPU has the model and sees different examples. Gradients are averaged with an all-reduce.</li>
      <li><b>Tensor parallel:</b> each matrix is cut across GPUs. It needs very fast links, so it stays within a server.</li>
      <li><b>Pipeline parallel:</b> different layers sit on different GPUs, and micro-batches flow through like an assembly line.</li>
    </ul>
    <p>At this scale, <b>something is always breaking</b>. Over a 54-day window, Llama 3's training was interrupted 466 times. Of those, 419 were unexpected, and about 78% of the unexpected ones were confirmed or suspected hardware faults. [@llama3] That's one surprise about every three hours.</p>
    <p>The defense is the <b>checkpoint</b>: save weights and optimizer state often, and resume from the last one. Save too rarely and you lose work. Save too often and you spend your time writing files.</p>` },
  { after: "post", id: "lorasec", h: "Fine-tuning and LoRA", body: `
    <p>Fine-tuning is the training loop again, starting from pretrained weights instead of random ones, with less data and a smaller learning rate. [@hfTrain] For large models, updating every weight is often wasteful.</p>
    <p class="formula" data-fx="lora">W′ = W + (α/r) · B A</p>
    <p><b>LoRA</b> freezes W and learns a low-rank correction. For GPT-3, its authors report about 10,000 times fewer trainable parameters and about 3 times less GPU memory than full fine-tuning, with similar or better quality. [@lora] The correction can be merged into W, so it adds no delay at inference. It's also a small file, so one base model can serve many custom versions.</p>
    <h3>Which tool for which problem?</h3>
    <table class="plans stack"><thead><tr><th>You need</th><th>Try first</th><th>Why</th></tr></thead><tbody>
      <tr><td><b>Different format or tone</b></td><td>Prompting, then LoRA</td><td>Behavior is cheap to change</td></tr>
      <tr><td><b>Private or changing facts</b></td><td>Retrieval (RAG)</td><td>You can update documents without retraining, and cite them</td></tr>
      <tr><td><b>A narrow task at high volume</b></td><td>A small fine-tuned or classic model</td><td>Cheaper and faster per call</td></tr>
      <tr><td><b>A new language or domain</b></td><td>Continued pretraining</td><td>Needs broad exposure, not a few examples</td></tr>
    </tbody></table>` },
  { after: "systems", id: "serve", h: "Shipping and keeping it working", body: `
    <p>A trained model is a small part of a working product. Around it sit:</p>
    <ol class="steps">
      <li><b>Artifact.</b> Weights in a safe format, plus the config and tokenizer. Python's older pickle format can run arbitrary code when loaded, so don't open pickled models from strangers. Safetensors was designed as the safe alternative. [@safetensors]</li>
      <li><b>Registry.</b> Every version linked to its code, data snapshot, settings and scores, so any result can be reproduced.</li>
      <li><b>Runtime.</b> A server that batches requests, or an exported, quantized model on the device.</li>
      <li><b>Rollout.</b> Shadow mode first (predict but don't act), then a small share of traffic, with a one-click way back.</li>
      <li><b>Monitoring.</b> Latency, cost, input drift, and quality on freshly labelled samples.</li>
      <li><b>Retraining.</b> On a schedule or when quality drops. Beware feedback loops: a recommender trained on its own clicks narrows over time.</li>
    </ol>
    <p>Two kinds of change break models. In <b>data drift</b>, the inputs change (a new camera). In <b>concept drift</b>, the right answer changes (fraudsters adapt). The first can show up in input statistics. The second needs fresh labels.</p>` },
  { after: "build", id: "ladder", h: "A project ladder", body: `
    <p>Reading isn't enough. Each rung adds one new difficulty.</p>
    <ol class="steps">
      <li><b>Linear regression with NumPy.</b> Derive the gradient by hand and verify it numerically.</li>
      <li><b>An MLP on digits in PyTorch.</b> Then make it fail on purpose: learning rate too high, labels shuffled, no normalization. Learn what each failure looks like.</li>
      <li><b>A tabular problem you care about.</b> Compare logistic regression, boosted trees and an MLP. Defend your split.</li>
      <li><b>A small CNN,</b> then fine-tune a pretrained one on the same images. Measure how much data the pretrained one saves.</li>
      <li><b>A character-level GPT.</b> Start from Tiny GPT above. Give it a public-domain book, stack more blocks, and plot validation loss.</li>
      <li><b>LoRA on a small open-weights model.</b> Write the evaluation <i>before</i> you train.</li>
      <li><b>Reproduce one figure from a paper.</b> The hardest and most useful rung.</li>
    </ol>
    <h3>A debugging order that saves days</h3>
    <ul>
      <li>Overfit a single batch first. If the loss won't reach near zero, there's a bug.</li>
      <li>Check the starting loss. For k balanced classes it should be close to ln k: 2.30 for ten digits.</li>
      <li>Look at the exact tensors that enter the model, after all preprocessing.</li>
      <li>Change one thing at a time, and write it down.</li>
    </ul>` }
];
for (const lv in N) {
  const secs = L[lv].sections; let prev = null;
  for (const s of N[lv]) {
    const anchor = s.after || prev; let i = secs.findIndex(x => x.id === anchor);
    if (i < 0) i = secs.length - 1;
    secs.splice(i + 1, 0, s); prev = s.id;
  }
}
/* Chapter headings */
const part = (lv, map) => { for (const id in map) { const s = L[lv].sections.find(x => x.id === id); if (s) s.part = map[id]; } };
part("high", { neuron: "How networks learn", where: "Build one yourself", attention: "Language models and agents", infra: "AI in the real world" });
part("university", { erm: "Foundations", playground: "Engineering a model", arch: "Beyond language models", lm: "Language models at scale", systems: "Production and supply", open: "Research and practice" });
/* university: put the engineering and non-LLM parts before the LLM part */
{ const s = L.university.sections, a = s.findIndex(x => x.id === "lm"), b = s.findIndex(x => x.id === "playground");
  if (a >= 0 && b > a) throw new Error("order"); }

L.high.blurb = "Train a real neural network in your browser, build a model from scratch, read real code, and see how LLMs, agents and data centres work.";
L.high.sub = "Open the box, then build your own. How networks learn, where a model lives, how data gets in, what language it's written in, and what it costs to run.";
L.university.blurb = "Autodiff, optimizers, data pipelines, evaluation, RL, transformers, distributed training, LoRA, and production, with code you can run.";
L.university.sub = "The mathematics and the engineering: from a 37-line autodiff engine to pretraining on 16,000 GPUs, with working code and live experiments.";

/* ---------- quizzes ---------- */
const Q = (lv, ...q) => L[lv].quiz.push(...q);
Q("primary",
  { q: "What does a computer see when it looks at a picture?", a: ["Tiny people", "A grid of numbers", "Nothing at all"], c: 1, why: "Every little square of a picture is a number that says how bright it is." },
  { q: "Why do we test an AI with new pictures?", a: ["To see if it really learned", "Because old pictures get tired", "To make it bigger"], c: 0, why: "If it only remembers the old pictures, it hasn't really learned the job." });
Q("middle",
  { q: "What's inside a model's file?", a: ["Videos of people working", "The numbers it learned, called weights", "A copy of the internet"], c: 1, why: "A model file holds weights. A program loads them and does the math." },
  { q: "What does \"feeding data\" to an AI mean?", a: ["Plugging in a charger", "Typing in every rule by hand", "Turning examples into numbers and passing them to the model"], c: 2, why: "A program reads the files, converts them to numbers, and sends them through in batches." });
Q("high",
  { q: "A model has 7 billion parameters stored at 2 bytes each. How big is the file?", a: ["3.5 GB", "14 GB", "700 GB"], c: 1, why: "7 billion × 2 bytes = 14 billion bytes, which is 14 GB." },
  { q: "Training accuracy is 100% but test accuracy is 71%. What happened?", a: ["Overfitting", "The test set is broken", "The model is too small"], c: 0, why: "It memorized the training examples instead of learning a pattern that carries over." },
  { q: "Which part of an AI model do people NOT write by hand?", a: ["The Python training code", "The data loader", "The weights"], c: 2, why: "Training finds the weights. People write the code that does the finding." },
  { q: "How does reinforcement learning get its training data?", a: ["By acting and collecting rewards", "From labelled photos", "From a dictionary"], c: 0, why: "There's no answer key. The agent tries things and learns from the score." },
  { q: "Only 2% of payments are fraud. A model says \"not fraud\" every time. What's its accuracy?", a: ["2%", "50%", "98%"], c: 2, why: "It's right on the 98% that are fine and catches no fraud at all. That's why recall matters." });
Q("university",
  { q: "Roughly how much memory do weights, gradients and Adam state need for a 7B model in mixed precision?", a: ["14 GB", "112 GB", "1.4 TB"], c: 1, why: "About 16 bytes per parameter: 7 × 10⁹ × 16 = 112 GB, before activations." },
  { q: "You normalize using the mean of the whole dataset, then split. What's the problem?", a: ["Nothing", "Test information leaked into training", "The gradients vanish"], c: 1, why: "Statistics must come from the training split only, or the test score is slightly optimistic." },
  { q: "Why does LoRA initialize B to zero?", a: ["To save disk space", "So the layer starts out identical to the pretrained one", "Because gradients can't flow otherwise"], c: 1, why: "BA = 0 at step 0, so training begins from the original model's behavior. A still gets useful updates once B moves." },
  { q: "Prevalence falls from 50% to 2% with the same score distributions and threshold. What changes?", a: ["Recall", "Precision", "Both stay the same"], c: 1, why: "Recall depends only on the positives. Precision falls because false positives now come from a much larger group." },
  { q: "A 10-class classifier starts with loss 9.4. What should you suspect?", a: ["A bug in initialization, scaling or labels", "Normal behavior", "Too little data"], c: 0, why: "A model that knows nothing should start near ln 10 ≈ 2.30. A much higher value means it's confidently wrong." });

/* ---------- glossary ---------- */
window.GLOSSARY.push(
  ["Adam", "A popular optimizer that adapts the step size for each parameter using running averages of the gradient and its square."],
  ["Batch", "A small group of examples processed together before the weights are updated."],
  ["Checkpoint", "A saved copy of a model during training, so work isn't lost if something crashes."],
  ["Convolutional network (CNN)", "A neural network that slides small pattern detectors across an image."],
  ["CPU", "A computer's general-purpose processor. Good at varied tasks, slower than a GPU at AI math."],
  ["CUDA", "NVIDIA's platform for running general computations on its GPUs."],
  ["Data leakage", "When information about the answers sneaks into the training inputs, making a model look better than it is."],
  ["DataLoader", "Code that shuffles data and serves it to a model in batches."],
  ["Diffusion model", "A generator that learns to remove noise step by step until an image appears."],
  ["Drift", "When the real world changes after training, so a model's accuracy fades."],
  ["Epoch", "One full pass through all the training data."],
  ["JAX", "A Python library from Google for fast array math, automatic gradients and compiled code on GPUs and TPUs."],
  ["Label", "The correct answer attached to a training example."],
  ["LoRA", "A cheap way to fine-tune a large model by training small add-on matrices and leaving the original weights frozen."],
  ["Notebook", "A document that mixes runnable code, results and notes. Popular for learning and experiments."],
  ["Optimizer", "The rule that turns gradients into weight updates."],
  ["Overfitting", "Memorizing the training examples instead of learning a pattern that works on new ones."],
  ["Precision and recall", "Precision: how many alarms were right. Recall: how many real cases were caught."],
  ["Python", "The most widely used programming language for AI."],
  ["PyTorch", "A popular open-source Python library for building and training neural networks."],
  ["Reinforcement learning", "Learning by trying actions and getting rewards, with no answer key."],
  ["safetensors", "A file format for storing model weights safely and loading them quickly."],
  ["scikit-learn", "A free Python library of classic machine-learning tools."],
  ["Supervised learning", "Learning from examples that come with the right answers."],
  ["Tensor", "A grid of numbers with any number of dimensions. The form all data takes inside a neural network."],
  ["TPU", "Google's custom chip for AI math."],
  ["Training, validation and test sets", "Data for learning, data for making choices, and data kept hidden for the final score."]);
window.GLOSSARY.sort((a, b) => a[0].toLowerCase().localeCompare(b[0].toLowerCase()));

/* ---------- formulas ---------- */
Object.assign(window.FORMULAS, {
  adam: { plain: "Move each weight in the direction it has been leaning lately, but shrink the step for weights whose gradients have been large.",
    say: "theta becomes theta minus eta times m hat, divided by the square root of v hat plus epsilon.",
    sym: [["θ", "The model's parameters."], ["η (eta)", "The learning rate: the overall step size."], ["m̂", "A running average of recent gradients, corrected for starting at zero. It gives the direction."], ["v̂", "A running average of recent squared gradients, also corrected. It measures typical size."], ["√v̂", "Dividing by this gives every parameter a step of similar size, whether its gradients are tiny or huge."], ["ε (epsilon)", "A tiny number, such as 0.00000001, that prevents dividing by zero."]],
    ex: "On the very first step, m̂ equals the gradient g and v̂ equals g². So the update is η × g / |g|, which is just η in the gradient's direction. A gradient of 0.001 and one of 1,000 both move their weight by about η." },
  prf: { plain: "Precision asks how many alarms were right. Recall asks how many real cases were caught. F1 is a single score that is only high when both are.",
    say: "Precision is true positives over all predicted positives. Recall is true positives over all actual positives. F one is two P R over P plus R.",
    sym: [["TP", "True positives: real cases the model caught."], ["FP", "False positives: false alarms."], ["FN", "False negatives: real cases it missed."], ["P", "Precision."], ["R", "Recall."], ["F₁", "The harmonic mean of the two, which sits closer to the smaller one."]],
    ex: "The model raises 50 alarms, 40 of them right, and misses 10 real cases. P = 40/50 = 0.80. R = 40/(40+10) = 0.80. F₁ = 2 × 0.8 × 0.8 / 1.6 = 0.80." },
  qlearn: { plain: "Nudge your estimate of a move toward what actually happened: the reward you got, plus the best you expect from where you landed.",
    say: "Q of s, a becomes Q of s, a plus alpha times: r, plus gamma times the best Q from the next state, minus the old Q of s, a.",
    sym: [["Q(s,a)", "How good it is to take action a in state s."], ["α (alpha)", "Learning rate: how far to move toward the new evidence."], ["r", "The reward just received."], ["γ (gamma)", "Discount: how much future reward counts, from 0 to 1."], ["max over a′ of Q(s′,a′)", "The value of the best next move from the new state s′."], ["[ … ]", "The surprise: new evidence minus old estimate."]],
    ex: "Old estimate 2, reward −0.1, best next value 5, γ = 0.9, α = 0.5. Target = −0.1 + 0.9 × 5 = 4.4. Surprise = 2.4. New estimate = 2 + 0.5 × 2.4 = 3.2." },
  lora: { plain: "Keep the big original matrix fixed, and add a small correction made by multiplying two thin matrices.",
    say: "W prime equals W plus alpha over r, times B times A.",
    sym: [["W", "The pretrained weight matrix. Frozen."], ["W′", "The effective weights after fine-tuning."], ["A, B", "Two thin trainable matrices. A squeezes the input down to r numbers, and B expands it back."], ["r", "The rank: how thin they are. 8 or 16 is common."], ["α (alpha)", "A scaling constant for the correction's strength."]],
    ex: "W is 4096 × 4096, or 16,777,216 numbers. With r = 8, A and B together have 8 × 4096 × 2 = 65,536. That's 0.39% as many to train." },
  ddpm: { plain: "Add a known amount of noise to a picture, ask the network what noise was added, and penalize the difference.",
    say: "The loss is the average squared difference between the true noise epsilon and the network's prediction, given the noisy image and the step t.",
    sym: [["x₀", "A clean training image."], ["ε (epsilon)", "Random noise the same shape as the image. We generated it, so we know it exactly."], ["t", "The noise step: small means slightly noisy, large means nearly pure noise."], ["ᾱ_t (alpha bar)", "How much of the original image survives at step t, from near 1 down to near 0."], ["ε_θ(…)", "The network's guess at the noise."], ["‖·‖²", "Squared distance: add up the squared difference for every pixel."], ["E", "Average over images, noise and steps."]],
    ex: "If ᾱ_t = 0.64, the noisy input is 0.8 × image + 0.6 × noise. For a pixel of 0.5 with noise 1.0, the network sees 0.4 + 0.6 = 1.0, and it should answer \"the noise was 1.0.\"" }
});
})();
