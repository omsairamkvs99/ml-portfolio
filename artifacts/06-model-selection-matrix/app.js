/* Artifact 06: Pretrained Model Selection Matrix
   All figures are cited in REFS. Latency and footprint for the open models
   come from my own CPU benchmark (BENCH). */

// ---- my CPU benchmark (median of 50 runs, batch of one) ----
const BENCH = {"cpu_threads": 2, "torch": "2.15.0+cu132", "MobileNetV3-Large": {"params": 5483032, "size_mb": 21.9, "latency_ms": 12.76}, "EfficientNet-B0": {"params": 5288548, "size_mb": 21.2, "latency_ms": 18.22}, "BERT-base": {"params": 109482240, "size_mb": 437.9, "latency_ms": 105.99}, "DistilBERT": {"params": 66362880, "size_mb": 265.5, "latency_ms": 54.51}, "XGBoost": {"train_s": 9.2, "auc": 0.9726, "latency_ms": 0.25, "rows_per_s": 156258, "size_mb": 9.7}, "LightGBM": {"train_s": 13.3, "auc": 0.9728, "latency_ms": 0.77, "rows_per_s": 30901, "size_mb": 13.8}};

const DOMAINS = {
  lang: { name: "NLP / Generative AI", color: "#C2541B" },
  vis: { name: "Computer Vision", color: "#2463B0" },
  tab: { name: "Tabular Data", color: "#13855C" }
};

const CRITERIA = [
  { key: "size", label: "Model Size" },
  { key: "acc", label: "Accuracy" },
  { key: "speed", label: "Speed" },
  { key: "xai", label: "Explainability" },
  { key: "ease", label: "Integration" },
  { key: "cost", label: "Cost / Energy" }
];

const fmtMs = (v) => (v < 1 ? v.toFixed(2) : v < 10 ? v.toFixed(1) : Math.round(v)) + " ms";

