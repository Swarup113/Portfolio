(function () {

    // ── Helper: pull architecture image from a paper in any array ──
    function archFrom(arr, keywords, fallback) {
        var paper = (arr || []).find(function (p) {
            var t = (p.title || '').toLowerCase();
            return keywords.some(function (kw) { return t.indexOf(kw.toLowerCase()) !== -1; });
        });
        return (paper && paper.architecture) ? paper.architecture : fallback;
    }

    // ── Research Highlights ──
    portfolioData.research.highlights = [
        {
            title: "NeuroTab: An XAI-Integrated Neurological Tabular Network for Classifying Primary Headache Disorders",
            shortTitle: "NeuroTab: Headache Classifier",
            status: "In Progress",
            badge: "Current Work",
            contribution: "Proposed NeuroTab for automated headache disorder diagnosis using clinical tabular data, attaining up to 99.31% accuracy. Integrated XAI techniques providing interpretable clinical predictions for real-world decision support.",
            architecture: archFrom(portfolioData.research.journal, ['neurotab', 'headache'], 'https://i.postimg.cc/sD1FGsDj/neurotab.png'),
            skills: ["Deep Learning", "XAI", "Tabular Network", "Python", "Flask"]
        },
        {
            title: "DiaResFormer: An Explainable Hybrid TabResNet–FT-Transformer Framework for Type 2 Diabetes Detection Across Diverse Female Populations",
            status: "Published",
            badge: "Latest Work",
            contribution: "Introduced DiaResFormer, a hybrid TabResNet–FTTransformer framework for explainable diabetes prediction using clinical tabular data, delivering strong cross-domain generalization with 98% accuracy and XAI-driven interpretability.",
            architecture: archFrom(portfolioData.research.journal, ['DiaResFormer'], 'https://i.postimg.cc/NFC4MQNr/Dia-Res-Former.jpg'),
            skills: ["Hybrid Deep Learning", "XAI", "Tabular Network", "Python", "Flask"]
        },
        {
            title: "BDRoadRisk: A Scalable Framework for Traffic Accident Severity Data Generation and Predictive Modeling",
            shortTitle: "BDRoadRisk: Severity Detection",
            status: "Published",
            badge: "Latest Work",
            contribution: "Deployed 10 million Parquet records to HDFS in Oracle VirtualBox and executed distributed queries through Apache Drill to predict accident severity using ML/DL on big data infrastructure.",
            architecture: archFrom(portfolioData.research.conference, ['BDRoadRisk'], 'https://i.postimg.cc/G2QKWFG3/proposed-system-architecture.png'),
            skills: ["Big Data", "HDFS", "Apache Drill", "Python", "ML", "DL"]
        },
        {
            title: "CreditTransAct: A Credit Card Fraud Data Generation Framework with Distributed Storage and Predictive Model Evaluation",
            shortTitle: "CreditTransAct: Fraud Detection",
            status: "Published",
            badge: "Latest Work",
            contribution: "Deployed 15 million Parquet records to HDFS in Oracle VirtualBox and executed distributed queries through Trino & HiveQL to detect credit fraud using ML/DL models.",
            architecture: archFrom(portfolioData.research.conference, ['CreditTransAct'], 'https://i.postimg.cc/sDtY06qH/Credir-Trans-Act.png'),
            skills: ["Big Data", "HDFS", "Trino", "HiveQL", "Python", "ML", "DL"]
        }
    ];

    // ── Normalise paper metadata ──
    // Dates/citations/status now live inside each paper in data.js.
    // This only converts 'YYYY-MM-DD' strings to timestamps so sorting works.
    // It never overwrites citations, dateLabel or status.
    ['journal', 'conference'].forEach(function (key) {
        (portfolioData.research[key] || []).forEach(function (p) {
            if (typeof p.date === 'string') {
                var t = p.date ? new Date(p.date).getTime() : 0;
                p.date = isNaN(t) ? 0 : t;
            } else if (typeof p.date !== 'number') {
                p.date = 0;
            }
            if (p.citations === undefined) p.citations = 0;
            if (p.dateLabel === undefined) p.dateLabel = '';
            if (!p.status) p.status = 'Published';
        });
    });

})();