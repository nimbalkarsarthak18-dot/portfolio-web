export const projectCategories = ['ALL', 'MACHINE LEARNING', 'IoT', 'ROBOTICS', 'AWS', 'CYBERSECURITY'];

export const projects = [
  {id:'ml-01',category:'MACHINE LEARNING',title:'Student Score Prediction',summary:'Predict academic performance with a Python data pipeline and regression models.',stack:'Python · Pandas · Scikit-learn · Joblib',status:'GITHUB REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/student-score-predictions',kind:'REPOSITORY',visual:'score'},
  {id:'ml-02',category:'MACHINE LEARNING',title:'Employee Salary Prediction',summary:'Estimate salary from experience, education, role and other structured features.',stack:'Python · Pandas · Scikit-learn · Regression',status:'GITHUB REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/employee-salary-prediction',kind:'REPOSITORY',visual:'salary'},
  {id:'ml-03',category:'MACHINE LEARNING',title:'Customer Churn Prediction',summary:'Explore customer churn signals and build a classification workflow for retention analysis.',stack:'Python · EDA · Classification · Scikit-learn',status:'GITHUB REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/customer-churn-prediction',kind:'REPOSITORY',visual:'churn'},
  {id:'ml-04',category:'MACHINE LEARNING',title:'House Price Prediction',summary:'Model property prices from structured housing attributes using regression techniques.',stack:'Python · EDA · Regression · Scikit-learn',status:'GITHUB REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/house-price-prediction',kind:'REPOSITORY',visual:'house'},
  {id:'ml-05',category:'MACHINE LEARNING',title:'Loan Approval Prediction',summary:'Build a classification workflow around applicant features and loan approval outcomes.',stack:'Python · Data Preprocessing · Classification',status:'GITHUB REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/loan-approval-prediction',kind:'REPOSITORY',visual:'loan'},

  {id:'iot-01',category:'IoT',title:'Smart Polyhouse Automation',summary:'Monitor temperature, humidity and soil moisture; automate irrigation, ventilation and roof movement.',stack:'ESP32 · DHT11 · Soil Sensor · Pump · Fan · Servo',status:'PROJECT WORK / PROTOTYPE',kind:'PROJECT',visual:'polyhouse'},
  {id:'iot-02',category:'IoT',title:'Smart Irrigation System',summary:'Use soil-moisture feedback to control a water pump and expose sensor readings on a live dashboard.',stack:'ESP32 · Arduino · MQTT · Relay · Web Dashboard',status:'PROJECT WORK / PROTOTYPE',kind:'PROJECT',visual:'irrigation'},
  {id:'iot-03',category:'IoT',title:'Smart Shopping Cart',summary:'A connected cart concept combining item interaction, live totals and a smart checkout workflow.',stack:'Embedded Systems · Sensors · IoT Dashboard',status:'RESEARCH / CONCEPT',kind:'CONCEPT',visual:'cart'},
  {id:'iot-04',category:'IoT',title:'Rain-Sensing Smart Roof',summary:'A curved roof mechanism that responds to rain-sensor input through a controlled actuator.',stack:'Rain Sensor · Microcontroller · Servo · CAD',status:'DESIGN / PROTOTYPE',kind:'PROJECT',visual:'roof'},
  {id:'iot-05',category:'IoT',title:'Connected Jar Washing Machine',summary:'Explore a motor-driven brush mechanism with speed, torque and control considerations for 20-litre jars.',stack:'Motor Control · Mechanical Design · Automation',status:'MECHANICAL / AUTOMATION PROJECT',kind:'PROJECT',visual:'washer'},

  {id:'rb-01',category:'ROBOTICS',title:'Thermal Camera Rescue Robot',summary:'A search-and-rescue rover concept with thermal sensing, obstacle avoidance and manual/autonomous control.',stack:'ESP32 · MLX90640 · Raspberry Pi · Ultrasonic · L298N',status:'PROJECT WORK / PROTOTYPE',kind:'PROJECT',visual:'rescue'},
  {id:'rb-02',category:'ROBOTICS',title:'AeroRescue AI Search Drone',summary:'RGB-camera-only missing-person detection concept using computer vision and waypoint-based search.',stack:'RGB Camera · YOLO · Face Matching · GPS Concepts',status:'COMPETITION CONCEPT',kind:'CONCEPT',visual:'drone'},
  {id:'rb-03',category:'ROBOTICS',title:'Smart Assistive Stick',summary:'An assistive mobility concept using proximity sensing and an ESP32-CAM vision module.',stack:'ESP32-CAM · Ultrasonic · Embedded Vision',status:'PROJECT WORK / PROTOTYPE',kind:'PROJECT',visual:'stick'},
  {id:'rb-04',category:'ROBOTICS',title:'Autonomous Obstacle-Avoiding Rover',summary:'A mobile robot platform exploring sensor-based navigation and manual/automatic driving modes.',stack:'ESP32 · Ultrasonic · Motor Driver · PWM',status:'DESIGN / DEVELOPMENT',kind:'PROJECT',visual:'rover'},
  {id:'rb-05',category:'ROBOTICS',title:'Vision-Guided Pick-and-Place Concept',summary:'A proposed compact robotic manipulator workflow for object detection, positioning and controlled movement.',stack:'Computer Vision · Servo Actuation · Robotics',status:'RESEARCH / CONCEPT',kind:'CONCEPT',visual:'arm'},

  {id:'aws-01',category:'AWS',title:'Student Score Prediction on AWS',summary:'Student score prediction web application using a trained model stored in Amazon S3.',stack:'AWS S3 · Python · Scikit-learn · Web App',status:'AWS PROJECT / REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/student-score-predictions',kind:'REPOSITORY',visual:'cloud'},
  {id:'aws-02',category:'AWS',title:'S3 Model Artifact Pipeline',summary:'A cloud workflow concept for storing, versioning and retrieving serialized ML model artifacts.',stack:'Amazon S3 · Joblib · Python · IAM Concepts',status:'CLOUD WORKFLOW CONCEPT',kind:'CONCEPT',visual:'pipeline'},
  {id:'aws-03',category:'AWS',title:'Serverless ML Inference API',summary:'Proposed API architecture for receiving features, loading a model artifact and returning predictions.',stack:'AWS Lambda · API Gateway · S3 · Python',status:'ARCHITECTURE / CONCEPT',kind:'CONCEPT',visual:'api'},
  {id:'aws-04',category:'AWS',title:'Student Analytics Cloud Dashboard',summary:'A proposed dashboard to visualize academic trends and prediction outputs from structured datasets.',stack:'AWS · Python · Data Visualization · Web',status:'ARCHITECTURE / CONCEPT',kind:'CONCEPT',visual:'analytics'},
  {id:'aws-05',category:'AWS',title:'Cloud-Based Data Processing Workflow',summary:'A proposed ingestion-to-analysis workflow for storing datasets and preparing them for ML experiments.',stack:'Amazon S3 · Python · Pandas · Cloud Workflow',status:'ARCHITECTURE / CONCEPT',kind:'CONCEPT',visual:'data'},

  {id:'cy-01',category:'CYBERSECURITY',title:'Network Security Monitoring Tool',summary:'Defensive monitoring for localhost or authorized private lab hosts with limited TCP checks and CSV reports.',stack:'Python · TCP Sockets · Input Validation · CSV · Tests',status:'GITHUB REPOSITORY',repo:'https://github.com/nimbalkarsarthak18-dot/network-monitoring-program',kind:'REPOSITORY',visual:'shield'},
  {id:'cy-02',category:'CYBERSECURITY',title:'Network Traffic Analysis Lab',summary:'A learning lab concept for inspecting packet metadata and understanding network communication patterns.',stack:'Networking · Python · Packet Analysis Concepts',status:'LEARNING LAB / CONCEPT',kind:'CONCEPT',visual:'traffic'},
  {id:'cy-03',category:'CYBERSECURITY',title:'Secure MQTT IoT Monitoring',summary:'A proposed security layer for connected devices covering broker access, authentication and telemetry integrity.',stack:'MQTT · ESP32 · Authentication · IoT Security',status:'RESEARCH / CONCEPT',kind:'CONCEPT',visual:'mqtt'},
  {id:'cy-04',category:'CYBERSECURITY',title:'Security Event Log Analyzer',summary:'A proposed parser to organize system logs and flag unusual patterns for defensive review.',stack:'Python · Log Parsing · Anomaly Detection',status:'RESEARCH / CONCEPT',kind:'CONCEPT',visual:'logs'},
  {id:'cy-05',category:'CYBERSECURITY',title:'Web Security Awareness Lab',summary:'A safe learning project for understanding common web risks, secure input handling and defensive checks.',stack:'Web Security · OWASP Concepts · Secure Coding',status:'LEARNING LAB / CONCEPT',kind:'CONCEPT',visual:'web'}
];