const MODELS = [
  {
    id: "gpt4o", name: "GPT-4o", maker: "OpenAI, 2024", d: "lang", type: "Generative LLM (hosted API)",
    size: "Not disclosed", acc: "MMLU 87.2% · MMLU-Pro 72.6% · GPQA 49.9%", speed: "85 tokens/s · 1.74 s to first token",
    xai: "Closed weights", note: "Strong general language ability with no training needed, but every call is billed and the model cannot be inspected.",
    s: { size: 1, acc: 4, speed: 1, xai: 1, ease: 5, cost: 1 },
    why: {
      size: "Parameter count not disclosed. Runs only on the provider's GPU servers.",
      acc: "MMLU 87.2%, GPQA 49.9% (OpenAI simple-evals, May 2024 release).",
      speed: "85 output tokens/s, 1.74 s to first token (Artificial Analysis).",
      xai: "Weights and training data are closed. Only outputs can be evaluated.",
      ease: "One API call, no training or hosting needed.",
      cost: "$5 input / $15 output per million tokens for this release (Artificial Analysis)."
    }
  },
  {
    id: "gemini", name: "Gemini 2.5 Flash", maker: "Google, 2025", d: "lang", type: "Generative LLM (hosted API)",
    size: "Not disclosed (sparse MoE)", acc: "GPQA Diamond 82.8% · Global MMLU Lite 88.4%", speed: "170 tokens/s · 0.57 s to first token",
    xai: "Closed weights", note: "Built for speed and price. 1M-token context and an adjustable thinking budget to trade quality for latency.",
    s: { size: 1, acc: 5, speed: 2, xai: 1, ease: 5, cost: 3 },
    why: {
      size: "Sparse mixture-of-experts, parameter count not disclosed. Server only.",
      acc: "GPQA Diamond 82.8%, Global MMLU Lite 88.4% (Google model card, with thinking).",
      speed: "170 output tokens/s, 0.57 s to first token, non-reasoning mode (Artificial Analysis).",
      xai: "Closed weights. Thinking summaries are not a faithful explanation.",
      ease: "One API call, no training or hosting needed.",
      cost: "$0.30 input / $2.50 output per million tokens (Google API pricing)."
    }
  },
  {
    id: "bert", name: "BERT-base", maker: "Google, 2019", d: "lang", type: "Language encoder (open)",
    size: "110M params", acc: "GLUE 79.5 · SQuAD 1.1 F1 88.5", speed: null,
    xai: "Open weights, attention probing", note: "Understands text well for classification and search but does not generate. Needs fine-tuning for each task.",
    s: { size: 3, acc: 4, speed: 3, xai: 3, ease: 3, cost: 3 },
    why: {
      size: "110M parameters (Sanh et al., 2019).",
      acc: "GLUE 79.5, SQuAD 1.1 F1 88.5 (Sanh et al., 2019, Table 1 and 2).",
      speed: "Measured on my CPU (see benchmark).",
      xai: "Open weights allow attention maps, probing, and integrated gradients.",
      ease: "Needs labeled data and fine-tuning for each task.",
      cost: "Runs on a single CPU or small GPU, no per-call fees."
    }
  },
  {
    id: "distil", name: "DistilBERT", maker: "Hugging Face, 2019", d: "lang", type: "Distilled encoder (open)",
    size: "66M params", acc: "GLUE 77.0 (97% of BERT) · SQuAD F1 85.8", speed: null,
    xai: "Open weights, attention probing", note: "Knowledge distillation keeps 97% of BERT's GLUE score with 40% fewer parameters. A classic size versus accuracy trade.",
    s: { size: 4, acc: 3, speed: 4, xai: 3, ease: 3, cost: 4 },
    why: {
      size: "66M parameters, 40% smaller than BERT-base (Sanh et al., 2019).",
      acc: "GLUE 77.0 versus 79.5 for BERT, about 97% retained.",
      speed: "Measured on my CPU (see benchmark).",
      xai: "Same open-weight tools as BERT.",
      ease: "Same fine-tuning workflow as BERT.",
      cost: "Fewer layers means less compute and energy per prediction."
    }
  },
  {
    id: "mobilenet", name: "MobileNetV3-Large", maker: "Google, 2019", d: "vis", type: "Image classifier (open)",
    size: "5.5M params · 0.22 GFLOPs", acc: "ImageNet top-1 75.3%", speed: null,
    xai: "Grad-CAM, saliency maps", note: "Designed by architecture search for phones. 51 ms on a Pixel 1 in the original paper.",
    s: { size: 5, acc: 3, speed: 5, xai: 3, ease: 4, cost: 5 },
    why: {
      size: "5.5M parameters, 0.22 GFLOPs (torchvision docs).",
      acc: "75.3% ImageNet top-1 (torchvision V2 weights); 75.2% in Howard et al., 2019.",
      speed: "Measured on my CPU. 51 ms on a Pixel 1 phone in the paper.",
      xai: "Open weights, Grad-CAM heatmaps work on any CNN.",
      ease: "Ships in torchvision, Keras, and TensorFlow Lite.",
      cost: "Runs on phones and edge devices with very little power."
    }
  },
  {
    id: "effnet", name: "EfficientNet-B0", maker: "Google, 2019", d: "vis", type: "Image classifier (open)",
    size: "5.3M params · 0.39 GFLOPs", acc: "ImageNet top-1 77.7%", speed: null,
    xai: "Grad-CAM, saliency maps", note: "Higher accuracy than MobileNetV3 with fewer parameters, but nearly twice the compute per image.",
    s: { size: 5, acc: 4, speed: 4, xai: 3, ease: 4, cost: 4 },
    why: {
      size: "5.3M parameters, 0.39 GFLOPs (Tan and Le, 2019; torchvision docs).",
      acc: "77.7% ImageNet top-1 (torchvision); 77.1% in the original paper.",
      speed: "Measured on my CPU (see benchmark).",
      xai: "Open weights, Grad-CAM heatmaps.",
      ease: "Ships in torchvision and Keras. Scales up to B7 when more accuracy is needed.",
      cost: "Low, but about 1.8 times the FLOPs of MobileNetV3."
    }
  },
  {
    id: "xgb", name: "XGBoost", maker: "Chen and Guestrin, 2016", d: "tab", type: "Gradient boosted trees",
    size: null, acc: "Higgs AUC 0.8453 (hist)", speed: null,
    xai: "Feature importance, exact SHAP", note: "The long-standing default for tables. Trees still beat deep learning on medium-sized tabular data (Grinsztajn et al., 2022).",
    s: { size: 5, acc: 4, speed: 5, xai: 5, ease: 4, cost: 5 },
    why: {
      size: "Model file size measured in my benchmark.",
      acc: "Higgs AUC 0.8453 with the hist method (LightGBM benchmark docs).",
      speed: "Measured on my CPU (see benchmark).",
      xai: "Tree structure plus exact SHAP values for every prediction.",
      ease: "Trains on your own table. Needs feature engineering, not pretraining.",
      cost: "Trains and predicts on a laptop CPU."
    }
  },
  {
    id: "lgbm", name: "LightGBM", maker: "Microsoft, 2017", d: "tab", type: "Gradient boosted trees",
    size: null, acc: "Higgs AUC 0.8457", speed: null,
    xai: "Feature importance, exact SHAP", note: "Leaf-wise growth and histogram binning. Same accuracy as XGBoost on Higgs while training faster with about 8 times less memory.",
    s: { size: 5, acc: 4, speed: 5, xai: 5, ease: 4, cost: 5 },
    why: {
      size: "Model file size measured in my benchmark.",
      acc: "Higgs AUC 0.8457 (LightGBM benchmark docs).",
      speed: "Measured on my CPU. 130 s versus 166 s to train on Higgs against XGBoost hist.",
      xai: "Tree structure plus exact SHAP values for every prediction.",
      ease: "Trains on your own table. Handles categorical features natively.",
      cost: "Peak training memory 0.90 GB versus 7.3 GB for XGBoost hist on Higgs."
    }
  }
];

