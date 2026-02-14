export interface Project {
  title: string
  description: string
  tech: string[]
  github?: string
  demo?: string
  icon: string
}

export const projects: Project[] = [
  {
    title: 'AI-Powered Analytics Dashboard',
    description: 'Real-time data analytics platform with machine learning insights, featuring interactive visualizations and predictive modeling capabilities.',
    tech: ['Python', 'React', 'TensorFlow', 'PostgreSQL'],
    github: 'https://github.com/yourusername/project1',
    demo: 'https://demo-link.com',
    icon: '📊',
  },
  {
    title: 'DevOps Automation Suite',
    description: 'Comprehensive CI/CD pipeline automation tool with Docker containerization, automated testing, and deployment workflows.',
    tech: ['Node.js', 'Docker', 'GitHub Actions', 'AWS'],
    github: 'https://github.com/yourusername/project2',
    icon: '🚀',
  },
  {
    title: 'Full-Stack E-commerce Platform',
    description: 'Modern e-commerce solution with payment integration, inventory management, and real-time order tracking system.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'Stripe'],
    github: 'https://github.com/yourusername/project3',
    demo: 'https://demo-link.com',
    icon: '🛒',
  },
  {
    title: 'Linux System Monitor',
    description: 'Advanced system monitoring tool for Linux servers with real-time metrics, alerts, and performance optimization suggestions.',
    tech: ['Python', 'Bash', 'Flask', 'Redis'],
    github: 'https://github.com/yourusername/project4',
    icon: '🐧',
  },
  {
    title: 'Database Query Optimizer',
    description: 'Intelligent SQL query optimization tool that analyzes and suggests improvements for database performance.',
    tech: ['Python', 'PostgreSQL', 'React', 'FastAPI'],
    github: 'https://github.com/yourusername/project5',
    icon: '🗄️',
  },
  {
    title: 'Machine Learning Model Hub',
    description: 'Centralized platform for training, versioning, and deploying ML models with automated hyperparameter tuning.',
    tech: ['Python', 'PyTorch', 'Docker', 'MLflow'],
    github: 'https://github.com/yourusername/project6',
    demo: 'https://demo-link.com',
    icon: '🤖',
  },
]