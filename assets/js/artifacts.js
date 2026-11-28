/*
  Artifact registry for the homepage.
  Each week: add one object to this list and drop the new artifact
  in its own folder under /artifacts/. The homepage builds itself from this file.
  status: "live" shows a View button, "upcoming" shows a placeholder card.
*/
const ARTIFACTS = [
  {
    number: "01",
    week: "Week 1",
    category: "Machine Learning Foundations",
    title: "ML Algorithm Framework: Twelve Algorithms, Four Domains",
    summary:
      "An interactive visual framework that classifies twelve machine learning algorithms by learning style and application domain, maps how they connect, and ties several of them to problems I deal with in automotive technical support.",
    tools: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    link: "artifacts/01-ml-algorithm-framework/",
    status: "live"
  },
  {
    number: "02",
    week: "Week 2",
    category: "Deep Learning Foundations",
    title: "Inside a Neural Network: An Interactive Slide Deck",
    summary:
      "A 13 slide interactive deck that explains layers, neurons, weights, activation functions, loss functions, and optimization, with an animated network diagram and results from my own TensorFlow Playground training runs.",
    tools: ["HTML", "CSS", "JavaScript", "SVG", "TensorFlow Playground"],
    link: "artifacts/02-neural-network-components/",
    status: "live"
  },
  {
    number: "03",
    week: "Week 3",
    category: "Generative AI Infrastructure",
    title: "What It Really Takes to Train a Large Language Model",
    summary:
      "An interactive infographic and downloadable poster on how LLMs like GPT, Llama, Gemini, Claude, and Grok are trained, with real figures for data, compute, energy, and time, a model comparison, and a training cost calculator.",
    tools: ["HTML", "CSS", "JavaScript", "SVG", "Data Research"],
    link: "artifacts/03-llm-training-costs/",
    status: "live"
  },
  {
    number: "04",
    week: "Week 4",
    category: "Explainable AI",
    title: "Opening the Black Box: Explainable AI for Large Language Models",
    summary:
      "An interactive infographic on why LLMs are hard to explain, how validation and metrics build measurable trust, and how OpenAI, Anthropic, Google, and Meta are working to see inside their models.",
    tools: ["HTML", "CSS", "JavaScript", "SVG", "Research"],
    link: "artifacts/04-explainable-ai/",
    status: "live"
  },
  {
    number: "05",
    week: "Week 4 Residency",
    category: "Computer Vision",
    title: "Chest X-Ray Pneumonia Classification: ResNet18 vs DenseNet121",
    summary:
      "A Streamlit app that runs two fine-tuned convolutional networks on the same chest X-ray and compares their predictions side by side, with the held-out evaluation metrics from the residency project.",
    tools: ["Python", "PyTorch", "torchvision", "Streamlit"],
    link: "https://pneumonia-xray-demo-aiml-residency-iwu.streamlit.app/",
    status: "live"
  },
  {
    number: "06",
    week: "Week 5",
    category: "Model Selection",
    title: "Pretrained Model Selection Matrix: Size, Accuracy, and Speed",
    summary:
      "An interactive decision matrix that compares eight pretrained models across NLP and generative AI, computer vision, and tabular data, with my own CPU latency benchmark, weighted scenario presets, and an explainability spectrum.",
    tools: ["HTML", "CSS", "JavaScript", "PyTorch", "XGBoost", "LightGBM"],
    link: "artifacts/06-model-selection-matrix/",
    status: "live"
  }
];