// fill measured values into the open models
const BENCH_KEY = { bert: "BERT-base", distil: "DistilBERT", mobilenet: "MobileNetV3-Large", effnet: "EfficientNet-B0", xgb: "XGBoost", lgbm: "LightGBM" };
MODELS.forEach((m) => {
  const b = BENCH[BENCH_KEY[m.id]];
  if (!b) return;
  m.lat = b.latency_ms;
  m.mb = b.size_mb;
  m.speed = fmtMs(b.latency_ms) + " per input (my CPU)";
  if (m.d === "tab") m.size = b.size_mb + " MB model file (500 trees)";
  else m.size += " · " + b.size_mb + " MB";
  m.why.speed = fmtMs(b.latency_ms) + " median latency for one input on my CPU." + (m.id === "mobilenet" ? " 51 ms on a Pixel 1 in the paper." : "");
  if (m.d === "tab") m.why.size = b.size_mb + " MB saved model with 500 trees (my benchmark).";
});

const PRESETS = [
  { id: "balanced", label: "Balanced", w: { size: 1, acc: 1, speed: 1, xai: 1, ease: 1, cost: 1 } },
  { id: "edge", label: "Edge / mobile app", w: { size: 3, acc: 1, speed: 3, xai: 0, ease: 1, cost: 2 } },
  { id: "regulated", label: "Regulated decisions", w: { size: 0, acc: 2, speed: 1, xai: 3, ease: 1, cost: 1 } },
  { id: "capability", label: "Max capability", w: { size: 0, acc: 3, speed: 0, xai: 0, ease: 2, cost: 0 } },
  { id: "budget", label: "Tight budget", w: { size: 1, acc: 1, speed: 1, xai: 0, ease: 1, cost: 3 } }
];

const TRADES = [
  {
    d: "lang", title: "Language: capability versus control",
    a: "Gemini 2.5 Flash", b: "DistilBERT", big: "0.57 s vs 55 ms",
    bigl: "Gemini time to first token vs a full DistilBERT prediction on my CPU",
    text: "Hosted LLMs handle almost any language task with no training, but they cost money per call, take a second or more to answer, and cannot be inspected. An encoder like DistilBERT does one task after fine-tuning, yet it runs on a CPU in milliseconds and keeps the data in house. Between the two encoders, DistilBERT keeps 97% of BERT's GLUE score with 40% fewer parameters."
  },
  {
    d: "vis", title: "Vision: compute versus a few points",
    a: "EfficientNet-B0", b: "MobileNetV3-Large", big: "+2.4 pts",
    bigl: "ImageNet top-1 gain for EfficientNet-B0 (77.7% vs 75.3%)",
    text: "Both models have about 5 million parameters, so they look the same on disk. The difference is compute: EfficientNet-B0 needs 0.39 GFLOPs per image against 0.22 for MobileNetV3, which shows up as higher latency in my benchmark. On a phone that difference is battery life. On a server, the extra accuracy is usually worth it."
  },
  {
    d: "tab", title: "Tabular: speed and memory, not accuracy",
    a: "LightGBM", b: "XGBoost", big: "0.90 vs 7.3 GB",
    bigl: "Peak training memory on Higgs, LightGBM vs XGBoost hist",
    text: "On the Higgs benchmark both reach the same AUC (0.8457 vs 0.8453). The real gap is training cost: LightGBM finished in 130 s against 166 s and used about one eighth of the memory. My own smaller run (150,000 synthetic rows) went the other way, with XGBoost training and predicting faster, so the advantage shows up mainly at scale. Both stay fully explainable with SHAP, which is why tree models remain the default for structured business data."
  }
];

