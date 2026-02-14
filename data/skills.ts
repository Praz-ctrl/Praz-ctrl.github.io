export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  category: string
  items: Skill[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Programming Languages',
    items: [
      { name: 'Python', level: 90 },
      { name: 'JavaScript/TypeScript', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'C/C++', level: 70 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    category: 'Frontend Development',
    items: [
      { name: 'React.js / Next.js', level: 88 },
      { name: 'HTML5 / CSS3', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'TypeScript', level: 85 },
    ],
  },
  {
    category: 'Backend & Database',
    items: [
      { name: 'Node.js / Express', level: 82 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 78 },
      { name: 'Redis', level: 70 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    category: 'Data Science & ML',
    items: [
      { name: 'Pandas / NumPy', level: 85 },
      { name: 'Scikit-learn', level: 80 },
      { name: 'TensorFlow / PyTorch', level: 75 },
      { name: 'Data Visualization', level: 82 },
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      { name: 'Linux / Bash', level: 88 },
      { name: 'Git / GitHub', level: 90 },
      { name: 'Docker', level: 78 },
      { name: 'CI/CD', level: 75 },
      { name: 'AWS / Cloud', level: 70 },
    ],
  },
]