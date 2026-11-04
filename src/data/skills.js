export const skillCategories = [
  {
    id: "programming-data",
    title: "Programming & Data",
    tagline: "Core foundations for numerical computing and data pipelines",
    badge: "Verified Applied Knowledge",
    skills: [
      { name: "Python", level: "Proficient", highlight: true, note: "Core language for ML/DL models & scripting" },
      { name: "SQL", level: "Core", highlight: true, note: "Relational queries, aggregations & joins" },
      { name: "NumPy", level: "Proficient", highlight: true, note: "Vectorized linear algebra & matrix operations" },
      { name: "Pandas", level: "Proficient", highlight: true, note: "Feature engineering, data cleaning & tabular analysis" }
    ]
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    tagline: "Supervised and unsupervised predictive modeling",
    badge: "Hands-on Implementation",
    skills: [
      { name: "Scikit-learn", level: "Proficient", highlight: true, note: "End-to-end pipelines, estimators & metrics" },
      { name: "Supervised Learning", level: "Applied", highlight: true, note: "Regression, classification & ensembles" },
      { name: "Unsupervised Learning", level: "Applied", highlight: true, note: "Clustering, dimensionality reduction & PCA" },
      { name: "XGBoost", level: "Applied", highlight: true, note: "Gradient boosted trees for anomaly & forecasting tasks" },
      { name: "Feature Engineering", level: "Applied", highlight: true, note: "Lag signals, rolling statistics & encoding" },
      { name: "Model Evaluation", level: "Applied", highlight: true, note: "TimeSeriesSplit, ROC-AUC, RMSE & MAE" }
    ]
  },
  {
    id: "deep-learning-ai",
    title: "Deep Learning & AI",
    tagline: "Neural network architectures, representations and explainability",
    badge: "Project & Coursework Backed",
    skills: [
      { name: "TensorFlow", level: "Applied", highlight: true, note: "Keras deep neural architectures & training" },
      { name: "PyTorch", level: "Coursework / Studied", highlight: false, note: "Tensors, autograd & neural network basics" },
      { name: "Autoencoders", level: "Implemented", highlight: true, note: "Reconstruction-loss anomaly detection" },
      { name: "SHAP & Explainable AI", level: "Implemented", highlight: true, note: "TreeSHAP feature attributions & model transparency" },
      { name: "NLP Fundamentals", level: "Coursework / Studied", highlight: false, note: "Tokenization, text preprocessing & vocabularies" },
      { name: "Embeddings", level: "Studied", highlight: false, note: "Vector representations & semantic cosine spaces" },
      { name: "RAG Fundamentals", level: "Studied / Applied", highlight: false, note: "Context retrieval & prompt augmentation" }
    ]
  },
  {
    id: "deployment-apps",
    title: "Deployment & Applications",
    tagline: "Transforming models into accessible APIs and dashboards",
    badge: "Shipped Workflows",
    skills: [
      { name: "Streamlit", level: "Shipped", highlight: true, note: "Interactive web analytics & real-time monitoring" },
      { name: "FastAPI", level: "Applied", highlight: true, note: "High-performance asynchronous ML inference APIs" },
      { name: "Git", level: "Daily Use", highlight: true, note: "Version control, branching & commit hygiene" },
      { name: "GitHub", level: "Daily Use", highlight: true, note: "Open-source collaboration & repository tracking" }
    ]
  }
];

export const skillsMarquee = [
  "Python", "TensorFlow", "Scikit-learn", "XGBoost", "Autoencoders", 
  "SHAP (XAI)", "Pandas", "NumPy", "SQL", "Streamlit", 
  "FastAPI", "TimeSeriesSplit", "RAG", "Git", "GitHub", 
  "Feature Engineering", "Data Analytics", "Network Security"
];