const RECS = [
  { ic: "chat", t: "Open-ended text, chat, or summarization", p: "Use a hosted LLM when the task is broad and the volume is moderate. Gemini 2.5 Flash is the cheaper and faster default, with GPT-4o as a second option.", pick: "Gemini 2.5 Flash, then GPT-4o" },
  { ic: "tag", t: "High-volume text classification", p: "Fine-tune DistilBERT. Thousands of predictions a minute on a CPU, no per-call fees, and the data stays on your servers.", pick: "DistilBERT, BERT-base if accuracy is short" },
  { ic: "phone", t: "Image recognition on a phone or edge device", p: "MobileNetV3 has the lowest latency and power use. Quantize it to 8 bits for an even smaller footprint.", pick: "MobileNetV3-Large" },
  { ic: "server", t: "Image recognition on a server", p: "EfficientNet-B0 gives more accuracy for the same parameter count. Move up to larger EfficientNet versions if needed.", pick: "EfficientNet-B0" },
  { ic: "scale", t: "Credit, risk, or any decision that must be explained", p: "Gradient boosted trees with SHAP explanations. Each prediction can be broken down feature by feature for an auditor.", pick: "LightGBM or XGBoost" },
  { ic: "db", t: "Large tables or limited memory", p: "On the 11-million-row Higgs data, LightGBM trained faster with far less memory at the same accuracy, so it scales better. On small tables XGBoost is just as good.", pick: "LightGBM" }
];

const ICONS = {
  chat: '<path d="M4 5h16v10H9l-5 4z"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
  server: '<rect x="3.5" y="4" width="17" height="6.5" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.7h.01"/>',
  scale: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  db: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>'
};

