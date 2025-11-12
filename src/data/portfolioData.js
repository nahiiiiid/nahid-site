import {
  Hash, Code, Activity, Layers, BookOpen, Star,
} from "lucide-react";

export const personalData = {
  name: "Nahid Hasan Saikot",
  title: "Programmer | ML Engineer",
  email: "nahidhasansaikot@gmail.com",
  github: "github.com/nahiiiiid",
  linkedin: "linkedin.com/in/nahiiiiid",
  whatsapp: "+1234567890",
  coverPhotoUrl: "https://placehold.co/1200x300/1e293b/ffffff?text=Professional+Cover+Photo+Area",
  profilePhotoUrl: "https://placehold.co/150x150/000/fff?text=Nahid",
  codingProfiles: [
    { name: "Codeforces", url: "https://codeforces.com/profile/nahiiiiid", icon: Hash },
    { name: "LeetCode", url: "https://leetcode.com/nahiiiiid", icon: Code },
    { name: "Kaggle", url: "https://kaggle.com/nahiiiiid", icon: Activity },
  ]
};

export const insightsText = `
### Summary
A highly dedicated and results-oriented Programmer with expertise in Machine Learning, Full Stack Development, and Complex System Engineering. I thrive on solving intricate problems and leveraging cutting-edge technologies to build scalable and robust applications. My philosophy is rooted in clean, efficient code and continuous learning, drawing inspiration from open-source culture and top-tier development environments like VS Code.

### Core Skills
- **Machine Learning:** Deep proficiency in LLMs, RAG systems, Computer Vision, and classic ML algorithms using PyTorch and TensorFlow.
- **Backend:** Expert in Django/Flask for scalable API design, leveraging PostgreSQL and MongoDB for data persistence, and containerization with Docker.
- **Frontend:** Experienced in building responsive, modern user interfaces with React, TypeScript, and Tailwind CSS, focusing on performance and state management (Redux/Context).

### Experience Highlights
(Detailed tree view available in the 'Experience' section)
I have spent X years in the industry, contributing to key projects involving ML model deployment, large-scale data processing pipelines, and full-stack application development.

### Education
(Detailed tree view available in the 'Education' section)
I hold a degree in Computer Science, focusing on advanced algorithms and artificial intelligence. My academic journey provided a strong foundation for my professional career.

### Research & Publications
I have contributed to research in [Area 1] and [Area 2], focusing on optimizing [Specific Metric]. My work is published in [Journal/Conference Name].

---
*This section serves as a comprehensive textual CV, detailing the breadth of my technical and academic background.*
`;

export const experiences = [
  {
    company: "Acme Tech Solutions",
    link: "#",
    years: "2021 - Present",
    role: "Senior ML Engineer",
    description: [
      "Designed and deployed Retrieval-Augmented Generation (RAG) pipelines for enterprise knowledge base indexing.",
      "Optimized PyTorch model inference speed by 40% using quantization and TensorRT integration.",
      "Led a cross-functional team in migrating legacy APIs to a modern, scalable Django/DRF microservice architecture.",
    ],
    tools: ["Python", "PyTorch", "TensorFlow", "RAG", "Django", "Docker", "PostgreSQL"],
  },
  {
    company: "Innovate AI Lab",
    link: "#",
    years: "2019 - 2021",
    role: "Full Stack Developer",
    description: [
      "Developed a real-time data visualization dashboard using React and D3.js.",
      "Implemented OAuth2 and JWT authentication mechanisms for secure user access.",
      "Managed MongoDB clusters and performed schema migrations for large datasets.",
    ],
    tools: ["React", "TypeScript", "Flask", "MongoDB", "Tailwind CSS", "JWT", "Redis"],
  },
];

