export interface NavItem {
  label: string
  href: string
}

export interface KPICard {
  value: string
  label: string
  accent: 'cyan' | 'teal' | 'amber'
  description?: string
}

export type ProjectCategory =
  | 'All Projects'
  | 'AI & ML Deployment'
  | 'Power BI & BI'
  | 'Data Analysis & Excel'

export interface ProjectItem {
  id: string
  title: string
  category: 'AI & ML Deployment' | 'Power BI & BI' | 'Data Analysis & Excel'
  image?: string
  gallery?: string[]
  isArchitectureBlueprint?: boolean
  kpis: string[]
  tech: string[]
  github: string
  details: string
  metrics?: { label: string; value: string }[]
  accent: 'cyan' | 'teal' | 'amber'
}

export interface SkillGroup {
  category: string
  subtitle: string
  accent: 'cyan' | 'teal' | 'amber'
  skills: { name: string; tools: string[] }[]
}

export interface ExperienceItem {
  role: string
  organization: string
  location?: string
  period: string
  type: 'Contract / Consulting' | 'Leadership' | 'Community' | 'Education'
  highlights: string[]
  accent: 'cyan' | 'teal' | 'amber'
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  date: string
  hoursOrGrade?: string
  credentialId?: string
  verifyUrl?: string
  localFile?: string
  fileType?: 'pdf' | 'image'
  accent: 'cyan' | 'teal' | 'amber'
}