const REFS = [
  'Artificial Analysis. (2026). <i>Gemini 2.5 Flash: Intelligence, performance and price analysis</i>. Retrieved November 28, 2026, from <a href="https://artificialanalysis.ai/models/gemini-2-5-flash">https://artificialanalysis.ai/models/gemini-2-5-flash</a>',
  'Artificial Analysis. (2026). <i>GPT-4o (May \'24): Intelligence, performance and price analysis</i>. Retrieved November 28, 2026, from <a href="https://artificialanalysis.ai/models/gpt-4o-2024-05-13">https://artificialanalysis.ai/models/gpt-4o-2024-05-13</a>',
  'Chen, T., &amp; Guestrin, C. (2016). XGBoost: A scalable tree boosting system. <i>Proceedings of the 22nd ACM SIGKDD International Conference on Knowledge Discovery and Data Mining</i>, 785&ndash;794. <a href="https://doi.org/10.1145/2939672.2939785">https://doi.org/10.1145/2939672.2939785</a>',
  'Google. (2025). <i>Gemini 2.5 Flash model card</i>. <a href="https://storage.googleapis.com/model-cards/documents/gemini-2.5-flash.pdf">https://storage.googleapis.com/model-cards/documents/gemini-2.5-flash.pdf</a>',
  'Google. (2026). <i>Gemini Developer API pricing</i>. Retrieved November 28, 2026, from <a href="https://ai.google.dev/pricing">https://ai.google.dev/pricing</a>',
  'Grinsztajn, L., Oyallon, E., &amp; Varoquaux, G. (2022). Why do tree-based models still outperform deep learning on typical tabular data? <i>Advances in Neural Information Processing Systems, 35</i>. <a href="https://arxiv.org/abs/2207.08815">https://arxiv.org/abs/2207.08815</a>',
  'Howard, A., Sandler, M., Chu, G., Chen, L.-C., Chen, B., Tan, M., Wang, W., Zhu, Y., Pang, R., Vasudevan, V., Le, Q. V., &amp; Adam, H. (2019). Searching for MobileNetV3. <i>Proceedings of the IEEE/CVF International Conference on Computer Vision</i>, 1314&ndash;1324. <a href="https://arxiv.org/abs/1905.02244">https://arxiv.org/abs/1905.02244</a>',
  'Ke, G., Meng, Q., Finley, T., Wang, T., Chen, W., Ma, W., Ye, Q., &amp; Liu, T.-Y. (2017). LightGBM: A highly efficient gradient boosting decision tree. <i>Advances in Neural Information Processing Systems, 30</i>, 3146&ndash;3154.',
  'LightGBM. (2020). <i>Experiments</i>. LightGBM documentation. <a href="https://lightgbm.readthedocs.io/en/stable/Experiments.html">https://lightgbm.readthedocs.io/en/stable/Experiments.html</a>',
  'Lundberg, S. M., &amp; Lee, S.-I. (2017). A unified approach to interpreting model predictions. <i>Advances in Neural Information Processing Systems, 30</i>.',
  'OpenAI. (2024). <i>Hello GPT-4o</i>. <a href="https://openai.com/index/hello-gpt-4o/">https://openai.com/index/hello-gpt-4o/</a>',
  'OpenAI. (2024). <i>simple-evals</i> [Computer software]. GitHub. <a href="https://github.com/openai/simple-evals">https://github.com/openai/simple-evals</a>',
  'PyTorch. (2026). <i>Models and pre-trained weights</i>. Torchvision documentation. <a href="https://docs.pytorch.org/vision/stable/models.html">https://docs.pytorch.org/vision/stable/models.html</a>',
  'Sanh, V., Debut, L., Chaumond, J., &amp; Wolf, T. (2019). DistilBERT, a distilled version of BERT: Smaller, faster, cheaper and lighter. <i>arXiv</i>. <a href="https://arxiv.org/abs/1910.01108">https://arxiv.org/abs/1910.01108</a>',
  'Selvaraju, R. R., Cogswell, M., Das, A., Vedantam, R., Parikh, D., &amp; Batra, D. (2017). Grad-CAM: Visual explanations from deep networks via gradient-based localization. <i>Proceedings of the IEEE International Conference on Computer Vision</i>, 618&ndash;626.',
  'Tan, M., &amp; Le, Q. V. (2019). EfficientNet: Rethinking model scaling for convolutional neural networks. <i>Proceedings of the 36th International Conference on Machine Learning</i>, 6105&ndash;6114. <a href="https://arxiv.org/abs/1905.11946">https://arxiv.org/abs/1905.11946</a>',
  'Wang, Y., Ma, X., Zhang, G., Ni, Y., Chandra, A., Guo, S., Ren, W., Arulraj, A., He, X., Jiang, Z., Li, T., Ku, M., Wang, K., Zhuang, A., Fan, R., Yue, X., &amp; Chen, W. (2024). MMLU-Pro: A more robust and challenging multi-task language understanding benchmark. <i>Advances in Neural Information Processing Systems, 37</i>. <a href="https://arxiv.org/abs/2406.01574">https://arxiv.org/abs/2406.01574</a>'
];

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const tip = $("#tip");
function showTip(e, html) { tip.innerHTML = html; tip.classList.add("on"); moveTip(e); }
function moveTip(e) {
  const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
  let x = e.clientX + pad, y = e.clientY + pad;
  if (x + w > innerWidth - 8) x = e.clientX - w - pad;
  if (y + h > innerHeight - 8) y = e.clientY - h - pad;
  tip.style.left = Math.max(8, x) + "px"; tip.style.top = Math.max(8, y) + "px";
}
function hideTip() { tip.classList.remove("on"); }
function bindTip(node, html) {
  node.addEventListener("mouseenter", (e) => showTip(e, typeof html === "function" ? html() : html));
  node.addEventListener("mousemove", moveTip);
  node.addEventListener("mouseleave", hideTip);
  node.addEventListener("focus", () => { const r = node.getBoundingClientRect(); showTip({ clientX: r.left, clientY: r.bottom }, typeof html === "function" ? html() : html); });
  node.addEventListener("blur", hideTip);
}

