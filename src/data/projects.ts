export const projects = [
  {
    id: 1,
    slug: "ai-customer-support-platform",
    title: "AI Customer Support Platform",
    category: "AI",
    shortDescription: "Intelligent chatbot system that reduced support tickets by 70% while improving customer satisfaction scores.",
    description: "An intelligent chatbot system powered by advanced NLP models that revolutionizes customer support operations. This platform integrates seamlessly with existing CRM systems to provide 24/7 support while significantly reducing operational costs.",
    fullDescription: `This AI-powered customer support platform leverages cutting-edge Natural Language Processing to understand and respond to customer queries with human-like accuracy. The system was designed to integrate seamlessly with popular CRM platforms including Salesforce, HubSpot, and Zendesk.

The solution achieved remarkable results:
- 70% reduction in support tickets
- 95% customer satisfaction rating
- 60% cost savings in customer support operations
- 24/7 availability without additional staffing

Using a combination of transformer-based language models and custom-trained domain-specific models, the platform can understand context, sentiment, and intent to provide accurate and helpful responses.`,
    tags: ["AI", "NLP", "React", "Python"],
    image: "linear-gradient(135deg, #1AD4D4 0%, #ED841D 100%)",
    techStack: ["Python", "React", "TensorFlow", "OpenAI API", "PostgreSQL", "Redis", "AWS"],
    features: [
      "Natural Language Processing for intent detection",
      "Sentiment analysis for customer情绪",
      "Multi-language support (20+ languages)",
      "Seamless CRM integration",
      "Real-time analytics dashboard",
      "Custom knowledge base training",
      "Voice support capabilities",
      "Automated ticket routing"
    ],
    results: [
      "70% reduction in support tickets",
      "95% customer satisfaction rating",
      "60% cost savings",
      "24/7/365 availability"
    ],
    link: "#",
  },
  {
    id: 2,
    slug: "marketing-automation-suite",
    title: "Marketing Automation Suite",
    category: "Automation",
    shortDescription: "Comprehensive automation platform that increased marketing efficiency by 3x for enterprise clients.",
    description: "A comprehensive marketing automation platform that streamlines marketing operations, from lead generation to conversion. Features include lead scoring, email automation, social media management, and an analytics dashboard.",
    fullDescription: `This enterprise-grade marketing automation suite was built to address the complex needs of growing businesses. It combines multiple marketing channels into a unified platform, enabling marketing teams to create, manage, and track campaigns across all touchpoints.

Key capabilities include:
- Visual workflow builder
- Advanced lead scoring algorithms
- A/B testing for emails and landing pages
- Social media scheduling and analytics
- CRM synchronization
- Marketing attribution tracking

The platform serves over 100 enterprise clients and has processed over 50 million customer interactions.`,
    tags: ["Automation", "Node.js", "AWS", "React"],
    image: "linear-gradient(135deg, #ED841D 0%, #34D399 100%)",
    techStack: ["Node.js", "React", "AWS Lambda", "DynamoDB", "SendGrid", "Stripe"],
    features: [
      "Visual workflow builder",
      "Advanced lead scoring",
      "Email automation & templates",
      "Social media management",
      "Landing page builder",
      "Analytics & reporting",
      "CRM integration",
      "A/B testing"
    ],
    results: [
      "3x increase in marketing efficiency",
      "50+ enterprise clients",
      "50M+ customer interactions",
      "40% improvement in conversion rates"
    ],
    link: "#",
  },
  {
    id: 3,
    slug: "saas-revenue-platform",
    title: "SaaS Revenue Platform",
    category: "SaaS",
    shortDescription: "Data-driven revenue operations platform helping startups scale their sales and billing processes.",
    description: "A comprehensive revenue operations platform designed for SaaS companies. It handles subscription management, invoicing, revenue recognition, and provides actionable insights for growth.",
    fullDescription: `Built specifically for SaaS businesses, this revenue operations platform addresses the unique challenges of subscription-based revenue. From billing and invoicing to revenue recognition and forecasting, the platform provides a complete solution for managing recurring revenue.

The platform integrates with popular payment processors and accounting systems, ensuring seamless financial operations while providing real-time visibility into revenue metrics and trends.

Core modules:
- Subscription management
- Usage-based billing
- Revenue recognition (ASC 606 compliant)
- Invoice generation & delivery
- Payment processing
- Revenue forecasting
- Customer usage analytics`,
    tags: ["SaaS", "React", "Python", "PostgreSQL"],
    image: "linear-gradient(135deg, #34D399 0%, #1AD4D4 100%)",
    techStack: ["React", "Python", "Django", "PostgreSQL", "Stripe", "QuickBooks", "AWS"],
    features: [
      "Flexible subscription plans",
      "Usage-based billing",
      "Multi-currency support",
      "Revenue analytics",
      "Invoice management",
      "Payment retry automation",
      "Customer portal",
      "Revenue forecasting"
    ],
    results: [
      "$10M+ processed monthly",
      "99.99% uptime",
      "50+ SaaS companies using platform",
      "30% reduction in churn"
    ],
    link: "#",
  },
  {
    id: 4,
    slug: "data-processing-pipeline",
    title: "Data Processing Pipeline",
    category: "AI",
    shortDescription: "Real-time data processing pipeline handling millions of events daily with anomaly detection.",
    description: "A robust real-time data processing pipeline capable of handling millions of events per day. Built with Apache Kafka and Spark, it includes custom ML models for anomaly detection and predictive analytics.",
    fullDescription: `This enterprise data processing pipeline was designed to handle the massive scale of data operations for a Fortune 500 company. It processes millions of events daily while maintaining sub-second latency for time-sensitive operations.

The pipeline includes:
- Real-time event processing
- Custom ML models for anomaly detection
- Data validation and cleansing
- Automated alerting
- Historical data archival
- Multi-destination routing

Built on modern data infrastructure, the system scales automatically based on load and provides comprehensive monitoring and alerting for operational excellence.`,
    tags: ["AI", "Apache Kafka", "Spark", "Python"],
    image: "linear-gradient(135deg, #1AD4D4 0%, #34D399 100%)",
    techStack: ["Apache Kafka", "Apache Spark", "Python", "TensorFlow", "Kubernetes", "Prometheus", "Grafana"],
    features: [
      "Real-time event processing",
      "ML-powered anomaly detection",
      "Auto-scaling",
      "Data validation",
      "Automated alerting",
      "Historical data archival",
      "Multi-destination routing",
      "Comprehensive monitoring"
    ],
    results: [
      "10M+ events processed daily",
      "99.99% uptime",
      "< 100ms latency",
      "60% reduction in incidents"
    ],
    link: "#",
  },
  {
    id: 5,
    slug: "business-intelligence-dashboard",
    title: "Business Intelligence Dashboard",
    category: "Consulting",
    shortDescription: "Custom BI dashboard providing real-time insights for executive decision-making.",
    description: "A comprehensive business intelligence dashboard that transforms raw data into actionable insights. Features custom visualizations, automated reporting, and KPI tracking for executive teams.",
    fullDescription: `This custom-built BI dashboard was developed to address the specific needs of executive leadership teams. It consolidates data from multiple sources into a unified interface, providing real-time visibility into business performance.

The dashboard features:
- Custom data visualizations
- Interactive drill-down capabilities
- Automated report generation
- KPI tracking and alerts
- Role-based access control
- Mobile-responsive design
- Integration with 50+ data sources

Designed with usability in mind, the interface allows non-technical users to explore data and discover insights without requiring analyst support.`,
    tags: ["React", "D3.js", "Node.js", "MongoDB"],
    image: "linear-gradient(135deg, #ED841D 0%, #1AD4D4 100%)",
    techStack: ["React", "D3.js", "Node.js", "MongoDB", "GraphQL", "AWS Redshift"],
    features: [
      "Custom visualizations",
      "Interactive dashboards",
      "Automated reporting",
      "KPI tracking",
      "Real-time updates",
      "Data drill-down",
      "Mobile responsive",
      "50+ integrations"
    ],
    results: [
      "80% reduction in reporting time",
      "40+ enterprise clients",
      "10x faster data access",
      "35% improvement in decisions"
    ],
    link: "#",
  },
  {
    id: 6,
    slug: "ecommerce-automation-platform",
    title: "E-commerce Automation Platform",
    category: "Automation",
    shortDescription: "End-to-end automation for e-commerce operations including inventory, orders, and customer communication.",
    description: "A comprehensive automation platform that streamlines all aspects of e-commerce operations. From inventory management to order processing and customer communication, this platform handles it all.",
    fullDescription: `This e-commerce automation platform was built to address the operational challenges faced by online retailers. It provides end-to-end automation for:

- Inventory management and sync
- Order processing and fulfillment
- Customer communication
- Returns and refunds processing
- Financial reporting
- Multi-channel selling

The platform integrates with all major e-commerce platforms including Shopify, WooCommerce, and Amazon, enabling merchants to manage their entire operation from a single dashboard.`,
    tags: ["Automation", "Python", "React", "Shopify API"],
    image: "linear-gradient(135deg, #34D399 0%, #ED841D 100%)",
    techStack: ["Python", "React", "Django", "Shopify API", "WooCommerce API", "Amazon Seller API", "PostgreSQL"],
    features: [
      "Inventory sync across channels",
      "Automated order processing",
      "Customer communication automation",
      "Returns management",
      "Financial reporting",
      "Multi-channel integration",
      "Low stock alerts",
      "Price optimization"
    ],
    results: [
      "75% reduction in manual work",
      "200+ active merchants",
      "50% faster order processing",
      "30% increase in sales"
    ],
    link: "#",
  },
];

export const categories = ["All", "AI", "Automation", "SaaS", "Consulting"];

export function getProjectBySlug(slug: string) {
  return projects.find(p => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit: number = 3) {
  const current = getProjectBySlug(currentSlug);
  if (!current) return [];
  
  return projects
    .filter(p => p.slug !== currentSlug)
    .slice(0, limit);
}