export interface PortfolioData {
  personal: {
    name: string
    title: string
    monogram: string
    badge: string
    summary: string
    profileImage: string
    cvPath: string
    phone: string
    location: string
    socials: {
      github: string
      linkedin: string
      email: string
    }
  }
  navLinks: NavItem[]
  kpiStats: KPICard[]
  floatingSkills: { label: string; accent: 'cyan' | 'teal' | 'amber' }[]
  projects: ProjectItem[]
  skillGroups: SkillGroup[]
  experience: ExperienceItem[]
  education: {
    degree: string
    institution: string
    location: string
    expectedGraduation: string
  }
  softSkills: string[]
  languages: { language: string; level: string }[]
  certifications: CertificationItem[]
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Mohamed Essam Mohamed Abdallah",
    title: "Data Scientist  |  AI Engineer  |  Business Intelligence & Data Analyst",
    monogram: "ME.",
    badge: "Available for Data Science, AI Engineering & BI Roles",
    summary:
      "Results-driven Computer Science & Artificial Intelligence undergraduate and NTI/Huawei AI Track graduate (96.5% score) with hands-on experience building end-to-end Machine Learning pipelines, REST API deployments (FastAPI, Streamlit), and executive Business Intelligence solutions (Power BI, SQL, Advanced Excel).",
    profileImage: "./images/mohamed_essam_profile.png",
    cvPath: "./Mohamed_Essam_CV.pdf",
    phone: "+20 106 038 6156",
    location: "Qena, Egypt",
    socials: {
      github: "https://github.com/me4094163-code",
      linkedin: "https://www.linkedin.com/in/mohamed-essam-009a2132a",
      email: "Me4094163@gmail.com",
    },
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  kpiStats: [
    {
      value: "9+",
      label: "End-to-End Projects",
      accent: "cyan",
      description: "Production ML APIs & BI systems",
    },
    {
      value: "96.5%",
      label: "NTI/Huawei AI Score",
      accent: "teal",
      description: "Top cohort honors in Deep Learning & ML",
    },
    {
      value: "92.58%",
      label: "Peak ML Accuracy",
      accent: "cyan",
      description: "Telecom Egypt Churn XGBoost model",
    },
    {
      value: "8",
      label: "Verified Certifications",
      accent: "amber",
      description: "Coursera, IBM, Google & NTI validated",
    },
  ],
  floatingSkills: [
    { label: "Python & Scikit-Learn", accent: "teal" },
    { label: "Power BI & DAX", accent: "amber" },
    { label: "FastAPI & SQL", accent: "cyan" },
  ],
  skillGroups: [
    {
      category: "Programming & Querying",
      subtitle: "Data manipulation, analytical scripting & robust database queries",
      accent: "teal",
      skills: [
        {
          name: "Python Ecosystem",
          tools: ["Pandas", "NumPy", "Scikit-Learn", "Joblib", "Matplotlib", "Seaborn"],
        },
        {
          name: "Relational SQL",
          tools: ["SQL Server", "T-SQL", "Complex Joins", "CTEs", "Window Functions"],
        },
      ],
    },
    {
      category: "Machine Learning & AI",
      subtitle: "Predictive modeling, ensemble classifiers & neural architectures",
      accent: "cyan",
      skills: [
        {
          name: "Supervised & Ensemble ML",
          tools: ["Voting Classifier", "Random Forest", "XGBoost", "Decision Trees", "Logistic Regression"],
        },
        {
          name: "ML Engineering",
          tools: ["Feature Engineering", "K-Fold Cross-Validation", "Hyperparameter Tuning", "Deep Learning (CNN)", "NLP"],
        },
      ],
    },
    {
      category: "BI & Data Visualization",
      subtitle: "Executive reporting, data modeling & operational analytics",
      accent: "amber",
      skills: [
        {
          name: "Microsoft Power BI",
          tools: ["DAX Measures", "Power Query M", "Star Schema Modeling", "Custom KPI Cards", "Interactive Slicers"],
        },
        {
          name: "Advanced Excel",
          tools: ["PivotTables", "PivotCharts", "Dynamic Slicers", "Financial Modeling", "Data Auditing"],
        },
      ],
    },
    {
      category: "Deployment & DevOps",
      subtitle: "API microservices, model serialization & version workflows",
      accent: "cyan",
      skills: [
        {
          name: "API Microservices",
          tools: ["FastAPI", "Pydantic Schemas", "Uvicorn", "Streamlit UI", "REST Endpoints"],
        },
        {
          name: "Developer Tools",
          tools: ["Git", "GitHub", "Jupyter Notebook", "VS Code", "Environment Management"],
        },
      ],
    },
  ],
  experience: [
    {
      role: "Data Engineer & Business Intelligence Analyst (Contract / Consulting)",
      organization: "Tawarruq Credit Facilities Company - Kuwait",
      location: "Kuwait (Remote / Consulting)",
      period: "2026",
      type: "Contract / Consulting",
      highlights: [
        "Analyzed H1 2026 commercial automotive financing contracts (158,830 KWD gross sales, 107,150 KWD financed capital, 42,226 KWD expected profit).",
        "Engineered partner yield calculations (45,131.25 KWD projected return) with dynamic amortization models.",
        "Identified 42.1% capital concentration risk across top 10 contracts and audited source data anomalies.",
        "Designed a Phase 2 Power BI relational schema for PAR30/60/90 delinquency tracking and risk segmentation.",
      ],
      accent: "amber",
    },
    {
      role: "AI Team Lead — Graduation Project (\"Ayadi\" Platform)",
      organization: "Faculty of Computers & Artificial Intelligence, South Valley University",
      location: "Qena, Egypt",
      period: "2025 - Present",
      type: "Leadership",
      highlights: [
        "Leading the AI engineering sub-team to architect, train, and integrate intelligent predictive and CV/NLP modules into the Ayadi platform.",
        "Overseeing machine learning data collection pipelines, preprocessing workflows, and cross-functional API integrations.",
        "Enforcing modular code standards and testing protocols for production-grade reliability.",
      ],
      accent: "cyan",
    },
    {
      role: "Founder & Data Science Peer Mentor",
      organization: "Athr Tech & Student Tech Community",
      location: "Qena, Egypt",
      period: "2025 - Present",
      type: "Community",
      highlights: [
        "Founded Athr Tech to bridge academic theory with industry-grade data science and AI engineering practices.",
        "Mentored undergraduate peers through hands-on technical workshops covering Python, SQL Server, and Power BI DAX modeling.",
        "Guided student developers through end-to-end portfolio projects from EDA to deployment.",
      ],
      accent: "teal",
    },
  ],
  education: {
    degree: "Bachelor of Science in Computers and Artificial Intelligence",
    institution: "South Valley University",
    location: "Qena, Egypt",
    expectedGraduation: "Expected Graduation: 2027",
  },
  softSkills: [
    "Technical & Cross-functional Communication",
    "Time Management & Sprint Delivery",
    "Team Management & Agile Coordination",
    "Technical Leadership & Mentorship",
  ],
  languages: [
    { language: "Arabic", level: "Native Proficiency" },
    { language: "English", level: "Beginner / Technical Reading" },
  ],
  certifications: [
    {
      id: "nti-huawei-ai",
      title: "NTI / Huawei Egyptian Talent Academy - AI Track",
      issuer: "National Telecommunication Institute (NTI) & CREATIVA",
      date: "Nov 2025",
      hoursOrGrade: "80 hrs (Grade: 96.5%)",
      localFile: "./certificates/nti_huawei_ai_certificate.pdf",
      fileType: "pdf",
      accent: "cyan",
    },
    {
      id: "pathline-ds-level3",
      title: "Data Science - Level 3 Advanced Training",
      issuer: "Pathline Training Academy",
      date: "Jun 2026",
      credentialId: "680C6F92",
      localFile: "./certificates/pathline_ds_level3_certificate.pdf",
      fileType: "pdf",
      accent: "teal",
    },
    {
      id: "udemy-master-data-analysis",
      title: "Master Data Analysis Diploma",
      issuer: "Udemy",
      date: "Nov 2026",
      hoursOrGrade: "63.5 hrs",
      verifyUrl: "https://ude.my/UC-8e9cb354-3ab7-48d7-a002-c7ba9b3be4c9",
      accent: "amber",
    },
    {
      id: "udemy-power-bi",
      title: "Power BI Essentials: Microsoft Power BI Complete FAST-TRACK",
      issuer: "Udemy",
      date: "Mar 2026",
      hoursOrGrade: "3.5 hrs",
      verifyUrl: "https://ude.my/UC-78f31609-3e42-4f11-8707-76c4424aae1a",
      localFile: "./certificates/udemy_power_bi_certificate.jpg",
      fileType: "image",
      accent: "amber",
    },
    {
      id: "udemy-marketing-analytics",
      title: "Data Science for Marketing Analytics",
      issuer: "Udemy",
      date: "Dec 2025",
      hoursOrGrade: "7.5 hrs",
      verifyUrl: "https://ude.my/UC-c4d2b42b-20bb-4ac3-aa04-0d78dd55d448",
      localFile: "./certificates/udemy_marketing_analytics_certificate.jpg",
      fileType: "image",
      accent: "teal",
    },
    {
      id: "udemy-python-ds-ml",
      title: "Python for Data Science and Machine Learning",
      issuer: "Udemy",
      date: "Oct 2025",
      hoursOrGrade: "17.5 hrs",
      verifyUrl: "https://ude.my/UC-0a13aa18-f5d6-4249-bac4-07b5ce8d373a",
      localFile: "./certificates/udemy_python_ds_ml_certificate.jpg",
      fileType: "image",
      accent: "teal",
    },
    {
      id: "itlegend-data-analysis",
      title: "Data Analysis Certificate",
      issuer: "IT Legend",
      date: "Oct 2025",
      localFile: "./certificates/itlegend_data_analysis_certificate.pdf",
      fileType: "pdf",
      accent: "amber",
    },
    {
      id: "itlegend-sql-server",
      title: "Advanced SQL Server Database Certificate",
      issuer: "IT Legend",
      date: "Oct 2025",
      localFile: "./certificates/itlegend_sql_server_certificate.pdf",
      fileType: "pdf",
      accent: "cyan",
    },
  ],
  projects: [
    {
      id: "telecom-egypt-churn",
      title: "Telecom Egypt (WE) — Customer Churn Prediction System",
      category: "AI & ML Deployment",
      image: "./images/telecom_egypt_churn_ui.png",
      kpis: ["19 Subscriber Features", "3-Tier Risk Engine", "FastAPI + Pydantic"],
      tech: ["Python", "Scikit-Learn", "FastAPI", "Pydantic", "Streamlit"],
      github: "https://github.com/me4094163-code",
      details:
        "Engineered a full-stack churn prediction & retention platform evaluating 19 subscriber profile, service, and billing features via FastAPI & Pydantic to output real-time churn probabilities (e.g., 55.5% Medium Risk), risk tiers, and prescriptive retention actions.",
      metrics: [
        { label: "Features Evaluated", value: "19 Attributes" },
        { label: "Risk Tiers", value: "3 Levels (Low, Med, High)" },
        { label: "API Framework", value: "FastAPI + Pydantic" },
        { label: "Deployment", value: "Streamlit Cloud + REST API" },
      ],
      accent: "cyan",
    },
    {
      id: "bank-loan-approval",
      title: "Bank Loan Approval Prediction System",
      category: "AI & ML Deployment",
      image: "./images/bank_loan_ui_screenshot.png",
      gallery: [
        "./images/bank_loan_ui_screenshot.png",
        "./images/bank_loan_rejected_ui.png",
      ],
      kpis: ["92.58% Accuracy", "99.19% Recall", "0.92 ROC-AUC"],
      tech: ["Python", "Scikit-Learn", "Voting Classifier", "FastAPI", "Streamlit"],
      github: "https://github.com/me4094163-code/bank-loan-approval-system",
      details:
        "Cleaned 32,581 credit risk records and trained a Soft Voting Ensemble Classifier (Logistic Regression, Decision Tree, Random Forest) deployed via a real-time FastAPI & Streamlit interface.",
      metrics: [
        { label: "Dataset Records", value: "32,581 Rows" },
        { label: "Model Accuracy", value: "92.58%" },
        { label: "Recall Rate", value: "99.19%" },
        { label: "ROC-AUC Score", value: "0.920" },
      ],
      accent: "cyan",
    },
    {
      id: "sales-forecasting-app",
      title: "Full-Stack Net Sales Forecasting Application",
      category: "AI & ML Deployment",
      isArchitectureBlueprint: true,
      kpis: ["Real-Time Inference", "FastAPI REST API", "Scikit-Learn Pipeline"],
      tech: ["Python", "Scikit-Learn", "FastAPI", "Joblib", "Pandas"],
      github: "https://github.com/me4094163-code/sales-forecasting-app",
      details:
        "Built a full-stack predictive analytics web app powered by FastAPI and Scikit-Learn to forecast net order sales in real time with a responsive frontend interface.",
      metrics: [
        { label: "Inference Latency", value: "< 45ms" },
        { label: "Pipeline", value: "Scikit-Learn + Joblib" },
        { label: "API Protocol", value: "REST /predict" },
        { label: "Architecture", value: "Modular Microservice" },
      ],
      accent: "cyan",
    },
    {
      id: "tawarruq-kuwait-credit",
      title: "Tawarruq Kuwait Credit Facilities — H1 2026 Financial & Risk Analysis",
      category: "Data Analysis & Excel",
      image: "./images/tawarruq_kuwait_dashboard.png",
      kpis: ["158,830 KWD Sales", "107,150 KWD Financed", "42,226 KWD Profit"],
      tech: ["Microsoft Excel", "PivotTables", "Power Query", "Credit Risk"],
      github: "https://github.com/me4094163-code/tawarruq-kuwait-cars-dashboard",
      details:
        "Analyzed H1 2026 commercial automotive financing contracts (44 contracts), engineered partner yield calculations (45,131.25 KWD projected return), identified 42.1% capital concentration risk across top 10 contracts, audited source data anomalies, and designed a Phase 2 Power BI schema for PAR30/60/90 delinquency tracking.",
      metrics: [
        { label: "Total Sales", value: "158,830 KWD" },
        { label: "Total Financed", value: "107,150 KWD" },
        { label: "Gross Profit", value: "42,226 KWD" },
        { label: "Portfolio Yield", value: "45,131 KWD Est. Return" },
      ],
      accent: "teal",
    },
    {
      id: "superstore-dashboard",
      title: "Superstore Sales & Profit Performance Dashboard",
      category: "Power BI & BI",
      image: "./images/superstore_dashboard.png",
      kpis: ["$1.34M Sales", "$175.23K Profit", "13.05% Margin", "$58.37 Profit/Order"],
      tech: ["Power BI", "DAX", "Power Query", "Star Schema"],
      github: "https://github.com/me4094163-code/-Superstore-Sales-Profit-Performance-Dashboard",
      details:
        "Interactive Power BI dashboard tracking $1.34M in sales and $175.23K profit via custom DAX measures, uncovering Furniture margin bottlenecks despite $410K revenue.",
      metrics: [
        { label: "Total Revenue", value: "$1.34 Million" },
        { label: "Operating Profit", value: "$175.23K" },
        { label: "Profit Margin", value: "13.05%" },
        { label: "Profitability / Order", value: "$58.37" },
      ],
      accent: "amber",
    },
    {
      id: "marketing-performance",
      title: "Multi-Channel Marketing Campaign Analytics Dashboard",
      category: "Power BI & BI",
      image: "./images/marketing_performance_dashboard.png",
      kpis: ["200K Campaigns", "$2.50B Spend", "1B Impressions", "~500% ROI"],
      tech: ["Power BI", "DAX", "Marketing Analytics"],
      github: "https://github.com/me4094163-code/-Marketing-Performance-Dashboard-Campaign-Analytics-Insights",
      details:
        "Analyzed 200K marketing campaigns (110M clicks, 10% CTR) across 6 channels and 5 campaign formats, identifying Influencer and Search as top-performing channels.",
      metrics: [
        { label: "Total Campaigns", value: "200,000" },
        { label: "Campaign Spend", value: "$2.50 Billion" },
        { label: "Total Impressions", value: "1.00 Billion" },
        { label: "Estimated ROI", value: "~500% Return" },
      ],
      accent: "amber",
    },
    {
      id: "car-sales-dashboard",
      title: "Car Sales Performance & Pricing Analytics Dashboard",
      category: "Power BI & BI",
      image: "./images/car_sales_performance_dashboard.png",
      kpis: ["25K Cars Sold", "$515M Revenue", "$20.56K Avg Price"],
      tech: ["Power BI", "DAX", "Power Query", "Market Analytics"],
      github: "https://github.com/me4094163-code/car-sales-performance-dashboard",
      details:
        "Power BI automotive dashboard analyzing 25K vehicle sales across manufacturers (Toyota $135M leader), fuel types, top models, and historical pricing trends.",
      metrics: [
        { label: "Vehicles Sold", value: "25,000 Units" },
        { label: "Market Revenue", value: "$515 Million" },
        { label: "Average Price", value: "$20.56K" },
        { label: "Market Leader", value: "Toyota ($135M)" },
      ],
      accent: "amber",
    },
    {
      id: "bigbasket-eda",
      title: "BigBasket E-Commerce Exploratory Data Analysis",
      category: "Data Analysis & Excel",
      image: "./images/bigbasket_products_analysis.png",
      kpis: ["27,555 SKUs", "₹8.89M Catalog Value", "55.27% Discounted"],
      tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      github: "https://github.com/me4094163-code/bigbasket-products-analysis",
      details:
        "Comprehensive EDA on 27,555 retail SKUs, engineering discount features revealing 55.27% discounted items generate 56.17% of total value and Beauty & Hygiene leads at 37.06%.",
      metrics: [
        { label: "Catalog Size", value: "27,555 SKUs" },
        { label: "Catalog Value", value: "₹8.89 Million" },
        { label: "Discount Penetration", value: "55.27%" },
        { label: "Top Category", value: "Beauty & Hygiene (37%)" },
      ],
      accent: "teal",
    },
    {
      id: "coffee-shop-dashboard",
      title: "Coffee Shop H1 Retail Operations Dashboard",
      category: "Data Analysis & Excel",
      image: "./images/coffee_shop_sales_dashboard.png",
      kpis: ["214.5K Transactions", "$698.8K Revenue", "3 NYC Branches"],
      tech: ["Microsoft Excel", "PivotTables", "PivotCharts", "Slicers"],
      github: "https://github.com/me4094163-code/coffee-shop-sales-dashboard",
      details:
        "Interactive Excel operations dashboard analyzing 214.5K coffee shop transactions across 3 NYC branches to optimize shift staffing and high-margin inventory.",
      metrics: [
        { label: "Total Orders", value: "214.5K Sales" },
        { label: "Gross Revenue", value: "$698.8K" },
        { label: "Locations", value: "3 NYC Stores" },
        { label: "Core Toolset", value: "PivotTables & Slicers" },
      ],
      accent: "teal",
    },
  ],
}