/* ---------- hero triangle ---------- */
(function triangle() {
  const svg = $("#tri"), NS = "http://www.w3.org/2000/svg";
  const A = { x: 260, y: 48 }, S = { x: 62, y: 392 }, P = { x: 458, y: 392 }; // accuracy top, size left, speed right
  const mk = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };
  // grid rings
  [1, 0.66, 0.33].forEach((f, i) => {
    const c = { x: (A.x + S.x + P.x) / 3, y: (A.y + S.y + P.y) / 3 };
    const pts = [A, S, P].map((v) => `${c.x + (v.x - c.x) * f},${c.y + (v.y - c.y) * f}`).join(" ");
    svg.appendChild(mk("polygon", { points: pts, fill: i === 0 ? "#FBF9F4" : "none", stroke: "#DCD6CA", "stroke-width": i === 0 ? 1.5 : 1, "stroke-dasharray": i ? "3 4" : "" }));
  });
  const lab = (txt, x, y, anchor) => { const t = mk("text", { x, y, "text-anchor": anchor, "font-family": "Bricolage Grotesque, sans-serif", "font-weight": 700, "font-size": 17, fill: "#17191E" }); t.textContent = txt; svg.appendChild(t); };
  lab("Accuracy", A.x, A.y - 16, "middle");
  lab("Small size", S.x - 4, S.y + 32, "start");
  lab("Speed", P.x + 4, P.y + 32, "end");
  // place models by barycentric weights (score^2 to spread)
  const placed = [];
  MODELS.forEach((m) => {
    const wa = m.s.acc ** 2, ws = m.s.size ** 2, wp = m.s.speed ** 2, tot = wa + ws + wp;
    let x = (A.x * wa + S.x * ws + P.x * wp) / tot, y = (A.y * wa + S.y * ws + P.y * wp) / tot;
    const key = `${m.s.size}${m.s.acc}${m.s.speed}`;
    const twin = placed.find((q) => q.key === key);
    let left = false;
    if (twin) { x = twin.x - 22; y = twin.y; left = true; }
    else { for (const q of placed) { if (Math.abs(q.y - y) < 18 && Math.abs(q.x - x) < 90) { y = q.y + 20; } } }
    const g = mk("g", { tabindex: 0, role: "img", "aria-label": `${m.name}: size ${m.s.size}, accuracy ${m.s.acc}, speed ${m.s.speed}` });
    g.style.cursor = "pointer";
    g.appendChild(mk("circle", { cx: x, cy: y, r: 16, fill: "transparent" }));
    const shape = m.d === "lang" ? mk("circle", { cx: x, cy: y, r: 8.5 })
      : m.d === "vis" ? mk("rect", { x: x - 7, y: y - 7, width: 14, height: 14, rx: 2 })
      : mk("rect", { x: x - 6.5, y: y - 6.5, width: 13, height: 13, rx: 2, transform: `rotate(45 ${x} ${y})` });
    shape.setAttribute("fill", DOMAINS[m.d].color); shape.setAttribute("stroke", "#fff"); shape.setAttribute("stroke-width", 2);
    g.appendChild(shape);
    const t = mk("text", { x: x + 12, y: y + 4.5, "font-size": 15, "font-family": "Public Sans, sans-serif", fill: "#474B55" });
    t.textContent = m.name;
    if (x > 380 || left) { t.setAttribute("x", x - 12); t.setAttribute("text-anchor", "end"); }
    g.appendChild(t);
    svg.appendChild(g);
    placed.push({ x, y, key });
    bindTip(g, `<b>${m.name}</b>${DOMAINS[m.d].name}<br>Size ${m.s.size} · Accuracy ${m.s.acc} · Speed ${m.s.speed}`);
  });
})();

/* ---------- spec cards ---------- */
(function specs() {
  const box = $("#specs");
  MODELS.forEach((m) => {
    const c = el("article", "spec reveal");
    c.dataset.d = m.d;
    c.style.setProperty("--dc", DOMAINS[m.d].color);
    c.innerHTML = `
      <div class="top"><div><h3>${m.name}</h3><div class="maker">${m.maker} · ${m.type}</div></div>
      <span class="chip ${m.d}">${m.d === "lang" ? "NLP/GenAI" : m.d === "vis" ? "Vision" : "Tabular"}</span></div>
      <dl><dt>Size</dt><dd>${m.size}</dd><dt>Accuracy</dt><dd>${m.acc}</dd><dt>Speed</dt><dd>${m.speed}</dd><dt>Explain</dt><dd>${m.xai}</dd></dl>
      <p class="note">${m.note}</p>`;
    box.appendChild(c);
  });
  const btns = document.querySelectorAll("#models .filters button");
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".spec").forEach((c) => { c.hidden = !(b.dataset.f === "all" || c.dataset.d === b.dataset.f); });
  }));
})();

