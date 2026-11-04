export const projects = [
  {
    id: "network-anomaly-detection",
    title: "Real-Time Explainable Hybrid Machine Learning Framework for Network Traffic Anomaly Detection",
    description: "Problem solved: Safeguarding networks against complex zero-day threats by detecting anomalous traffic patterns with high precision. Tools used: Python, Scikit-learn, TensorFlow, XGBoost, and SHAP to synergize an Autoencoder-based anomaly detector with a robust XGBoost classifier, providing explainable and trustworthy real-time intrusion detection.",
    year: "2025 - 2026",
    category: "Machine Learning",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "XGBoost", "SHAP", "Scapy", "Streamlit"],
    image: "/network_anomaly_v2.jpg",
    githubUrl: "https://github.com/mohanm440/network-anomaly-detection",
    liveUrl: "#TODO_ADD_URL",
    features: [
      "Network traffic analysis",
      "Data preprocessing",
      "Feature engineering",
      "Autoencoder anomaly detection",
      "XGBoost classification",
      "Hybrid decision logic",
      "SHAP explainability",
      "Real-time packet analysis",
      "Streamlit dashboard"
    ],
    dataset: "UNSW-NB15",
    architecture: "Autoencoder + XGBoost",
    explainability: "SHAP"
  },
  {
    id: "sales-analytics-forecasting",
    title: "AI-Powered Sales Analytics & Demand Forecasting Platform",
    description: "Problem solved: Empowering businesses to optimize inventory management and make data-driven decisions by accurately predicting future e-commerce sales trends. Tools used: Python, Scikit-learn, Pandas, and Matplotlib to build an end-to-end machine learning pipeline, featuring rigorous data ingestion, advanced feature engineering, and supervised regression models.",
    year: "2026",
    category: "Data Analysis",
    technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    image: "/sales_forecasting_v2.jpg",
    githubUrl: "https://github.com/mohanm440",
    liveUrl: "#TODO_ADD_URL",
    features: [
      "End-to-end ML pipeline",
      "Real-world e-commerce data ingestion",
      "Feature engineering",
      "Supervised forecasting models",
      "Regression techniques evaluation (MAE, RMSE)",
      "Interactive dashboards for business insights"
    ],
    dataset: "Real-world E-commerce",
    architecture: "Regression Models",
    explainability: "N/A"
  },
  {
    id: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    description: "Problem solved: Combating customer attrition in the telecommunications sector by identifying at-risk users before they leave, allowing businesses to deploy proactive retention strategies. Tools used: Python, Pandas, and Scikit-learn to analyze historical usage metrics, perform feature engineering, and train predictive machine learning classification models.",
    year: "2025",
    category: "Machine Learning",
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    image: "/customer_churn_v2.jpg",
    githubUrl: "https://github.com/mohanm440/Customer-Churn-Prediction",
    liveUrl: "#TODO_ADD_URL",
    features: [
      "Exploratory Data Analysis (EDA)",
      "Feature engineering & selection",
      "Model training & evaluation",
      "Predictive churn scoring"
    ],
    dataset: "Telco Customer Churn",
    architecture: "Classification Models",
    explainability: "Feature Importance"
  },
  {
    id: "hybrid-product-recommendation-system",
    title: "Hybrid Product Recommendation System",
    description: "A machine learning system that combines multiple recommendation strategies to provide highly accurate and personalized product suggestions for users. Features a robust data training pipeline and a web API built with Flask.",
    year: "2025",
    category: "Machine Learning",
    technologies: ["Python", "Pandas", "Scikit-learn", "Jupyter", "Flask"],
    image: "/product_recommendation.jpg",
    githubUrl: "https://github.com/mohanm440/hybrid-product-recommendation-system",
    liveUrl: "#TODO_ADD_URL",
    features: [
      "Data preprocessing & cleaning",
      "Hybrid recommendation logic",
      "Model training & evaluation",
      "Web API via Flask"
    ],
    dataset: "Product Data",
    architecture: "Recommendation Engine",
    explainability: "N/A"
  },
  {
    id: "repo-buddy",
    title: "Repo Buddy: AI-Powered GitHub Repository Intelligence",
    description: "Problem solved: Empowering developers, recruiters, and engineers to explore, query, and analyze any public GitHub repository using natural language. Tools used: Python, Streamlit, LangChain, RAG architecture, vector search, and LLMs to implement hybrid code search, live token streaming, and cross-file reasoning.",
    year: "2026",
    category: "Generative AI",
    technologies: ["Python", "Streamlit", "RAG", "LangChain", "Vector Search", "LLMs"],
    image: "/repo_buddy.jpg",
    githubUrl: "https://github.com/mohanm440/repo-buddy",
    liveUrl: "#TODO_ADD_URL",
    features: [
      "AI-powered GitHub repository intelligence",
      "Retrieval-Augmented Generation (RAG)",
      "Hybrid code search",
      "Live token streaming",
      "Cross-file reasoning",
      "Interactive Streamlit interface"
    ],
    dataset: "Public GitHub Repositories",
    architecture: "RAG & Vector Search",
    explainability: "Source Code Grounding"
  }
];
