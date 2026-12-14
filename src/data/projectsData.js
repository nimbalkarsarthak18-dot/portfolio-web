export const projectsData = [
  {
    id: '01',
    title: 'STUDENT SCORE PREDICTION',
    category: 'Machine Learning',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Joblib'],
    models: ['Linear Regression', 'Decision Tree', 'Random Forest'],
    shortDesc: 'Machine learning system for predicting student scores using preprocessing, EDA, feature engineering, regression models and evaluation.',
    fullDesc: 'End-to-end predictive analytics pipeline designed to model and forecast student academic performance. Employs comprehensive data preprocessing, outlier detection, correlation analysis, and hyperparameter-tuned regression algorithms to identify critical performance drivers.',
    architecture: 'Input Features → Data Cleaning & Imputation → Feature Scaling → Model Ensemble (Linear Regression / Decision Tree / Random Forest) → Joblib Serialization',
    metrics: [
      { label: 'Evaluation Metric', value: 'R² Score & RMSE' },
      { label: 'Primary Algorithm', value: 'Random Forest Regressor' },
      { label: 'Pipeline State', value: 'Serialized via Joblib' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/student-score-prediction',
    isRealRepoPlaceholder: true,
    highlight: 'Ensemble Regression Pipeline',
    status: 'COMPLETED'
  },
  {
    id: '02',
    title: 'EMPLOYEE SALARY PREDICTION',
    category: 'Machine Learning',
    tech: ['Python', 'Pandas', 'Scikit-learn'],
    models: ['Polynomial Regression', 'Ridge Regression', 'Random Forest'],
    shortDesc: 'Regression-based compensation analytics engine evaluating experience curves, skill tiers, and market data.',
    fullDesc: 'Predictive compensation architecture evaluating salary trends based on multi-variate professional attributes. Utilizes rigorous feature encoding and regularized regression to prevent overfitting across non-linear compensation brackets.',
    architecture: 'Raw Candidate Data → One-Hot Encoding → Standard Scaler → Cross-Validation Tuning → Model Inference',
    metrics: [
      { label: 'Objective', value: 'Continuous Valuation' },
      { label: 'Feature Types', value: 'Numerical + Categorical' },
      { label: 'Evaluation', value: 'Mean Absolute Error' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/employee-salary-prediction',
    isRealRepoPlaceholder: true,
    highlight: 'Compensation Forecasting',
    status: 'COMPLETED'
  },
  {
    id: '03',
    title: 'CUSTOMER CHURN PREDICTION',
    category: 'Machine Learning',
    tech: ['Python', 'Classification', 'Scikit-learn'],
    models: ['Logistic Regression', 'Random Forest Classifier'],
    shortDesc: 'Predictive customer retention model identifying churn risks through behavioural signals and classification pipelines.',
    fullDesc: 'Binary classification pipeline that processes telecom/subscription customer behavioral records. Highlights early churn signals, identifies at-risk accounts, and produces actionable probability scores for retention strategy.',
    architecture: 'Customer Telemetry → Class Imbalance Handling → Feature Importance → Binary Classifier → Risk Probability Output',
    metrics: [
      { label: 'Target', value: 'Binary Churn Flag' },
      { label: 'Primary Metric', value: 'ROC-AUC & Precision' },
      { label: 'Key Strategy', value: 'Threshold Calibration' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/customer-churn-prediction',
    isRealRepoPlaceholder: true,
    highlight: 'Retention Analytics',
    status: 'COMPLETED'
  },
  {
    id: '04',
    title: 'SALES DATA ANALYSIS',
    category: 'Data Analytics',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    models: ['Exploratory Data Analysis', 'Statistical Inference'],
    shortDesc: 'Comprehensive exploratory data analysis uncovering sales velocity, seasonality trends, product category performances, and visual telemetry.',
    fullDesc: 'Deep analytical exploration of multi-year sales transaction logs. Identifies seasonal demand cycles, gross margin distributions by region, customer cohort velocity, and high-margin product categories through high-fidelity visual telemetry.',
    architecture: 'Transactional Data → Timestamp Extraction → Aggregation & Pivot → Seaborn Statistical Plotting → Executive Insights',
    metrics: [
      { label: 'Analysis Depth', value: 'Multi-year Historical' },
      { label: 'Visual Engine', value: 'Matplotlib & Seaborn' },
      { label: 'Core Insight', value: 'Seasonality & Margin Shifts' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/sales-data-analysis',
    isRealRepoPlaceholder: true,
    highlight: 'Visual Data Intelligence',
    status: 'COMPLETED'
  },
  {
    id: '05',
    title: 'HOUSE PRICE PREDICTION',
    category: 'Machine Learning',
    tech: ['Python', 'Regression', 'Random Forest'],
    models: ['Random Forest Regressor', 'Linear Regression'],
    shortDesc: 'Real estate valuation engine incorporating spatial features, square footage, and neighborhood metrics with ensemble regression.',
    fullDesc: 'Valuation modeling engine designed to handle multi-collinear housing market variables. Applies log transformations, geo-spatial coordinate clustering, and ensemble tree modeling to predict residential prices accurately.',
    architecture: 'Housing Dataset → Log Transform on Skewed Targets → Geospatial Feature Encoding → Random Forest Ensemble',
    metrics: [
      { label: 'Model Family', value: 'Tree-based Ensemble' },
      { label: 'Target Metric', value: 'RMSE / Adjusted R²' },
      { label: 'Feature Count', value: 'Multi-attribute Housing Attributes' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/house-price-prediction',
    isRealRepoPlaceholder: true,
    highlight: 'Spatial Real Estate Modeling',
    status: 'COMPLETED'
  },
  {
    id: '06',
    title: 'CUSTOMER SEGMENTATION',
    category: 'Data Analytics',
    tech: ['Python', 'K-Means', 'Data Analysis'],
    models: ['K-Means Clustering', 'Elbow Method', 'Silhouette Analysis'],
    shortDesc: 'Unsupervised clustering pipeline grouping high-value customer cohorts by purchasing patterns and frequency.',
    fullDesc: 'Machine learning segmentation engine utilizing unsupervised K-Means clustering. Analyzes Recency, Frequency, and Monetary (RFM) characteristics to separate distinct customer personas for targeted marketing optimization.',
    architecture: 'Customer Transaction Log → RFM Calculation → Feature Normalization → Optimal K Selection (Elbow Curve) → Persona Profiling',
    metrics: [
      { label: 'Algorithm', value: 'K-Means Clustering' },
      { label: 'Optimization', value: 'Silhouette Coefficient' },
      { label: 'Output', value: 'Behavioral Persona Matrix' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/customer-segmentation',
    isRealRepoPlaceholder: true,
    highlight: 'Unsupervised Persona Clustering',
    status: 'COMPLETED'
  },
  {
    id: '07',
    title: 'LOAN APPROVAL PREDICTION',
    category: 'Machine Learning',
    tech: ['Python', 'Classification', 'Logistic Regression'],
    models: ['Logistic Regression', 'Decision Tree Classifier'],
    shortDesc: 'Financial risk classification model analyzing applicant credit history, income ratios, and default probabilities.',
    fullDesc: 'Automated credit risk assessment framework that predicts loan approval decisions. Cleans missing banking records, standardizes applicant and co-applicant income variables, and outputs transparent classification decisions.',
    architecture: 'Credit Applicant Records → Missing Value Imputation → Normalization → Logistic Regression Classifier → Risk Classification',
    metrics: [
      { label: 'Domain', value: 'Credit Risk Scoring' },
      { label: 'Model', value: 'Logistic Regression' },
      { label: 'Output', value: 'Approval / Denial Prediction' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/loan-approval-prediction',
    isRealRepoPlaceholder: true,
    highlight: 'Credit Risk Classification',
    status: 'COMPLETED'
  },
  {
    id: '08',
    title: 'THERMAL CAMERA RESCUE ROBOT',
    category: 'IoT & Robotics',
    tech: ['ESP32', 'MLX90640', 'Raspberry Pi', 'IoT', 'Robotics'],
    models: ['Hardware Control', 'Thermal Matrix Processing', 'Edge Web Server'],
    shortDesc: 'Autonomous and teleoperated search-and-rescue rover streaming a 32x24 thermal heat matrix via ESP32 to a Raspberry Pi server with real-time obstacle avoidance.',
    fullDesc: 'Advanced cyber-physical rover engineered for emergency search-and-rescue missions in hazardous, low-visibility, or high-smoke disaster scenarios. Combines an MLX90640 Far-Infrared sensor array, dual-mode autonomous ultrasonic obstacle avoidance, and Wi-Fi teleoperation.',
    architecture: 'MLX90640 Thermal Array → ESP32 Edge Processor → Wi-Fi UDP/HTTP Stream → Raspberry Pi Central Dashboard → Client Web HUD',
    metrics: [
      { label: 'Thermal Grid', value: '32 × 24 (768 Pixels)' },
      { label: 'Edge Controllers', value: 'ESP32 + Raspberry Pi' },
      { label: 'Drive System', value: 'L298N + 4 DC Motors' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/thermal-camera-rescue-robot',
    isRealRepoPlaceholder: true,
    highlight: 'Flagship Cyber-Physical System',
    status: 'PROTOTYPE ACTIVE'
  },
  {
    id: '09',
    title: 'SMART AGRICULTURE IoT',
    category: 'IoT & Robotics',
    tech: ['ESP32', 'DHT11', 'Soil Moisture', 'Relay', 'Motor'],
    models: ['Closed-Loop Feedback Control', 'Sensor Telemetry'],
    shortDesc: 'Closed-loop automated agricultural environment monitoring temperature, humidity, and soil moisture to trigger intelligent water irrigation.',
    fullDesc: 'Autonomous precision irrigation and micro-climate management unit. Reads continuous volumetric soil moisture and atmospheric DHT11 data to control submersible relay-driven water pumps and maintain optimal agronomic moisture thresholds.',
    architecture: 'DHT11 + Capacitive Soil Sensor → ESP32 ADC & GPIO → State-Machine Threshold Logic → Relay Trigger → Submersible Motor',
    metrics: [
      { label: 'Sensors', value: 'DHT11 + Soil Moisture' },
      { label: 'Actuation', value: 'Relay + DC Water Motor' },
      { label: 'Operation', value: '24/7 Autonomous Threshold Loop' }
    ],
    githubUrl: 'https://github.com/nimbalkarsarthak18-dot/smart-agriculture-iot',
    isRealRepoPlaceholder: true,
    highlight: 'Autonomous Closed-Loop IoT',
    status: 'COMPLETED'
  }
,
  {
    id: '10', title: 'SMART POLYHOUSE AUTOMATION', category: 'IoT & Robotics',
    tech: ["ESP32","DHT11","Soil Moisture","Servo","Water Pump","Exhaust Fan"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Automated polyhouse model for monitoring temperature, humidity and soil moisture with controlled irrigation, ventilation and roof movement.',
    fullDesc: 'Automated polyhouse model for monitoring temperature, humidity and soil moisture with controlled irrigation, ventilation and roof movement. The portfolio identifies this entry as model / prototype and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'MODEL / PROTOTYPE' }, { label: 'Domain', value: 'IoT & Robotics' }],
    highlight: 'MODEL / PROTOTYPE', status: 'MODEL / PROTOTYPE'
  },
  {
    id: '11', title: 'SMART SHOPPING CART', category: 'IoT & Robotics',
    tech: ["IoT","Sensors","Embedded Systems","Web Dashboard"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Research concept for a connected shopping cart with item interaction, live totals and a streamlined checkout workflow.',
    fullDesc: 'Research concept for a connected shopping cart with item interaction, live totals and a streamlined checkout workflow. The portfolio identifies this entry as research concept and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'RESEARCH CONCEPT' }, { label: 'Domain', value: 'IoT & Robotics' }],
    highlight: 'RESEARCH CONCEPT', status: 'RESEARCH CONCEPT'
  },
  {
    id: '12', title: 'RAIN-SENSING SMART ROOF', category: 'IoT & Robotics',
    tech: ["Rain Sensor","Servo Motor","Microcontroller","SolidWorks"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Curved roof mechanism concept that responds to rain-sensor input through a controlled actuator.',
    fullDesc: 'Curved roof mechanism concept that responds to rain-sensor input through a controlled actuator. The portfolio identifies this entry as design / prototype and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'DESIGN / PROTOTYPE' }, { label: 'Domain', value: 'IoT & Robotics' }],
    highlight: 'DESIGN / PROTOTYPE', status: 'DESIGN / PROTOTYPE'
  },
  {
    id: '13', title: 'AUTOMATED JAR WASHING MACHINE', category: 'IoT & Robotics',
    tech: ["230V AC Supply","Motor Control","Brush Mechanism","Mechanical Design"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: '20-litre water-jar washing machine concept using a central rotating brush; includes speed, torque and drive-system sizing.',
    fullDesc: '20-litre water-jar washing machine concept using a central rotating brush; includes speed, torque and drive-system sizing. The portfolio identifies this entry as mechanical prototype and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'MECHANICAL PROTOTYPE' }, { label: 'Domain', value: 'IoT & Robotics' }],
    highlight: 'MECHANICAL PROTOTYPE', status: 'MECHANICAL PROTOTYPE'
  },
  {
    id: '14', title: 'AERORESCUE AI SEARCH DRONE', category: 'Robotics',
    tech: ["RGB Camera","YOLO","Face Matching","Waypoint Search","MATLAB"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'AI-assisted missing-person search drone concept using an RGB camera only, with computer-vision detection and waypoint-based search planning.',
    fullDesc: 'AI-assisted missing-person search drone concept using an RGB camera only, with computer-vision detection and waypoint-based search planning. The portfolio identifies this entry as competition concept and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'COMPETITION CONCEPT' }, { label: 'Domain', value: 'Robotics' }],
    highlight: 'COMPETITION CONCEPT', status: 'COMPETITION CONCEPT'
  },
  {
    id: '15', title: 'SMART ASSISTIVE STICK', category: 'Robotics',
    tech: ["ESP32-CAM","Ultrasonic Sensor","Embedded Vision"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Assistive mobility prototype concept combining proximity sensing and camera-based object awareness.',
    fullDesc: 'Assistive mobility prototype concept combining proximity sensing and camera-based object awareness. The portfolio identifies this entry as project prototype and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'PROJECT PROTOTYPE' }, { label: 'Domain', value: 'Robotics' }],
    highlight: 'PROJECT PROTOTYPE', status: 'PROJECT PROTOTYPE'
  },
  {
    id: '16', title: 'AUTONOMOUS OBSTACLE-AVOIDING ROVER', category: 'Robotics',
    tech: ["ESP32","Ultrasonic Sensor","L298N","DC Motors"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Mobile rover platform exploring sensor-based obstacle avoidance and manual or autonomous driving modes.',
    fullDesc: 'Mobile rover platform exploring sensor-based obstacle avoidance and manual or autonomous driving modes. The portfolio identifies this entry as project development and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'PROJECT DEVELOPMENT' }, { label: 'Domain', value: 'Robotics' }],
    highlight: 'PROJECT DEVELOPMENT', status: 'PROJECT DEVELOPMENT'
  },
  {
    id: '17', title: 'STUDENT SCORE PREDICTION — AWS', category: 'AWS',
    tech: ["Amazon S3","Python","Scikit-learn","Joblib","Web Application"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Web application for student-score predictions using a trained model stored in Amazon S3.',
    fullDesc: 'Web application for student-score predictions using a trained model stored in Amazon S3. The portfolio identifies this entry as aws deployment and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'AWS DEPLOYMENT' }, { label: 'Domain', value: 'AWS' }],
    highlight: 'AWS DEPLOYMENT', status: 'AWS DEPLOYMENT'
  },
  {
    id: '18', title: 'NETWORK SECURITY MONITORING TOOL', category: 'Cybersecurity',
    tech: ["Python","TCP Sockets","CSV","Input Validation"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Defensive monitoring tool for localhost or authorized private lab hosts, with limited TCP checks and CSV reporting.',
    fullDesc: 'Defensive monitoring tool for localhost or authorized private lab hosts, with limited TCP checks and CSV reporting. The portfolio identifies this entry as repository available and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'REPOSITORY AVAILABLE' }, { label: 'Domain', value: 'Cybersecurity' }],
    highlight: 'REPOSITORY AVAILABLE', status: 'REPOSITORY AVAILABLE'
  },
  {
    id: '19', title: 'SECURE MQTT IOT MONITORING', category: 'Cybersecurity',
    tech: ["MQTT","ESP32","Authentication","IoT Security"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Security design concept covering broker access, device authentication and telemetry integrity for connected devices.',
    fullDesc: 'Security design concept covering broker access, device authentication and telemetry integrity for connected devices. The portfolio identifies this entry as research concept and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'RESEARCH CONCEPT' }, { label: 'Domain', value: 'Cybersecurity' }],
    highlight: 'RESEARCH CONCEPT', status: 'RESEARCH CONCEPT'
  },
  {
    id: '20', title: 'GENERATIVE AI KNOWLEDGE ASSISTANT', category: 'Generative AI',
    tech: ["Python","LLMs","Embeddings","RAG","LangChain"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Learning concept for a retrieval-augmented assistant that answers questions from a controlled document collection.',
    fullDesc: 'Learning concept for a retrieval-augmented assistant that answers questions from a controlled document collection. The portfolio identifies this entry as learning concept and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'LEARNING CONCEPT' }, { label: 'Domain', value: 'Generative AI' }],
    highlight: 'LEARNING CONCEPT', status: 'LEARNING CONCEPT'
  },
  {
    id: '21', title: 'IMPROVED FLANGE COUPLING ASSEMBLY', category: 'Mechanical Design',
    tech: ["SolidWorks","AutoCAD","Mechanical Design","Stress Analysis"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Mechanical design project focused on structural improvement of an existing flange-coupling assembly, including drawing and design documentation.',
    fullDesc: 'Mechanical design project focused on structural improvement of an existing flange-coupling assembly, including drawing and design documentation. The portfolio identifies this entry as academic design project and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'ACADEMIC DESIGN PROJECT' }, { label: 'Domain', value: 'Mechanical Design' }],
    highlight: 'ACADEMIC DESIGN PROJECT', status: 'ACADEMIC DESIGN PROJECT'
  },
  {
    id: '22', title: 'HELICAL AUGER / SCREW SHAFT', category: 'Mechanical Design',
    tech: ["SolidWorks","3D CAD","Mechanical Design"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Parametric screw-shaft model with a 171 mm overall length, 10 mm main shaft and 40 mm maximum outside diameter.',
    fullDesc: 'Parametric screw-shaft model with a 171 mm overall length, 10 mm main shaft and 40 mm maximum outside diameter. The portfolio identifies this entry as cad model and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'CAD MODEL' }, { label: 'Domain', value: 'Mechanical Design' }],
    highlight: 'CAD MODEL', status: 'CAD MODEL'
  },
  {
    id: '23', title: 'TAILSTOCK ASSEMBLY DRAWING', category: 'Mechanical Design',
    tech: ["AutoCAD","Assembly Drawing","A1 Sheet"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Mechanical assembly drawing exercise for a lathe tailstock, prepared as a technical drawing.',
    fullDesc: 'Mechanical assembly drawing exercise for a lathe tailstock, prepared as a technical drawing. The portfolio identifies this entry as cad / academic and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'CAD / ACADEMIC' }, { label: 'Domain', value: 'Mechanical Design' }],
    highlight: 'CAD / ACADEMIC', status: 'CAD / ACADEMIC'
  },
  {
    id: '24', title: 'RENEWABLE ENERGY SYSTEM WEBSITE', category: 'Engineering Projects',
    tech: ["HTML","CSS","JavaScript","Web Design"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Academic website and report project presenting a renewable-energy system and its working principles.',
    fullDesc: 'Academic website and report project presenting a renewable-energy system and its working principles. The portfolio identifies this entry as academic project and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'ACADEMIC PROJECT' }, { label: 'Domain', value: 'Engineering Projects' }],
    highlight: 'ACADEMIC PROJECT', status: 'ACADEMIC PROJECT'
  },
  {
    id: '25', title: 'ENERGY STORAGE: BATTERIES & SUPERCAPACITORS', category: 'Engineering Projects',
    tech: ["Battery Technology","Supercapacitors","Energy Systems"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Presentation project comparing battery and supercapacitor energy-storage principles and applications.',
    fullDesc: 'Presentation project comparing battery and supercapacitor energy-storage principles and applications. The portfolio identifies this entry as academic presentation and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'ACADEMIC PRESENTATION' }, { label: 'Domain', value: 'Engineering Projects' }],
    highlight: 'ACADEMIC PRESENTATION', status: 'ACADEMIC PRESENTATION'
  },
  {
    id: '26', title: 'IMPACT OF GST ON MATERIAL COST & INFLATION', category: 'Engineering Projects',
    tech: ["Research","Cost Analysis","Economics"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Academic report and presentation examining GST effects on material cost and inflation in India.',
    fullDesc: 'Academic report and presentation examining GST effects on material cost and inflation in India. The portfolio identifies this entry as academic report and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'ACADEMIC REPORT' }, { label: 'Domain', value: 'Engineering Projects' }],
    highlight: 'ACADEMIC REPORT', status: 'ACADEMIC REPORT'
  },
  {
    id: '27', title: 'MEDICAL LASERS IN RURAL HEALTH CENTRES', category: 'Engineering Projects',
    tech: ["Medical Lasers","Healthcare Engineering","Presentation"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Academic presentation exploring applications of medical lasers in rural health-centre settings.',
    fullDesc: 'Academic presentation exploring applications of medical lasers in rural health-centre settings. The portfolio identifies this entry as academic presentation and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'ACADEMIC PRESENTATION' }, { label: 'Domain', value: 'Engineering Projects' }],
    highlight: 'ACADEMIC PRESENTATION', status: 'ACADEMIC PRESENTATION'
  },
  {
    id: '28', title: 'STEAM PRESSURE SELECTION & ANALYSIS', category: 'Engineering Projects',
    tech: ["Steam Tables","Thermodynamics","Enthalpy","Boiler Systems"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Engineering study involving steam-pressure selection, saturated and superheated steam properties, and heat-duty calculations.',
    fullDesc: 'Engineering study involving steam-pressure selection, saturated and superheated steam properties, and heat-duty calculations. The portfolio identifies this entry as academic engineering study and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'ACADEMIC ENGINEERING STUDY' }, { label: 'Domain', value: 'Engineering Projects' }],
    highlight: 'ACADEMIC ENGINEERING STUDY', status: 'ACADEMIC ENGINEERING STUDY'
  },
  {
    id: '29', title: 'THERMAL CAMERA RESCUE ROBOT DASHBOARD', category: 'Robotics',
    tech: ["ESP32","MLX90640","Raspberry Pi","Web Dashboard","Ultrasonic"], models: ['System Design', 'Implementation / Evaluation'],
    shortDesc: 'Dashboard and control-system work for a rescue rover, including thermal telemetry, obstacle information and manual or autonomous operation.',
    fullDesc: 'Dashboard and control-system work for a rescue rover, including thermal telemetry, obstacle information and manual or autonomous operation. The portfolio identifies this entry as project prototype and does not claim a public repository unless one is linked.',
    architecture: 'Requirements → Design → Implementation / Model → Testing / Documentation',
    metrics: [{ label: 'Project Type', value: 'PROJECT PROTOTYPE' }, { label: 'Domain', value: 'Robotics' }],
    highlight: 'PROJECT PROTOTYPE', status: 'PROJECT PROTOTYPE'
  }
,
  {
    id: '30', title: 'GENERATIVE AI DOCUMENT ASSISTANT', category: 'Generative AI',
    tech: ['Python', 'LLMs', 'Embeddings', 'RAG', 'LangChain'],
    models: ['Document Chunking', 'Vector Retrieval', 'LLM Response Generation'],
    shortDesc: 'Learning concept for a retrieval-augmented assistant that answers questions from a controlled document collection.',
    fullDesc: 'A generative-AI learning concept exploring document ingestion, chunking, embeddings and retrieval-augmented responses. Listed as a concept rather than a completed public deployment.',
    architecture: 'Documents → Chunking → Embeddings → Vector Retrieval → LLM Response',
    metrics: [{ label: 'Project Type', value: 'LEARNING CONCEPT' }, { label: 'Domain', value: 'Generative AI' }],
    highlight: 'Retrieval-Augmented Generation', status: 'LEARNING CONCEPT'
  }
];