/* ---------- benchmark bars (log scale, one axis per chart) ---------- */
function bars(target, key, unit, fmt) {
  const box = $(target);
  const rows = MODELS.filter((m) => m[key] != null).sort((a, b) => a[key] - b[key]);
  const max = Math.max(...rows.map((r) => r[key])), min = Math.min(...rows.map((r) => r[key]));
  const lo = Math.log10(min) - 0.3, hi = Math.log10(max);
  rows.forEach((m) => {
    const r = el("div", "hbar");
    r.style.setProperty("--dc", DOMAINS[m.d].color);
    const pct = ((Math.log10(m[key]) - lo) / (hi - lo)) * 100;
    r.innerHTML = `<span class="name">${m.name}</span><span class="track"><span class="fill" style="width:0"></span></span><span class="val">${fmt(m[key])}</span>`;
    box.appendChild(r);
    requestAnimationFrame(() => setTimeout(() => { r.querySelector(".fill").style.width = Math.max(2, pct) + "%"; }, 120));
    bindTip(r, `<b>${m.name}</b>${fmt(m[key])} ${unit}<br>${DOMAINS[m.d].name}`);
  });
}
bars("#latChart", "lat", "per input", fmtMs);
bars("#sizeChart", "mb", "on disk", (v) => (v < 10 ? v.toFixed(1) : Math.round(v)) + " MB");
$("#latNote").textContent = `Log scale. ${BENCH.cpu_threads}-thread Intel Xeon CPU, PyTorch ${BENCH.torch.split("+")[0]}, batch size 1. Tree models predict one row; they also scored ${BENCH.LightGBM.rows_per_s.toLocaleString()} (LightGBM) and ${BENCH.XGBoost.rows_per_s.toLocaleString()} (XGBoost) rows per second in batch.`;

(function apiCards() {
  const box = $("#apiCards");
  [
    { n: "GPT-4o (May 2024)", d: "lang", tps: 85, ttft: "1.74", price: "$5 / $15" },
    { n: "Gemini 2.5 Flash", d: "lang", tps: 170, ttft: "0.57", price: "$0.30 / $2.50" }
  ].forEach((a) => {
    const p = el("div", "panel");
    p.style.borderLeft = `4px solid ${DOMAINS[a.d].color}`;
    p.innerHTML = `<h3>${a.n} <span class="chip lang" style="margin-left:6px">hosted</span></h3>
      <div><div class="k">${a.tps}<small> tok/s</small></div><div class="l">output speed</div></div>
      <div><div class="k">${a.ttft}<small> s</small></div><div class="l">to first token</div></div>
      <div><div class="k" style="font-size:20px">${a.price}</div><div class="l">per 1M tokens in / out</div></div>`;
    box.appendChild(p);
  });
})();

/* ---------- trade-off panels ---------- */
(function trades() {
  const box = $("#trades");
  TRADES.forEach((t) => {
    const c = el("article", "trade reveal");
    c.style.setProperty("--dc", DOMAINS[t.d].color);
    c.innerHTML = `<span class="chip ${t.d}">${DOMAINS[t.d].name}</span>
      <div class="vs">${t.a} <i>vs</i> ${t.b}</div>
      <h3 style="margin-bottom:10px">${t.title}</h3>
      <div class="big">${t.big}</div><div class="bigl">${t.bigl}</div>
      <p>${t.text}</p>`;
    box.appendChild(c);
  });
})();

/* ---------- decision matrix ---------- */
const W = { ...PRESETS[0].w };
let mxFilter = "all";
(function matrixControls() {
  const pbox = $("#presets");
  PRESETS.forEach((p, i) => {
    const b = el("button", null, p.label);
    b.type = "button"; b.setAttribute("aria-pressed", i === 0);
    b.addEventListener("click", () => {
      Object.assign(W, p.w);
      pbox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      CRITERIA.forEach((c) => { $("#w-" + c.key).value = W[c.key]; $("#o-" + c.key).textContent = W[c.key]; });
      renderMatrix();
    });
    pbox.appendChild(b);
  });
  const wbox = $("#weights");
  CRITERIA.forEach((c) => {
    const l = el("label");
    l.innerHTML = `${c.label}<output id="o-${c.key}">${W[c.key]}</output><input id="w-${c.key}" type="range" min="0" max="3" step="1" value="${W[c.key]}" aria-label="${c.label} weight">`;
    wbox.appendChild(l);
    l.querySelector("input").addEventListener("input", (e) => {
      W[c.key] = +e.target.value; $("#o-" + c.key).textContent = W[c.key];
      pbox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", false));
      renderMatrix();
    });
  });
  const fb = document.querySelectorAll("#mxFilter button");
  fb.forEach((b) => b.addEventListener("click", () => {
    fb.forEach((x) => x.setAttribute("aria-pressed", x === b));
    mxFilter = b.dataset.f; renderMatrix();
  }));
})();