export const skillsData = {
  "Machine Learning Skills": {
    tools: [
      { name: "Python", icon: Code, color: "bg-blue-600" },
      { name: "PyTorch", icon: Star, color: "bg-orange-500" },
      { name: "TensorFlow", icon: Star, color: "bg-amber-600" },
      { name: "Scikit-learn", icon: Star, color: "bg-yellow-500" },
      { name: "Keras", icon: Star, color: "bg-red-500" },
      { name: "NumPy", icon: Star, color: "bg-indigo-500" },
      { name: "Pandas", icon: Star, color: "bg-emerald-500" },
    ],
    concepts: [
      { concept: "RAG", description: "Retrieval-Augmented Generation for enhanced LLM responses with external knowledge bases." },
      { concept: "LLM", description: "Large Language Models fine-tuning, prompt engineering, and deployment." },
      { concept: "Computer Vision", description: "Image classification, object detection, segmentation using CNNs and transformers." },
      { concept: "NLP", description: "Natural Language Processing, sentiment analysis, text generation, and embeddings." },
    ],
  },
  "Backend Development Skills": {
    tools: [
      { name: "Django", icon: Layers, color: "bg-green-600" },
      { name: "Flask", icon: Layers, color: "bg-gray-600" },
      { name: "SQL", icon: Layers, color: "bg-blue-400" },
      { name: "PostgreSQL", icon: Layers, color: "bg-indigo-600" },
      { name: "MongoDB", icon: Layers, color: "bg-green-500" },
      { name: "Redis", icon: Layers, color: "bg-red-700" },
      { name: "Docker", icon: Layers, color: "bg-sky-500" },
    ],
    concepts: [
      { concept: "API Design", description: "RESTful APIs, GraphQL, API versioning, authentication, and documentation." },
      { concept: "Database Designing", description: "Schema design, normalization, indexing, query optimization, and migrations." },
      { concept: "Microservices", description: "Service architecture, inter-service communication, containerization, orchestration." },
      { concept: "Authentication", description: "JWT, OAuth2, session management, role-based access control." },
    ],
  },
  "Frontend Development Skills": {
    tools: [
      { name: "HTML5", icon: BookOpen, color: "bg-orange-500" },
      { name: "CSS3", icon: BookOpen, color: "bg-blue-500" },
      { name: "JavaScript", icon: BookOpen, color: "bg-yellow-500" },
      { name: "React", icon: BookOpen, color: "bg-sky-400" },
      { name: "TypeScript", icon: BookOpen, color: "bg-blue-700" },
      { name: "Tailwind CSS", icon: BookOpen, color: "bg-teal-500" },
    ],
    concepts: [
      { concept: "Responsive Design", description: "Mobile-first approach, flexbox, grid, media queries for all screen sizes." },
      { concept: "State Management", description: "Redux, Context API, component state management and data flow." },
      { concept: "Performance", description: "Code splitting, lazy loading, optimization techniques, lighthouse scores." },
    ],
  },
};

export const projectsData = [
  {
    type: "Machine Learning Project",
    name: "Autonomous RAG System",
    description: "Developed an open-source RAG framework that connects to various document stores and utilizes fine-tuned LLMs for complex querying.",
    tools: ["PyTorch", "Faiss", "LangChain", "Flask", "Docker"],
    github: "#",
    demo: "#",
    imagePlaceholder: "https://placehold.co/400x250/1f2937/ffffff?text=ML+Project+Screenshot",
  },
  {
    type: "Full Stack Project",
    name: "Dev Portfolio Builder",
    description: "A comprehensive SaaS application allowing developers to generate and host their portfolios instantly using modern React and Django REST Framework.",
    tools: ["React", "Django", "PostgreSQL", "Tailwind CSS", "TypeScript"],
    github: "#",
    demo: "#",
    imagePlaceholder: "https://placehold.co/400x250/1f2937/ffffff?text=Full+Stack+Project+Screenshot",
  },
  {
    type: "Complex Engineering Project",
    name: "Real-Time Geo-Spatial Processor",
    description: "Engineered a high-throughput data processing pipeline using Redis streams and Python workers to process and visualize 1M+ geo-spatial events per second.",
    tools: ["Python", "Redis", "Kafka", "Go", "Docker Compose"],
    github: "#",
    demo: "#",
    imagePlaceholder: "https://placehold.co/400x250/1f2937/ffffff?text=Engineering+Project+Screenshot",
  },
];

export const educationData = [
  {
    institution: "Massachusetts Institute of Technology (MIT)",
    link: "#",
    years: "2016 - 2020",
    degree: "B.Sc. in Computer Science (Artificial Intelligence)",
    description: [
      "GPA: 3.9/4.0",
      "Focused on advanced algorithms, deep learning, and parallel computing.",
      "Thesis: 'Optimizing Transformer Architectures for Low-Resource Languages'.",
    ],
    logoPlaceholder: "https://placehold.co/50x50/1f2937/ffffff?text=MIT",
  },
  {
    institution: "Local College Name",
    link: "#",
    years: "2014 - 2016",
    degree: "Higher Secondary School Certificate",
    description: [
      "Major: Science (Physics, Chemistry, Mathematics)",
      "Achieved top score in national examinations.",
    ],
    logoPlaceholder: "https://placehold.co/50x50/1f2937/ffffff?text=LHS",
  },
];
