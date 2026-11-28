/*
  Skills registry for the homepage Skills section.
  Each group lists the skills and the artifact numbers that show them.
  When a new artifact adds a skill, add it here and list the artifact number.
*/
const SKILLS = [
  {
    group: "Machine Learning Foundations",
    color: "var(--tab)",
    items: [
      { name: "Supervised and unsupervised algorithm selection", shown: ["01"] },
      { name: "Gradient boosted trees (XGBoost, LightGBM)", shown: ["06"] },
      { name: "Matching algorithms to problem domains", shown: ["01", "06"] }
    ]
  },
  {
    group: "Deep Learning and Computer Vision",
    color: "var(--cv)",
    items: [
      { name: "Neural network layers, activations, loss, and optimizers", shown: ["02"] },
      { name: "Transfer learning with pretrained CNNs (ResNet18, DenseNet121)", shown: ["05"] },
      { name: "Efficient vision models (MobileNetV3, EfficientNet)", shown: ["06"] }
    ]
  },
  {
    group: "Generative AI and LLMs",
    color: "var(--gen)",
    items: [
      { name: "LLM training pipeline, data, and compute", shown: ["03"] },
      { name: "Training cost and energy estimation", shown: ["03"] },
      { name: "Transformer encoders and hosted LLM trade-offs", shown: ["06"] }
    ]
  },
  {
    group: "Evaluation, Explainability, and Model Selection",
    color: "var(--nlp)",
    items: [
      { name: "Explainable AI methods and their limits", shown: ["04"] },
      { name: "Recall, specificity, ROC-AUC, and confusion matrices", shown: ["05"] },
      { name: "Benchmarking latency and model size", shown: ["06"] },
      { name: "Weighted decision matrices for model selection", shown: ["06"] }
    ]
  }
];

const SKILL_TOOLS = [
  "Python", "PyTorch", "torchvision", "scikit-learn", "XGBoost", "LightGBM",
  "Hugging Face Transformers", "Streamlit", "TensorFlow Playground",
  "HTML", "CSS", "JavaScript", "SVG", "Git", "GitHub Pages"
];
