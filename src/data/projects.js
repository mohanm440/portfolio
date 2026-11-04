export const projects = [
  {
    id: "network-anomaly-detection",
    number: "01",
    title: "Real-Time Explainable Network Traffic Anomaly Detection",
    shortTitle: "Network Anomaly Detection & XAI",
    subtitle: "Hybrid Deep Learning & Machine Learning Intrusion Defense",
    category: "Deep Learning & Security",
    problem: "Modern zero-day network attacks and evasive traffic anomalies bypass traditional signature-based firewalls, while standard black-box AI models fail to provide actionable security explanations for SOC analysts.",
    solution: "Engineered an end-to-end intrusion detection pipeline coupling an unsupervised Autoencoder for continuous anomaly scoring with a tuned XGBoost classifier. Integrated live packet capture via Scapy, extracted 40+ flow features on the benchmark UNSW-NB15 dataset, and embedded TreeSHAP to deliver sub-second, explainable risk attribution per anomalous flow.",
    year: "2025 - 2026",
    technologies: [
      "Python",
      "TensorFlow",
      "Autoencoders",
      "XGBoost",
      "SHAP (XAI)",
      "Scapy",
      "Scikit-learn",
      "Streamlit",
      "Pandas"
    ],
    image: "/network_anomaly_v2.jpg",
    githubUrl: "https://github.com/mohanm440/network-anomaly-detection",
    liveUrl: null,
    metrics: [
      { label: "Architecture", value: "Autoencoder + XGBoost" },
      { label: "Explainability", value: "TreeSHAP Local Attributions" },
      { label: "Benchmark Dataset", value: "UNSW-NB15 Flow Vectors" },
      { label: "Inference Mode", value: "Live Scapy Packet Capture" }
    ],
    features: [
      "Real-time packet capture and flow aggregation using Scapy",
      "Reconstruction error anomaly scoring via deep Autoencoder",
      "Supervised attack categorization with optimized XGBoost",
      "SHAP waterfall and summary plots for explainable security alerts",
      "Interactive Streamlit control center for live network monitoring"
    ]
  },
  {
    id: "sales-analytics-forecasting",
    number: "02",
    title: "AI-Powered Sales Analytics & Demand Forecasting Platform",
    shortTitle: "E-Commerce Demand Forecasting",
    subtitle: "End-to-End Predictive Analytics & Automated Inventory AI",
    category: "Machine Learning & Analytics",
    problem: "E-commerce sellers face stockouts on high-velocity items and capital lockup from overstocked slow movers due to unpredictable seasonal shifts and volatile customer cancellation rates.",
    solution: "Constructed an automated analytics pipeline trained on real Meesho marketplace orders and cancellations. Engineered 20+ predictive signals (lag intervals, rolling demand averages, festival surge flags, order velocities) and evaluated Linear Regression, Random Forest, and XGBoost using TimeSeriesSplit cross-validation without lookahead bias. Deployed with an interactive Streamlit + Plotly dashboard and inventory triage logic.",
    year: "2026",
    technologies: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "Plotly",
      "Streamlit",
      "TimeSeriesSplit",
      "Feature Engineering"
    ],
    image: "/sales_forecasting_v2.jpg",
    githubUrl: "https://github.com/mohanm440",
    liveUrl: null,
    metrics: [
      { label: "Data Source", value: "Real Meesho Marketplace Data" },
      { label: "Feature Pipeline", value: "20+ Temporal & Velocity Signals" },
      { label: "Validation Strategy", value: "TimeSeriesSplit CV (Leak-Free)" },
      { label: "Decision Engine", value: "Reorder / Monitor / Deprioritize" }
    ],
    features: [
      "Automated multi-file order and cancellation data ingestion",
      "Time-aware feature engineering including rolling demand and holidays",
      "Cross-model performance comparison using MAE and RMSE",
      "Actionable inventory recommender for stock triage",
      "Dark-themed glassmorphic dashboard with live filtering"
    ]
  },
  {
    id: "repo-buddy",
    number: "03",
    title: "Repo Buddy — AI-Powered GitHub Repository Intelligence & RAG Platform",
    shortTitle: "Repo Buddy: Codebase RAG",
    subtitle: "Hybrid Code Search, Live Token Streaming & Cross-File Reasoning",
    category: "Generative AI & LLMs",
    problem: "Developers, recruiters, and engineers struggle to quickly comprehend large open-source codebases, trace complex dependencies across directories, and extract architectural insights without reading thousands of lines of unfamiliar code.",
    solution: "Engineered a production-grade, AI-powered repository intelligence platform utilizing hybrid code search, dense AST-aware embeddings, live token streaming, and cross-file reasoning. Enables users to query any public GitHub repository in natural language with precise line-grounded citations via an interactive Streamlit interface.",
    year: "2026",
    technologies: [
      "Python",
      "Streamlit",
      "RAG Architecture",
      "LangChain",
      "Vector Search",
      "LLMs",
      "AST Parsing",
      "Token Streaming"
    ],
    image: "/repo_buddy.jpg",
    githubUrl: "https://github.com/mohanm440/repo-buddy",
    liveUrl: null,
    metrics: [
      { label: "Core Pattern", value: "RAG & Hybrid Code Search" },
      { label: "Context Grounding", value: "Cross-File AST & Citations" },
      { label: "Serving & UI", value: "Streamlit Live Token Streaming" },
      { label: "Target Scope", value: "Any Public GitHub Repository" }
    ],
    features: [
      "Automated GitHub repository cloning, ingestion, and AST code parsing",
      "Hybrid code search combining semantic vector embeddings and keyword matching",
      "Low-latency live token streaming with real-time response generation",
      "Cross-file multi-hop reasoning with exact source citations and line references",
      "Clean, responsive Streamlit dashboard for interactive repository Q&A"
    ]
  },
  {
    id: "customer-churn-prediction",
    number: "04",
    title: "Customer Churn Prediction Engine",
    shortTitle: "Customer Churn Prediction",
    subtitle: "Supervised Attrition Modeling & Retention Intelligence",
    category: "Machine Learning",
    problem: "Telecommunication and subscription services lose recurring revenue when at-risk accounts churn without early behavioral indicators.",
    solution: "Developed a supervised machine learning classification pipeline analyzing user tenure, contract types, service usage, and payment methods. Engineered predictive features, addressed class imbalances, and identified key attrition drivers to enable proactive customer retention.",
    year: "2025",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Feature Importance"
    ],
    image: "/customer_churn_v2.jpg",
    githubUrl: "https://github.com/mohanm440/Customer-Churn-Prediction",
    liveUrl: null,
    metrics: [
      { label: "Domain", value: "Telecom Churn Analytics" },
      { label: "Evaluation", value: "ROC-AUC & F1-Score" },
      { label: "Key Insight", value: "Contract Term & Support Friction" },
      { label: "Status", value: "Verified Open Source" }
    ],
    features: [
      "Exploratory Data Analysis and correlation diagnostics",
      "Categorical encoding and balanced feature scaling",
      "Feature importance ranking for retention insights",
      "Comprehensive precision-recall performance trade-offs"
    ]
  },
  {
    id: "hybrid-product-recommendation-system",
    number: "05",
    title: "Hybrid Product Recommendation System",
    shortTitle: "Hybrid Recommendation Engine",
    subtitle: "Content-Based & Collaborative Filtering Machine Learning Pipeline",
    category: "Machine Learning & Recommenders",
    problem: "E-commerce users face information overload and cold-start discovery hurdles, while single-method recommender systems suffer from sparsity or lack of novelty.",
    solution: "Engineered a hybrid recommendation engine synthesizing content-based feature similarities with collaborative user-item interaction filtering. Developed an end-to-end data processing and model evaluation pipeline with automated inference served via a Flask REST API.",
    year: "2025",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Jupyter",
      "Flask",
      "Cosine Similarity",
      "NumPy"
    ],
    image: "/product_recommendation.jpg",
    githubUrl: "https://github.com/mohanm440/hybrid-product-recommendation-system",
    liveUrl: null,
    metrics: [
      { label: "Core Method", value: "Hybrid (Content + Collaborative)" },
      { label: "Similarity Metric", value: "Cosine Similarity & TF-IDF" },
      { label: "Serving Framework", value: "Flask REST API" },
      { label: "Pipeline Status", value: "Trained & Evaluated" }
    ],
    features: [
      "Multi-strategy hybrid recommendation logic",
      "Automated data preprocessing, feature engineering, and cleaning",
      "Offline training and similarity matrix serialization",
      "RESTful inference endpoints built with Flask"
    ]
  }
];
