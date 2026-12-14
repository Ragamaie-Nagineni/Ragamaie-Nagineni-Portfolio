// src/data/projectsData.js

const projects = [
  {
    id: "devlens",
    category: "Full-Stack & AI Tooling",
    title: "DeVLens – AI-Powered Repository Visualization Platform",
    shortDescription:
      "A full-stack developer platform that visualizes repository relationships, performs impact analysis, and enables AI-powered code understanding.",
    detailedDescription: `
DeVLens is an AI-powered developer intelligence platform designed to help
developers understand complex repositories faster through dependency graphs
and impact analysis.

The platform clones or extracts repositories, parses AST structures, maps
relationships between files and modules, and provides an interactive file
explorer alongside semantic search and AI-assisted repository chat.
    `,
    features: [
      "Repository structure & dependency graph visualization",
      "AST-based entity & relationship mapping",
      "AI-powered repository Q&A and code understanding",
      "Change impact analysis system",
      "Interactive file explorer & developer dashboard",
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "AI APIs",
    ],
    github: "https://github.com/Ragamaie-Nagineni/DeVLens",
    images: [],
  },

  {
    id: "water-pump-digital-twin",
    category: "IoT Digital Twin & Predictive ML",
    title: "Industrial Water Pump Digital Twin & Predictive Maintenance (OPC-UA)",
    shortDescription:
      "End-to-end cyber-physical Digital Twin streaming Arduino Uno R4 telemetry over MQTT with physics-informed Random Forest diagnostics and OPC-UA SCADA integration.",
    detailedDescription: `
An end-to-end cyber-physical Digital Twin system for industrial water pump
monitoring. Historical or live sensor telemetry streams over USB Serial to
an Arduino Uno R4 WiFi edge gateway, which actuates alert LEDs and
publishes structured JSON telemetry over MQTT.

The Digital Twin core engine consumes MQTT streams, computes physics-informed
features (thermal gradient, hydraulic shaft power, mechanical overstrain),
runs multi-stage Random Forest diagnostics and Remaining Useful Life (RUL)
regression, persists logs in SQLite, and exposes live nodes via an active
OPC-UA server for SCADA integration.
    `,
    features: [
      "Arduino Uno R4 WiFi edge gateway with serial-to-MQTT telemetry",
      "Physics-informed feature engineering (thermal gradient, shaft power, overstrain)",
      "Binary fault detection & multi-class failure mode Random Forest classifiers",
      "Remaining Useful Life (RUL) regression with EMA smoothing",
      "Live OPC-UA server (asyncua) & SQLite persistent logging",
    ],
    tech: [
      "Python",
      "Arduino Uno R4",
      "MQTT",
      "Scikit-learn",
      "OPC-UA",
      "SQLite",
    ],
    github: "https://github.com/Ragamaie-Nagineni/water-pump-digital-twin-opcua",
    images: [],
  },

  {
    id: "drakz",
    category: "Full-Stack & FinTech AI",
    title: "DRAKZ – Modular Financial Ecosystem & AI Advisory Platform",
    shortDescription:
      "Full-stack financial management platform combining asset, insurance, property, and expense tracking with AI-driven advisory and advisor dashboards.",
    detailedDescription: `
DRAKZ is a modular full-stack personal finance ecosystem offering centralized
tracking for investments, insurance policies, real estate properties, and
everyday expenses alongside real-time market insights.

It includes an AI-powered financial advisory chatbot, JWT-based authentication,
an Advisor Hub for expert consultations, and client reporting pages with
searchable analytics and branded PDF exports.
    `,
    features: [
      "AI-powered financial chatbot & personalized planning recommendations",
      "Investment, insurance, property & expense analytics dashboards",
      "Advisor Hub with profile management & searchable client reports",
      "Client financial report PDF export",
      "JWT authentication & modular REST backend",
    ],
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
      "JWT",
      "Docker",
    ],
    github: "https://github.com/Krishna-ctrl1/DRAKZ-1",
    images: [],
  },

  {
    id: "iot-fog-cloud-scheduler",
    category: "Cloud & Edge Optimization",
    title:
      "Energy & Network-Aware Task Offloading in 5G Vehicular Edge Computing (MOAOA / iFogSim)",
    shortDescription:
      "Simulation-based implementation of energy-aware task offloading and network-aware scheduling in 5G Vehicular Edge and IoT-Fog-Cloud environments.",
    detailedDescription: `
This project focuses on optimizing task offloading and resource scheduling
across 5G Vehicular Edge and IoT-Fog-Cloud architectures using iFogSim
and multi-objective optimization (MOAOA).

The system evaluates energy-aware task offloading and network-aware cloud
scheduling policies to minimize end-to-end latency, improve energy
efficiency, and balance distributed edge/cloud utilization.
    `,
    features: [
      "Energy-aware task offloading in 5G vehicular edge networks",
      "Network-aware cloud & fog scheduling",
      "Multi-objective optimization (MOAOA)",
      "Simulation & benchmarking using iFogSim",
      "Latency and resource utilization metrics",
    ],
    tech: ["Java", "iFogSim", "5G Edge Computing", "Cloud Computing", "IoT"],
    github:
      "https://github.com/Ragamaie-Nagineni/Energy-and-Network-Aware-Task-Offloading-in-5G-Vehicular-Edge-Computing-Using-MOAOA.",
    images: [],
  },

  {
    id: "uav-isac-optimization",
    category: "Optimization & Wireless Systems",
    title: "UAV-ISAC Optimization",
    shortDescription:
      "UAV-assisted ISAC optimization system using fairness-constrained scheduling and Pareto optimization.",
    detailedDescription: `
This project implements a UAV-assisted Integrated Sensing and
Communications (ISAC) optimization framework for next-generation
wireless communication systems.

The system applies fairness-constrained scheduling and multi-objective
Pareto optimization techniques to improve communication quality,
resource allocation, and sensing efficiency in IoT-assisted UAV networks.

The project focuses on balancing communication performance and
power optimization while ensuring fairness among users.
    `,
    features: [
      "Pareto optimization",
      "Fairness-constrained scheduling",
      "Wireless communication optimization",
      "IoT-assisted UAV systems",
      "Multi-objective resource allocation",
    ],
    tech: ["Python", "Optimization", "IoT", "Wireless Networks"],
    github: "https://github.com/Ragamaie-Nagineni/UAV-ISAC-Optimization",
    images: [],
  },

  {
    id: "hybrid-secure-cloud-storage",
    category: "Cloud Security & Cryptography",
    title:
      "Hybrid Secure Cloud Storage using AES Hybrid Symmetric Encryption and AWS Integration",
    shortDescription:
      "Secure cloud storage platform using AES encryption with AWS-based storage integration.",
    detailedDescription: `
This project is a hybrid cloud storage security system designed to
provide encrypted file storage using AES-based symmetric encryption
combined with AWS cloud services.

The system ensures secure upload, storage, and retrieval of files while
maintaining data confidentiality and integrity. AWS integration enables
scalable and reliable cloud storage infrastructure.

The project demonstrates practical implementation of encryption
algorithms, cloud security concepts, and secure data management systems.
    `,
    features: [
      "AES-based file encryption",
      "Secure cloud storage",
      "AWS integration",
      "Protected file upload and retrieval",
      "Cloud security implementation",
    ],
    tech: ["JavaScript", "AWS", "AES Encryption", "Cloud Security"],
    github:
      "https://github.com/Ragamaie-Nagineni/Hybrid-Secure-Cloud-Storage-using-AES--hybrid-Symmetric-Encryption-and-AWS-Integration",
    images: [],
  },

  {
    id: "macpcs",
    category: "Algorithms & Optimization",
    title: "Improved Multirace Ant Colony Parallel Chaos Search",
    shortDescription:
      "Enhanced Ant Colony Optimization algorithm with parallel chaos search for intelligent path planning.",
    detailedDescription: `
This project improves the traditional Ant Colony Optimization (ACO)
algorithm by integrating Multi-Race Parallel Chaos Search techniques
for enhanced exploration and convergence efficiency.

The system is designed for intelligent path planning and optimization
problems where traditional search methods may suffer from premature
convergence or local optima trapping.

The project evaluates algorithm performance through experimentation,
optimization benchmarks, and path-planning simulations.
    `,
    features: [
      "Parallel chaos search",
      "ACO enhancement",
      "Path optimization",
      "Optimization experimentation",
      "Performance comparison",
    ],
    tech: ["Python", "ACO", "Optimization", "Algorithms"],
    github:
      "https://github.com/Ragamaie-Nagineni/improved-Multirace_AntColony_ParallelChoas_Search",
    images: [
      {
        src: "projects/ant-colony/path-improved.png",
        alt: "Improved Ant Colony path optimization visualization",
      },
    ],
  },

  {
    id: "netflix-stock",
    category: "Machine Learning & Analytics",
    title: "Netflix Stock Predictor",
    shortDescription:
      "Machine learning project for long-term Netflix stock analysis and prediction.",
    detailedDescription: `
This project analyzes more than 20 years of Netflix stock market data
using machine learning and data visualization techniques.

Different regression algorithms including Linear Regression,
Random Forest Regression, and Support Vector Regression were compared
using evaluation metrics such as Mean Squared Error and R² score.

The project demonstrates practical applications of predictive analytics,
feature engineering, data preprocessing, and financial trend analysis.
    `,
    features: [
      "Historical stock trend analysis",
      "Regression model comparison",
      "Data visualization",
      "Machine learning forecasting",
      "Model evaluation using MSE and R²",
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
    github: "https://github.com/Ragamaie-Nagineni/Netflix-Stock-Predictor",
    images: [],
  },

  {
    id: "agricultural-yield-prediction",
    category: "Machine Learning & Data Science",
    title: "Agricultural Yield Prediction Analysis",
    shortDescription:
      "Machine learning-based agricultural yield prediction and analysis platform.",
    detailedDescription: `
This project focuses on predicting agricultural crop yields using
machine learning algorithms and historical agricultural datasets.

The system analyzes environmental and agricultural factors such as
rainfall, temperature, soil conditions, and seasonal trends to predict
crop productivity.

The project demonstrates data preprocessing, predictive analytics,
visualization, and the application of AI in smart agriculture systems.
    `,
    features: [
      "Crop yield prediction",
      "Agricultural data analysis",
      "Machine learning forecasting",
      "Visualization of agricultural trends",
      "Smart farming insights",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "Pandas",
      "Scikit-learn",
      "Data Analysis",
    ],
    github:
      "https://github.com/Ragamaie-Nagineni/agricultural-yield-prediction-analysis",
    images: [],
  },
];

export default projects;