export const certifications = [
  {name:'The Ultimate Job Ready Data Science Course',issuer:'CodeWithHarry / CodeWithHarry.com',date:'16 June 2026',type:'COURSE'},
  {name:'Getting Started with Data',issuer:'IBM SkillsBuild',date:'2 July 2026',type:'BADGE'},
  {name:'Data Fundamentals',issuer:'IBM SkillsBuild / Credly',date:'Date not recorded',type:'BADGE'},
  {name:'Introduction to Machine Learning – AI and ML Fundamentals Course',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Deep Learning Fundamentals: Neural Networks & AI Model Development',issuer:'GUVI Geek Networks',date:'Date not recorded',type:'COURSE'},
  {name:'Practical Machine Learning – Real-World ML Projects Course',issuer:'GUVI Geek Networks',date:'Date not recorded',type:'COURSE'},
  {name:'LangChain Complete Course – Build AI Applications with LLMs',issuer:'GUVI Geek Networks',date:'Date not recorded',type:'COURSE'},
  {name:'Deep Learning with TensorFlow – Neural Networks and AI Model Development',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Natural Language Processing Using Python',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Certificate Program in Applied AI (Statistics to NLP)',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Microsoft Copilot Complete Course – AI Productivity and Automation',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Advanced Cyber Security and Ethical Hacking – Security Expert Training',issuer:'GUVI Geek Networks',date:'31 October 2026',type:'COURSE'},
  {name:'Murf AI Complete Course – AI Voice Generation and Text-to-Speech',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Synthesia Video & AI Design Course – Graphical Design',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'How to Build Your Own Startup?',issuer:'GUVI Geek Networks',date:'31 October 2026',type:'COURSE'},
  {name:'Java',issuer:'GUVI Geek Networks',date:'28 October 2026',type:'COURSE'},
  {name:'Scikit-learn for ML Training – Part 1',issuer:'GUVI Geek Networks',date:'Date not recorded',type:'COURSE'},
  {name:'AI Fundamentals Course – Introduction to Artificial Intelligence for Beginners',issuer:'GUVI Geek Networks',date:'Date not recorded',type:'COURSE'},
  {name:'ChatGPT for Everyone: Complete Generative AI & Prompt Engineering',issuer:'GUVI Geek Networks',date:'25 October 2026',type:'COURSE'},
  {name:'Microsoft Word',issuer:'GUVI Geek Networks',date:'25 October 2026',type:'COURSE'},
  {name:'MATLAB Essential Training',issuer:'LinkedIn Learning',date:'10 December 2026',type:'COURSE'},
  {name:'Introduction to AI Concepts',issuer:'Microsoft Learn',date:'15 November 2026',type:'BADGE'},
  {name:'Know Where to Leverage AI in Your Classroom',issuer:'Microsoft Learn',date:'14 November 2026',type:'BADGE'}
];
