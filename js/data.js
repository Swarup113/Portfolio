// All portfolio data
const portfolioData = {
  projects: [
    {
      title: "NeuroTab",
      category: "ml",
      date: "Apr 2025 - Sep 2025",
      description:
        "Primary Headache Classifier. Integrated NeuroTab into a web-based clinical decision support system, providing prediction with XAI insight for automated headache disorder diagnosis.",
      skills: [
        "Deep Learning",
        "XAI",
        "Tabular Network",
        "Python",
        "Flask",
        "Decision Support System",
      ],
      github: "https://github.com/Swarup113/NeuroTab",
      live: "https://huggingface.co/spaces/dewanjee/NeuroTab",
      image: "https://i.postimg.cc/sD1FGsDj/neurotab.png",
    },
    {
      title: "DiaResFormer",
      category: "ml",
      date: "Apr 2026 - May 2026",
      description:
        "A hybrid deep learning explainable framework to assess diabetes risk in women from clinical data. Every prediction comes with a full explainability report.",
      skills: [
        "Deep Learning",
        "XAI",
        "Hybrid Network",
        "Python",
        "Flask",
        "Decision Support System",
      ],
      github: "https://github.com/Swarup113/DiaResFormer",
      live: "https://huggingface.co/spaces/dewanjee/DiaResFormer",
      image: "https://i.postimg.cc/d0YTM4dt/Dia-Res-Former.png",
    },
    {
      title: "BDRoadRisk",
      category: "data-system",
      date: "Jan 2026 - Feb 2026",
      description:
        "Scalable Accident Data Pipeline. Deployed 10 million Parquet records to HDFS in Oracle VirtualBox and executed queries through Apache Drill to analyze accident patterns.",
      skills: ["Big Data", "HDFS", "Apache Drill", "Python", "Deep Learning"],
      github: "https://github.com/Swarup113/BDRoadRisk",
      live: "https://data.mendeley.com/datasets/m33bsbsgx2/2",
      image: "https://i.postimg.cc/nrQjRNYS/tg.png",
    },
    {
      title: "OmniViz",
      category: "web",
      date: "April 2026",
      description:
        "Browser-based interactive data visualization tool for ML classification datasets. Supports CSV, JSON, and XLS/XLSX file formats with six chart types, smart data preview, and one-click chart export.",
      skills: [
        "JavaScript",
        "Chart.js",
        "PapaParse",
        "SheetJS ",
        "HTML",
        "CSS",
      ],
      github: "https://github.com/Swarup113/OmniViz",
      live: "https://swarup113.github.io/OmniViz/",
      image: "https://i.postimg.cc/15sDJ5Wp/omniviz.png",
    },
    {
      title: "MediQo+",
      category: "web",
      date: "Feb 2026",
      description:
        "A modern, lightweight web application to discover nearby healthcare facilities, pet care services, and community lost & found boards. Powered by OpenStreetMap, Leaflet, and OSRM for accurate geolocation, routing, and distance calculations.",
      skills: [
        "JavaScript",
        "Leaflet.js",
        "CartoDB Voyager",
        "OSRM ",
        "HTML",
        "CSS",
      ],
      github: "https://github.com/Swarup113/MediQoPlus",
      live: "https://swarup113.github.io/MediQoPlus/",
      image: "https://i.postimg.cc/fbPZzkG3/Medi-Qo.png",
    },
    {
      title: "WatchSync",
      category: "web",
      date: "Apr 2026",
      description:
        "Real-time YouTube watch party app. Create rooms, invite friends via shareable links, and watch videos in perfect sync with live chat. Only host controls playback.",
      skills: [
        "Node.js",
        "Express",
        "Socket.io",
        "JavaScript",
        "HTML",
        "CSS",
        "YouTube API",
      ],
      github: "https://github.com/Swarup113/WatchSync",
      live: "https://watch-sync-rouge.vercel.app/",
      image: "https://i.postimg.cc/G2D0fS3D/WS.png",
    },
    {
      title: "Nudge",
      category: "web",
      date: "Dec 2025 - Jan 2026",
      description:
        "Desktop Health Companion. Built with pure HTML, CSS, and JS, featuring medicine reminders, hydration tracking, Pomodoro timer, and wellness nudges.",
      skills: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/Swarup113/Nudge",
      live: "https://swarup113.github.io/Nudge/",
      image: "https://i.postimg.cc/XJZH77kp/nudge.png",
    },
    {
      title: "Sage",
      category: "web",
      date: "May 2026",
      description:
        "A wise browser extension that automatically sorts every browser download into type‑based folders. Features a modern dark‑theme popup, one‑click toggle, and a companion Python script to clean up existing messes.",
      skills: [
        "JavaScript",
        "Chrome Extensions API",
        "Manifest V3",
        "HTML",
        "CSS",
        "Python",
      ],
      github: "https://github.com/Swarup113/Sage",
      live: null,
      image: "https://i.postimg.cc/D0PGqMvM/1.png",
    },
    {
      title: "kover",
      category: "web",
      date: "March 2026",
      description:
        "Kover is a lightweight academic cover page generator that creates clean, properly formatted cover pages from structured input. It provides real-time preview and exports fully editable Word documents.",
      skills: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/Swarup113/kover",
      live: "https://swarup113.github.io/kover/",
      image: "https://i.postimg.cc/SRKx042x/kover.png",
    },
    {
      title: "Bangladeshi Classic Games Hub",
      category: "game",
      date: "March 2025",
      description:
        "Designed an interactive web platform integrating CricSpin, Chor Dakat Babu Pulish, Qub, GoalDao, LettR and KaTakuTi using HTML, CSS, and JS.",
      skills: ["HTML", "CSS", "JavaScript", "Canvas API", "Dicktionary API"],
      github: "https://github.com/Swarup113/Bangladeshi-Classic-Games-Hub",
      live: "https://swarup113.github.io/Bangladeshi-Classic-Games-Hub/",
      image: "https://i.postimg.cc/d1qXm3MS/bdgh.png",
    },
    {
      title: "CreditTransAct",
      category: "data-system",
      date: "Jan 2026",
      description:
        "Scalable Credit Fraud Data Pipeline. Deployed 15 million Parquet records to HDFS in Oracle VirtualBox and executed queries through Trino & HiveQL to analyze fraud pattern.",
      skills: ["Big Data", "HDFS", "Trino", "HiveQL", "Python"],
      github: "https://github.com/SidratM760/CreditTransAct",
      live: "https://data.mendeley.com/datasets/y64bbnm2s3/1",
      image: "https://i.postimg.cc/Jz4ykK5y/ccfd.png",
    },
    {
      title: "Qub",
      category: "game",
      date: "April 2026",
      description:
        "A strategic word‑battle game where two players compete on a 10x10 grid, forming valid English words to score points",
      skills: ["HTML5", "CSS3", "JavaScript", "Dictionary API"],
      github: "https://github.com/Swarup113/Qub",
      live: "https://swarup113.github.io/Qub/",
      image: "https://i.postimg.cc/HspRSwsn/qub.png",
    },
    {
      title: "CricSpin",
      category: "game",
      date: "Jan 2026 - Feb 2026",
      description:
        "2-Player Cricket Game. Designed a 2-player cricket game featuring a 14-segment spinning wheel, coin toss, and dynamic gameplay with interactive scoreboard.",
      skills: ["HTML", "CSS", "JavaScript", "Canvas API"],
      github: "https://github.com/Swarup113/CricSpin",
      live: "https://swarup113.github.io/CricSpin/",
      image: "https://i.postimg.cc/52DztmXJ/cs.png",
    },
    {
      title: "Chor-Dakat-Babu-Pulish",
      category: "game",
      date: "Oct 2025 - Nov 2025",
      description:
        "4-Player Guessing Game. Created a 4-player guessing game with rotating roles and a point-based scoring system using HTML, CSS, and JavaScript.",
      skills: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Swarup113/Chor-Dakat-Babu-Pulish",
      live: "https://swarup113.github.io/chor-dakat-babu-pulish/",
      image: "https://i.postimg.cc/bYRz0f13/cdbp.png",
    },
    {
      title: "GoalDao",
      category: "game",
      date: "April 2026",
      description:
        "2-Player strategic paper-football inspired passing game built with HTML5 Canvas and Vanilla JavaScript. Pass the ball, intercept opponents, and score goals!",
      skills: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Swarup113/GoalDao",
      live: "https://swarup113.github.io/GoalDao/",
      image: "https://i.postimg.cc/K88fC4rX/gd.png",
    },
    {
      title: "LettR",
      category: "game",
      date: "April 2026",
      description:
        "A fast-paced, 2-player local word duel game. Test your vocabulary under pressure with random letters, a 60-second timer, and real-time API validation. Built with pure HTML, CSS, and JavaScript.",
      skills: ["HTML5", "CSS3", "JavaScript", "Dictionary API"],
      github: "https://github.com/Swarup113/LettR",
      live: "https://swarup113.github.io/LettR/",
      image: "https://i.postimg.cc/yN99kSFb/lr.png",
    },
    {
      title: "kaTakuTi",
      category: "game",
      date: "jan 2026",
      description:
        "A modern, responsive multi-grid kaTaKuti game (3×3, 5×5, 7×7) with dynamic win conditions, animations, and a sleek neon UI.",
      skills: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Swarup113/kaTakuTi",
      live: "https://swarup113.github.io/kaTakuTi/",
      image: "https://i.postimg.cc/QthHBYhD/kk.png",
    },
    {
      title: "Nudge Browser Extension",
      category: "web",
      date: "Dec 2025 - Jan 2026",
      description:
        "Health Companion Browser Extension. Built a web app and browser extension with medication/hydration reminders, Pomodoro timer, and wellness nudges.",
      skills: ["JavaScript", "HTML", "CSS", "Browser Extension", "Chrome API"],
      github: "https://github.com/Swarup113/Nudge-Extension",
      image: "https://i.postimg.cc/K8v1MK32/extension.png",
    },
    {
      title: "PetMate",
      category: "iot",
      date: "Oct 2022 - Dec 2022",
      description:
        "Remotely Controlled Pet Feeder. Built a website to remotely control a NodeMCU-powered pet feeder, enabling scheduled and manual feeding via Wi-Fi.",
      skills: ["Arduino", "Arduino IDE", "HTML", "NodeMCU"],
      github: "https://github.com/Swarup113/Petmate",
      live: null,
      image: "https://i.postimg.cc/cLgbZM0G/Pet-Mate.png",
    },
    {
      title: "Scribble",
      category: "app",
      date: "Feb 2022 - May 2022",
      description:
        "Note and Reminder App. Implemented an Android app for note-taking and schedule reminders using Java and Room Database in Android Studio.",
      skills: ["Java", "Room Database", "Android Studio"],
      github: "https://github.com/Swarup113/Scribble",
      live: null,
      image: "https://i.postimg.cc/PJ3Qmbq0/scrible.png",
    },
    {
      title: "Chakribazar",
      category: "web",
      date: "Sep 2021 - Dec 2021",
      description:
        "Online Job Portal System. Designed an online job portal with HTML, CSS, PHP, and MySQL, featuring job search, CV uploads, job posting, and applicant tracking.",
      skills: ["HTML", "CSS", "PHP", "XAMPP", "JavaScript"],
      github: "https://github.com/Swarup113/Chakribazar.com",
      live: null,
      image: "https://i.postimg.cc/5NpxvpWp/Chakri-Bazar.png",
    },
    {
      title: "Dognostic",
      category: "ml",
      date: "Aug 2023 - Sep 2023",
      description:
        "Dog Breed Prediction. Crafted a website that embeds a trained machine learning model for instant identification of dog breed through image uploads.",
      skills: [
        "Digital Image Processing",
        "Flask",
        "Image Segmentation",
        "Machine Learning",
        "Image Classification",
      ],
      github: "https://github.com/Swarup113/Dog-breed-prediction-webpage",
      live: null,
      image: "https://i.postimg.cc/Hs8yZ1vW/dognostic.png",
    },
    {
      title: "Timmy Turtle",
      category: "game",
      date: "May 2023 - Sep 2023",
      description:
        "GUI-based Game. Developed a GUI-based Python game using the Turtle library, featuring multiple distinct game levels and varying difficulty settings.",
      skills: ["Python", "Pygame", "PyCharm", "Turtle Graphics"],
      github: "https://github.com/Swarup113/Timmy-the-Turtle",
      live: null,
      image: "https://i.postimg.cc/cL3zCXDN/tt.png",
    },
  ],

research: {
    journal: [
      {
        title:
          "NeuroTab: An XAI-Integrated Neurological Tabular Network for Classifying Primary Headache Disorders",
        shortTitle: "NeuroTab: Primary Headache Classifier",
        journal: "Biomedical Signal Processing and Control | Under Review",
        author: "First Author", 
        publisher: "Elsevier",
        summary:
          "Proposed NeuroTab for automated headache disorder diagnosis using clinical tabular data, attaining up to 99.31% accuracy.",
        abstract:
          "This paper introduces NeuroTab, a novel XAI-integrated neurological tabular network designed for classifying primary headache disorders. By leveraging explainable AI techniques alongside a specialized tabular architecture, the system achieves state-of-the-art accuracy of 99.31% in automated diagnosis, offering interpretable predictions for clinical use.",
        status: "Under Review",
        date: "",
        dateLabel: "",
        citations: 0,
        link: "#",
        architecture: "https://i.postimg.cc/BbxXtpZp/Neuro-Tab.png",
      },
      {
        title:
          "DiaResFormer: An Explainable Hybrid TabResNet–FT-Transformer Framework for Type 2 Diabetes Detection Across Diverse Female Populations",
        shortTitle: "DiaResFormer: Type 2 Diabetes Prediction in Women",
        doi: "https://doi.org/10.3390/diagnostics16244218",
        journal: "Diagnostics | JCR Q1",
        author: "First Author", 
        publisher: "MDPI",
        summary:
          "Introduced DiaResFormer, a hybrid TabResNet–FT-Transformer framework for explainable diabetes prediction using clinical tabular data, with 98% accuracy.",
        abstract:
          "This paper presents DiaResFormer, a hybrid TabResNet–FT-Transformer framework designed for explainable diabetes prediction using clinical tabular data collected from three distinct sources. The proposed framework achieved up to 99% accuracy while demonstrating strong performance in cross-domain testing and external validation across diverse populations. The proposed model was further deployed as an explainable web-based clinical decision support system for practical diabetes risk assessment.",
        status: "Published",
        date: "2026-12-10",      
        dateLabel: "Dec 2026",  
        citations: 0,           
        link: "https://www.mdpi.com/2075-4418/16/24/4218",
        architecture: "https://i.postimg.cc/NFC4MQNr/Dia-Res-Former.jpg",
      },
      {
        title:
          "Analyzing Multiple Data Sources for Suicide Risk Detection: A Deep Learning Hybrid Approach",
        shortTitle: "Suicidal Ideation Risk Detection System",
        doi: "https://dx.doi.org/10.14569/IJACSA.2024.0150270",
        journal: "International Journal of Advanced Computer Science and Applications (IJACSA) | CS Q2",
        author: "Second Author", 
        publisher: "The Science and Information (SAI) Organization",
        summary: "Conducted sentiment analysis on multiple textual data, achieving over 93% accuracy across both datasets.",
        abstract:
          "This research presents a deep learning hybrid approach for suicide risk detection by analyzing multiple data sources and combines various textual data sources for improved risk assessment accuracy.",
        status: "Published",
        date: "2024-02-04",
        dateLabel: "Feb 2024",
        citations: 6,
        link: "https://thesai.org/Publications/ViewPaper?Volume=15&Issue=2&Code=IJACSA&SerialNo=70",
        architecture: "https://i.postimg.cc/ZKmSWHZ1/sys-archi-Photoroom.png",
      },
    ],
    // Conference
    conference: [
      {
        title:
          "BDRoadRisk: A Scalable Framework for Traffic Accident Severity Data Generation and Predictive Modeling",
        shortTitle: "BDRoadRisk: Accident Severity Detection",
        doi: "https://ieeexplore.ieee.org/document/11747566",
        conference:
          "10th International Conference on I-SMAC (IoT in Social, Mobile, Analytics and Cloud)",
        author: "First Author",
        publisher: "IEEE", 
        location: "Kirtipur, Nepal",
        summary:
          "Evaluated machine learning models to predict accident severity from GPS data in a big data environment, achieving over 92% accuracy.",
        abstract:
          "This paper presents BDRoadRisk, a machine learning framework designed for GPS-based accident severity prediction. The model processes large-scale traffic data using Hadoop and Apache Drill, achieving robust performance in real-world accident severity detection scenarios.",
        status: "Published",
        date: "2026-10-30",     
        dateLabel: "Oct 2026",   
        citations: 0,            
        link: "https://ieeexplore.ieee.org/document/11747566",
        architecture:
          "https://i.postimg.cc/G2QKWFG3/proposed-system-architecture.png",
      },
      {
        title:
          "CreditTransAct: A Credit Card Fraud Data Generation Framework with Distributed Storage and Predictive Model Evaluation",
        shortTitle: "CreditTransAct: Credit Fraud Detection",
        doi: "https://ieeexplore.ieee.org/document/11747227",
        conference:
          "10th International Conference on I-SMAC (IoT in Social, Mobile, Analytics and Cloud)",
        author: "Second Author", 
        publisher: "IEEE",
        location: "Kirtipur, Nepal",
        summary:
          "Developed a large-scale synthetic credit card transaction dataset with realistic fraud patterns to support scalable fraud detection research in big data environments.",
        abstract:
          "This paper presents CreditTransAct, a profile-driven synthetic credit card transaction dataset containing 15 million records for fraud detection research. The dataset integrates customer-based and anonymous transactions, incorporates multiple fraud signal clusters and controlled label noise, and is optimized for scalable analytics using Snappy-compressed Parquet storage in big data environments.",
        status: "Published",
        date: "2026-10-30",     
        dateLabel: "Oct 2026",     
        citations: 0,            
        link: "https://ieeexplore.ieee.org/document/11747227",
        architecture: "https://i.postimg.cc/sDtY06qH/Credir-Trans-Act.png",
      },
      {
        title:
          "An XAI-Integrated BiLSTM-GRU-CNN Framework for Early PCOS Detection",
        shortTitle: "Polycystic Ovary Syndrome Detection Classifier",
        doi: "https://doi.org/10.1109/ICCIT64611.2024.11022529",
        conference:
          "27th International Conference on Computer and Information Technology (ICCIT)",
        author: "First Author", 
        publisher: "IEEE",
        location: "Cox's Bazar, Bangladesh",
        summary:
          "Classified PCOS through a hybrid DL framework on clinical data, attaining nearly 97% accuracy.",
        abstract:
          "This paper presents a novel approach to early PCOS detection using a hybrid deep learning framework that integrates Explainable AI (XAI). The model combines BiLSTM, GRU, and CNN architectures to analyze clinical data, achieving remarkable accuracy in identifying PCOS markers.",
        status: "Published",
        date: "2025-06-10",
        dateLabel: "Jun 2025",
        citations: 3,
        link: "https://www.researchgate.net/publication/386419817_An_XAI-Integrated_BiLSTM-GRU-CNN_Framework_for_Early_Polycystic_Ovary_Syndrome_Detection",
        architecture: "https://i.postimg.cc/7hyvYNTn/pcos.png",
      },
      {
        title:
          "Vocal Features-Driven Parkinson's Identification through Attention-Based LSTM-BiGRU with LOPO CV and EBM",
        shortTitle: "Parkinson's Disease Detection Classifier",
        doi: "https://doi.org/10.1109/ICCIT64611.2024.11021796",
        conference:
          "27th International Conference on Computer and Information Technology (ICCIT)",
        author: "Second Author", 
        publisher: "IEEE",
        location: "Cox's Bazar, Bangladesh",
        summary:
          "Analyzed multi-source vocal feature data for Parkinson's detection, obtaining an accuracy of over 97%.",
        abstract:
          "This research introduces an innovative approach to Parkinson's disease detection through vocal feature analysis. Using an attention-based LSTM-BiGRU model, we process multiple vocal parameters to identify early signs of Parkinson's disease.",
        status: "Published",
        date: "2025-06-10",
        dateLabel: "Jun 2025",
        citations: 2,
        link: "https://www.researchgate.net/publication/386418495_Vocal_Features-Driven_Parkinson's_Identification_through_Attention-Based_LSTM-BiGRU_with_LOPO_CV_and_EBM",
        architecture: "https://i.postimg.cc/KvfXxBct/parkinson.png",
      },
      {
        title:
          "Integrating XAI with Hybrid BiGRU-BiLSTM Model for Comprehensive Maternal-Fetal Health Risk Monitoring",
        shortTitle: "Maternal Health Risk Monitoring Tool",
        doi: "https://doi.org/10.1109/ICISET62123.2024.10939599",
        conference:
          "4th International Conference on Innovations in Science, Engineering and Technology (ICISET)",
        author: "Second Author", 
        publisher: "IEEE",
        location: "Chattogram, Bangladesh",
        summary:
          "Developed an automated system for pregnancy health risk detection, securing over 96% accuracy.",
        abstract:
          "This study presents a comprehensive maternal-fetal health risk monitoring system using a hybrid BiGRU-BiLSTM model enhanced with Explainable AI capabilities.",
        status: "Published",
        date: "2025-04-01",
        dateLabel: "Apr 2025",
        citations: 5,
        link: "https://www.researchgate.net/publication/385695542_Integrating_XAI_with_Hybrid_BiGRU-BiLSTM_Model_for_Comprehensive_Maternal-Fetal_Health_Risk_Monitoring",
        architecture: "https://i.postimg.cc/KYPjMzwN/System-Archi.png",
      },
      {
        title:
          "Hybrid Deep Learning for Dyslexia Identification through Heterogeneous Cognitive and Behavioral Data Analysis",
        shortTitle: "Dyslexia Identification and Classification Method",
        doi: "https://ieeexplore.ieee.org/document/10724337",
        conference:
          "15th International Conference on Computing Communication and Networking Technologies (ICCCNT)",
        author: "First Author", 
        publisher: "IEEE",
        location: "Kamand, India",
        summary:
          "Identified dyslexia through EEG, eye-tracking, and handwriting analysis, with over 95% accuracy.",
        abstract:
          "This paper proposes a hybrid deep learning approach for dyslexia identification using multiple data sources including EEG signals, eye-tracking data, and handwriting patterns.",
        status: "Published",
        date: "2024-11-04",
        dateLabel: "Nov 2024",
        citations: 12,
        link: "https://www.researchgate.net/publication/385536964_Hybrid_Deep_Learning_for_Dyslexia_Identification_through_Heterogeneous_Cognitive_and_Behavioral_Data_Analysis",
        architecture:
          "https://i.postimg.cc/hv4rrzFq/final-dds-arc-Photoroom.png",
      },
    ],
  },

  skills: {
    technical: [
      {
        title: "Research & Experimentation",
        desc: "Literature Review, Research Methodology, Experimental Design",
      },

      {
        title: "Machine & Deep Learning",
        desc: "TensorFlow, Keras, CNN, RNN, Neural Networks, Scikit-learn",
      },

      {
        title: "Explainable AI",
        desc: "SHAP, LIME, Integrated Gradients, Attention Visualization, ALE",
      },

      {
        title: "Data Engineering",
        desc: "HDFS, Kafka, Flink, HiveQL, Trino, Impala, Apache Drill",
      },

      {
        title: "Deployment & Hosting",
        desc: "GitHub Pages, Flask, Streamlit, Docker, Django, Git",
      },

      {
        title: "Data Analysis",
        desc: "Python, Pandas, NumPy, Statistical Analysis",
      },

      {
        title: "Data Visualization",
        desc: "Matplotlib, Seaborn, Plotly, Interactive Charts",
      },

      {
        title: "Web Development",
        desc: "HTML5, CSS3, JS, Node.js, Leaflet.js, Browser APIs, Web APIs"

      },

      {
        title: "Databases",
        desc: "MySQL, SQL, HiveQL, Impala, Apache Drill",
      },
    ],

    personal: [
      {
        title: "Results-Oriented",
        desc: "Efficient in meeting deadlines and targets",
      },

      {
        title: "Attention to Detail",
        desc: "Effectively accurate and precise",
      },

      {
        title: "Time Management",
        desc: "Skilled at prioritizing and planning tasks",
      },

      {
        title: "Adaptability",
        desc: "Quickly adjusts to new challenges and tools",
      },

      {
        title: "Problem Solving",
        desc: "Creative and analytical approach to challenges",
      },

      {
        title: "LaTeX",
        desc: "Skilled in formatting academic research papers",
      },
    ],
  },

  tools: {
    languages: [
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "C",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
      },
      {
        name: "C++",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      },
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "PHP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
    ],
    frameworks: [
      {
        name: "React",
        icon: "https://upload.wikimedia.org/wikipedia/commons/3/30/React_Logo_SVG.svg",
      },
      {
        name: "Django",
        icon: "https://upload.wikimedia.org/wikipedia/commons/7/75/Django_logo.svg",
      },
      {
        name: "Flask",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
      },
      {
        name: "Tailwind",
        icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg",
      },
      {
        name: "Keras",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/keras/keras-original.svg",
      },
      {
        name: "TensorFlow",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      },
      {
        name: "Scikit-learn",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
      },
    ],
    software: [
      {
        name: "VS Code",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
      {
        name: "PyCharm",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pycharm/pycharm-original.svg",
      },
      {
        name: "IntelliJ",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg",
      },
      {
        name: "Google Colab",
        icon: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg",
      },
      {
        name: "Arduino IDE",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg",
      },
      {
        name: "Jupyter",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
      },
      {
        name: "Android Studio",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
      },
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
    ],
  },

  education: [
    {
      school: "Chittagong University of Engineering & Technology",
      degree: "Master of Science - MS, Computer Science and Engineering",
      duration: "Jan 2025 - Jan 2027",
      course: [
        "Advanced Machine Learning",
        "Computer Vision",
        "Natural Language Processing",
        "Bioinformatics",
        "Big Data",
        "Cryptography and Networking Security",
        "Research Methodology",
      ],
      achievements: [
        "Coursework – Successfully completed with strong academic standing.",
        "Research Articles – Multiple manuscripts currently under review.",
        "Thesis – In progress and will be submitted to a <strong>Q1 SCIE-indexed</strong> journal.",
      ],
      image:
        "https://upload.wikimedia.org/wikipedia/en/0/0e/CUET_Vector_Logo.svg",
    },
    {
      school: "East Delta University",
      degree: "Bachelor of Science - BS, Computer Science and Engineering",
      duration: "Jan 2020 - March 2024",
      course: [
        "Machine Learning",
        "Digital Image Processing",
        "Data Mining",
        "Algorithm",
        "Big Data",
        "Neural Network",
        "Artificial Intelligence",
        "Software Engineering",
      ],
      achievements: [
        "Graduated with Distinction – Dean's List (<strong>8</strong> times) and Vice Chancellor's List (<strong>4</strong> times).",
        "Thesis – A Deep Learning Hybrid Approach for Suicide Risk Detection Using Multiple Data Sources (Published in <strong>IJACSA</strong> | <strong>CS Q2</strong>).",
      ],
      image:
        "https://upload.wikimedia.org/wikipedia/commons/8/87/Seal_of_EDU.jpg",
    },
    {
      school: "Government City College, Chattogram",
      degree: "Intermediate, Science",
      duration: "Jun 2016 - Jul 2018",
      image:
        "https://i.postimg.cc/MZjZD8KV/government-city-college-chittagong-logo-png-seeklogo-488035.png",
    },
    {
      school: "Bon Gobeshonagar High School",
      degree: "Secondary School Certificate, Science",
      duration: "Jan 2014 - May 2016",
      image: "https://i.postimg.cc/NFTgfRPp/1-logo2.jpg",
    },
  ],

  awards: [
    {
      category: "Best Technical Paper Presentation",
      institution: "IEEE Bangladesh Section (IEEE BDS)",
      date: "Dec 2024",
      description:
        "Awarded for outstanding technical paper presentation at an IEEE conference",
    },
    {
      category: "Vice Chancellor's List of Honor Students",
      institution: "East Delta University",
      date: "Sept 2021, Jan 2023, May 2023, Jan 2024",
      description: "Awardee of Vice Chancellor's List (4 times)",
    },
    {
      category: "Dean's List of Honor Students",
      institution: "East Delta University",
      date: "May 2020, Sept 2020, Jan 2021, May 2021, Jan 2022, May 2022, Sept 2022, Sept 2024",
      description: "Recipient of the Dean's List (8 times)",
    },
    {
      category: "Board of Trustees Grant",
      institution: "East Delta University",
      date: "Jan 2020 - Jan 2024",
      description: "Merit-based scholarship for academic excellence",
    },
  ],

  certifications: {
    presentations: [
      {
        title: "BDRoadRisk: A Scalable Framework for Traffic Accident Severity Data Generation ",
        conference: "Presented at 10th I-SMAC 2026",
        link: "https://drive.google.com/file/d/1Gb2ZFR0WLtzk3FgX9lXSmCqn34KeQSz1/view?usp=sharing",
        image: "https://i.postimg.cc/B6Qzt6pF/BDRoad-Risk.png",
      },
      {
        title: "CreditTransAct: A Credit Card Fraud Data Generation Framework",
        conference: "Presented at 10th I-SMAC 2026",
        link: "https://drive.google.com/file/d/1z_90b06LeJwzj874SRBmPTN25lJBIYq9/view?usp=sharing",
        image: "https://i.postimg.cc/YSfchTwJ/Credi-Trans-Act.png",
      },
      {
        title: "Hybrid Deep Learning for Dyslexia Identification",
        conference: "Presented at 15th ICCCNT 2024",
        link: "https://drive.google.com/file/d/1cvTPbGkuvaEjqUCRQXFy8ScGUC7Eb8hl/view",
        image: "https://i.postimg.cc/rs2xpG1y/3296.jpg",
      },
      {
        title:
          "Integrating XAI with Hybrid BiGRU-BiLSTM for Maternal-Fetal Health",
        conference: "Presented at 4th ICISET 2024",
        link: "https://drive.google.com/file/d/1NSI74kkaSztP3bOoZUyiJZdoCqEkAT_Y/view",
        image: "https://i.postimg.cc/ZRd6ZsyD/376.jpg",
      },
      {
        title:
          "An XAI-Integrated BiLSTM-GRU-CNN Framework for Early PCOS Detection",
        conference: "Presented at 27th ICCIT 2024",
        link: "https://drive.google.com/file/d/1NfYkcx80yoX02346cw8dZwwyOaOJFrS4/view",
        image: "https://i.postimg.cc/k5DxYgMC/810.jpg",
      },
      {
        title: "Vocal Features-Driven Parkinson's Identification",
        conference: "Presented at 27th ICCIT 2024",
        link: "https://drive.google.com/file/d/1Nh7czoOT3BqHg-C0045Hcr17bSpOfZ3W/view",
        image: "https://i.postimg.cc/s285kC1h/547.jpg",
      },
    ],
    courses: [
      {
        title: "Artificial Intelligence Fundamentals",
        issuer: "IBM",
        link: "https://drive.google.com/file/d/1F0rxgCHjOsILavFmOyA09nMtrH_bE_71/view",
        image: "https://i.postimg.cc/j5tJ0qtC/1.jpg",
      },
      {
        title: "Machine Learning with Python",
        issuer: "freeCodeCamp",
        link: "https://www.freecodecamp.org/certification/fcc4432b592-1a55-4534-b0c2-7a41f7852901/machine-learning-with-python-v7",
        image: "https://i.postimg.cc/fWHSphFT/4.jpg",
      },
      {
        title: "Python for Data Science",
        issuer: "IBM",
        link: "https://drive.google.com/file/d/1i-93gFfVbGFjgu80aJUr6j0uKpvjwsPT/view",
        image: "https://i.postimg.cc/5ytYyPHV/3.jpg",
      },
      {
        title: "Machine Learning for Data Science Projects",
        issuer: "IBM",
        link: "https://drive.google.com/file/d/1v4sEvSNrF_DoEsyZw1nWadaZnlkB1tcB/view",
        image: "https://i.postimg.cc/cJ6Y8tG6/2.jpg",
      },
      {
        title: "Introduction to Applied Data Science",
        issuer: "Simplilearn",
        link: "https://drive.google.com/file/d/1uS5qmjJWftUXhmna5wN_kKBCnhDXSfNV/view",
        image: "https://i.postimg.cc/WzfDkMrJ/5.jpg",
      },
      {
        title: "Certified Web Developer From Scratch",
        issuer: "Eduonix",
        link: "https://drive.google.com/file/d/1yuIadSdACwWZw7pihre1VMHUpiKZnaIs/view",
        image: "https://i.postimg.cc/26GLzpSG/6.jpg",
      },
    ],
    simulations: [
      {
        title: "Data Analytics and Visualization",
        issuer: "Accenture North America, Forage",
        link: "https://drive.google.com/file/d/19gdAEkxg6JExT5ZgljIvEAuHCO8BiwV9/view",
        image: "https://i.postimg.cc/0QD9975C/accenture.jpg",
      },
      {
        title: "Data Analytics",
        issuer: "Quantium, Forage",
        link: "https://drive.google.com/file/d/1HTAwLJvPDJ4Fdywj7fGZnHcG3DtWXEDZ/view",
        image: "https://i.postimg.cc/T1vYbCNS/quantium.jpg",
      },
      {
        title: "Data Science",
        issuer: "British Airways, Forage",
        link: "https://drive.google.com/file/d/1hvd5UK3JwAwYq6pm_0uEm7nc4Q6IuHZR/view",
        image: "https://i.postimg.cc/wjwvr53y/ba.jpg",
      },
    ],
  },

  experience: [
    {
      title: "Machine Learning & AI Researcher",
      company: "Independent Researcher",
      date: "Jan 2024 - Present",
      location: "Chattogram, Bangladesh",
      tags: [
        "Predictive Modeling",
        "8+ Publications",
        "ML/DL",
        "Healthcare AI",
      ],
      description: [
        "Designed and developed multiple ML/DL models in healthcare and clinical domains, achieving up to 99.31% accuracy.",
        "Conducted end-to-end research including literature review, methodology design, model development, and experimental evaluation.",
        "Published 8 peer-reviewed articles: <strong>1</strong> Q1, <strong>1</strong> Q2 journal article, and <strong>6</strong> IEEE conference papers, with additional Q1 manuscripts under review and Q2 manuscripts in preparation.",
        "Worked with multimodal datasets encompassing clinical, GPS, EEG, audio, and textual data.",
      ],
      scholarLink:
        "https://scholar.google.com/citations?user=nlgsBIIAAAAJ&hl=en",
    },
    {
      title: "Technical Writer",
      company: "Medium",
      date: "Jan 2026 - Present",
      location: "Remote",
      companyLogo: "https://i.postimg.cc/L61XTJMX/medium-logo.jpg",
      tags: [
        "AI in Healthcare",
        "10+ Publications",
        "Explainable AI",
        "LLM Hallucination",
        "XAI Transparency",
      ],
      description: [
        "Specialized in healthcare AI writing, focusing on reliability, interpretability, and real-world risk.",
        "Authored and published articles on LLM hallucinations, confidence calibration, and XAI in healthcare.",
        "Synthesized research into high-impact narratives; contributed to major Medium AI publications.",
        "Translated complex AI concepts into concise, actionable insights.",
      ],
      mediumLink: "https://medium.com/@dewanjee.swarup",
    },
    {
      title: "Editor",
      company: "Towards Data Engineering",
      date: "April 2026 - Present",
      location: "Remote",
      companyLogo: "https://i.postimg.cc/SNGPzNLP/tde.webp",
      tags: [
        "AI",
        "15+ Articles Reviewed",
        "XAI",
        "LLM",
        "Big Data",
        "RAG System",
      ],
      description: [
        "Edited and curated technical content on AI systems, data engineering, cloud data platforms, and distributed architectures.",
        "Reviewed articles for technical accuracy, content quality, and audience engagement before publication.",
        "Contributed editorial guidance on topics including ML/DL, AI agents, Snowflake, Apache Iceberg, and Big Data.",
        "Helped maintain publication quality standards for a growing data engineering readership.",
      ],
      mediumLink: "https://medium.com/towards-data-engineering",
    },
    {
      title: "Data Science Virtual Internship Program",
      company: "LetsGrowMore",
      date: "Aug 2024 - Sep 2024",
      location: "Jasra, Uttar Pradesh, India · Remote",
      projects: [
        {
          name: "Iris Species Classification",
          description:
            "Implemented a Decision Tree algorithm to classify iris species using a well-known dataset, achieving 91% accuracy in predictions.",
          image: "https://i.postimg.cc/cL6tCg6w/ifc.png",
        },
        {
          name: "Stock Market Trend Forecasting",
          description:
            "Utilized a Stacked LSTM model to analyze GitHub stock data, successfully predicting market trends with 93% accuracy.",
          image: "https://i.postimg.cc/Nj9CXxwx/sma.jpg",
        },
      ],
      companyLogo: "https://i.postimg.cc/FFWrKPKC/letsgrowmore-logo.jpg",
      offerLetterLink:
        "https://drive.google.com/file/d/1a8T21ifdQraAzcgY-5yL0OYllJzbQLL8/view",
    },
    {
      title: "Artificial Intelligence Virtual Internship",
      company: "CodSoft",
      date: "Aug 2024 - Sep 2024",
      location: "LB Garden Lane, Kolkata · Remote",
      projects: [
        {
          name: "Tic-Tac-Toe AI Agent",
          description:
            "Developed an AI-based Tic-Tac-Toe game using the Minimax algorithm with Alpha-Beta Pruning, achieving an optimal 99% success rate.",
          image: "https://i.postimg.cc/xTc4P54Z/artwork.png",
        },
        {
          name: "Recommendation System",
          description:
            "Built a collaborative filtering-based recommendation system by analyzing user interactions across two datasets.",
          image: "https://i.postimg.cc/kMcVvFgW/MBRS.jpg",
        },
        {
          name: "Image Captioning AI",
          description:
            "Engineered an image captioning model using ResNet and LSTM, enabling accurate caption generation with 95% accuracy.",
          image: "https://i.postimg.cc/rwdKTBC9/IC.jpg",
        },
      ],
      companyLogo: "https://i.postimg.cc/SxKC911X/CSl.jpg",
      offerLetterLink:
        "https://drive.google.com/file/d/1V9R_EfSIzt1cOmWGMj/view?usp=sharing",
    },
  ],

  datasets: [
    {
      id: "bdroadrisk",
      name: "BDRoadRisk",
      subtitle: "Large-Scale GPS Traffic Accident Severity Dataset",
      description:
        "A synthetic dataset of 10 million GPS-based traffic event records simulating road conditions across the urban networks of Dhaka and Chittagong, Bangladesh. Features 23 attributes spanning pre-incident and post-incident conditions, targeting multi-class accident severity classification. A 1.8% boundary label noise is applied at the No_Accident/Minor boundary to reflect real-world reporting ambiguity.",
      publisher: "Mendeley Data",
      version: "v3",
      year: "2026",
      records: "10M",
      features: 23,
      classCount: 3,
      classLabels: ["No_Accident 75%", "Minor 17%", "Major 8%"],
      formats: ["Parquet", "CSV"],
      tags: ["Traffic Safety", "Accident Severity", "Big Data", "Synthetic GPS", "ITS"],
      applications: [
        "Multi-class Severity Classification",
        "Explainability Research",
        "Big Data Pipelines",
        "Intelligent Transportation",
      ],
      doi: "10.17632/m33bsbsgx2.3",
      doiUrl: "https://doi.org/10.17632/m33bsbsgx2.3",
      url: "https://data.mendeley.com/datasets/m33bsbsgx2/3",
    },
    {
      id: "credittransact",
      name: "CreditTransAct",
      subtitle: "Profile-Driven Dataset for Scalable Credit Card Fraud Detection",
      description:
        "A large-scale synthetic dataset of 15 million credit card transactions across four behavioral segments (Established, Regular, New, Guest) with segment-wise fraud rates from 2.5% to 12%. Fraud cases encode four compound signal clusters: Card-Not-Present, Bot/Card Testing, Account Takeover, and Geo-Velocity. Generated using a reproducible, memory-efficient pipeline with controlled label noise.",
      publisher: "Mendeley Data",
      version: "v1",
      year: "2026",
      records: "15M",
      features: 33,
      classCount: 2,
      classLabels: ["Legitimate 95%", "Fraudulent 5%"],
      formats: ["Parquet", "CSV"],
      tags: ["Fraud Detection", "Financial AI", "Big Data", "Behavioral Segmentation"],
      applications: [
        "Fraud Detection",
        "Anomaly Detection",
        "Behavioral Analysis",
        "FinTech AI",
      ],
      doi: "10.17632/y64bbnm2s3.1",
      doiUrl: "https://doi.org/10.17632/y64bbnm2s3.1",
      url: "https://data.mendeley.com/datasets/y64bbnm2s3/1",
    },
  ],

  cvLink:
    "https://drive.google.com/file/d/1keQp8E6SmcYVojAslxPVvs_M11shGD5_/view?usp=sharing",
};