function score(m) {
  const tw = CRITERIA.reduce((s, c) => s + W[c.key], 0);
  if (!tw) return 0;
  return CRITERIA.reduce((s, c) => s + W[c.key] * m.s[c.key], 0) / tw;
}

function renderMatrix() {
  const head = $("#mxHead");
  head.innerHTML = `<th scope="col">Model</th>` +
    CRITERIA.map((c) => `<th scope="col">${c.label}<span class="w">weight ${W[c.key]}</span></th>`).join("") +
    `<th scope="col">Weighted score</th>`;
  const rows = MODELS.filter((m) => mxFilter === "all" || m.d === mxFilter)
    .map((m) => ({ m, v: score(m) }))
    .sort((a, b) => b.v - a.v || a.m.name.localeCompare(b.m.name));
  const body = $("#mxBody");
  body.innerHTML = "";
  const best = rows.length ? rows[0].v : 0;
  let rank = 0, prev = null;
  rows.forEach((r, i) => {
    if (prev === null || Math.abs(r.v - prev) > 1e-9) rank = i + 1;
    prev = r.v;
    const m = r.m, tr = el("tr");
    if (Math.abs(r.v - best) < 1e-9 && best > 0) tr.className = "top";
    tr.innerHTML = `<td class="model"><strong>${m.name}</strong><span class="chip ${m.d}" style="margin-top:4px">${DOMAINS[m.d].name}</span></td>` +
      CRITERIA.map((c) => `<td class="cell"><div class="sc" data-s="${m.s[c.key]}" tabindex="0" data-m="${m.id}" data-c="${c.key}">
        <span class="dots" aria-hidden="true">${"●".repeat(m.s[c.key])}${"○".repeat(5 - m.s[c.key])}</span>
        <span class="raw">${m.s[c.key]} / 5</span></div></td>`).join("") +
      `<td class="total"><div class="tot"><span class="rank">${rank}</span><span class="tbar" style="--dc:${DOMAINS[m.d].color}"><span style="width:${(r.v / 5) * 100}%"></span></span><span class="tval">${r.v.toFixed(2)}</span></div></td>`;
    body.appendChild(tr);
  });
  body.querySelectorAll(".sc").forEach((n) => {
    const m = MODELS.find((x) => x.id === n.dataset.m), c = CRITERIA.find((x) => x.key === n.dataset.c);
    bindTip(n, `<b>${m.name} · ${c.label}: ${m.s[c.key]}/5</b>${m.why[c.key]}`);
  });
  const tops = rows.filter((r) => Math.abs(r.v - best) < 1e-9).map((r) => r.m.name);
  const runner = rows.find((r) => Math.abs(r.v - best) >= 1e-9);
  const scope = mxFilter === "all" ? "across all three domains" : "within " + DOMAINS[mxFilter].name;
  $("#verdict").innerHTML = best
    ? `With these weights, <b>${tops.join(" and ")}</b> ${tops.length > 1 ? "tie" : "ranks first"} ${scope} at <b>${best.toFixed(2)}</b> out of 5` +
      (runner ? `, followed by ${runner.m.name} at ${runner.v.toFixed(2)}.` : ".") +
      (mxFilter === "all" ? " Cross-domain ranks only make sense when the task could be solved by more than one domain. Filter by domain for a like-for-like pick." : "")
    : "Set at least one weight above zero to rank the models.";
}
renderMatrix();

/* ---------- explainability rail ---------- */
(function rail() {
  const r = $("#rail");
  [["Trees + SHAP", 6], ["CNNs", 40], ["BERT family", 56], ["GPT-4o / Gemini", 93]].forEach(([t, p], i) => {
    const pin = el("span", "pin", t);
    pin.style.left = p + "%";
    if (i === 3) pin.style.transform = "translateX(-85%)";
    if (i === 0) pin.style.transform = "translateX(-15%)";
    if (i === 2) pin.style.top = "-56px";
    r.appendChild(pin);
  });
})();

/* ---------- recommendations + refs ---------- */
(function recs() {
  const box = $("#recList");
  RECS.forEach((r) => {
    const c = el("article", "rec reveal");
    c.innerHTML = `<div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[r.ic]}</svg></div>
      <div><h3>${r.t}</h3><p>${r.p}</p><div class="pick">&rarr; ${r.pick}</div></div>`;
    box.appendChild(c);
  });
  $("#refs").innerHTML = REFS.map((x) => `<p>${x}</p>`).join("");
})();

/* ---------- reveal on scroll ---------- */
(function reveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("in")); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
  items.forEach((i) => io.observe(i));
})();
