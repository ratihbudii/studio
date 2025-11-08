import { Github, Linkedin, Newspaper } from 'lucide-react';

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
];

export const projects = [
    {
        title: 'Customer Churn Prediction',
        description: 'Developed a machine learning model to predict customer churn for a telecom company, achieving 95% accuracy.',
        technologies: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter'],
        image: 'project1',
        codeLink: 'https://github.com',
        demoLink: '#',
    },
    {
        title: 'Sales Forecasting',
        description: 'Time series analysis to forecast sales for the next quarter, improving inventory management.',
        technologies: ['R', 'forecast', 'ggplot2', 'Shiny'],
        image: 'project2',
        codeLink: 'https://github.com',
        demoLink: '#',
    },
    {
        title: 'Sentiment Analysis of Social Media',
        description: 'Analyzed social media data to gauge public sentiment towards a new product launch.',
        technologies: ['Python', 'NLTK', 'TextBlob', 'Seaborn'],
        image: 'project3',
        codeLink: 'https://github.com',
        demoLink: '#',
    }
];

type Skills = {
  [key: string]: { name: string; level: number }[];
};

export const skills: Skills = {
    'Programming Languages': [
        { name: 'Python', level: 90 },
        { name: 'R', level: 80 },
        { name: 'SQL', level: 85 },
        { name: 'JavaScript', level: 60 },
    ],
    'Libraries & Frameworks': [
        { name: 'Scikit-learn', level: 95 },
        { name: 'TensorFlow', level: 75 },
        { name: 'PyTorch', level: 70 },
        { name: 'Pandas', level: 95 },
        { name: 'NumPy', level: 90 },
        { name: 'React', level: 65 },
    ],
    'Tools & Platforms': [
        { name: 'Jupyter', level: 95 },
        { name: 'Docker', level: 70 },
        { name: 'Git & GitHub', level: 90 },
        { name: 'Tableau', level: 80 },
    ]
};

export const blogPosts = [
    {
        title: 'The Rise of Large Language Models',
        date: 'October 26, 2023',
        excerpt: 'A deep dive into the architecture and impact of modern LLMs like GPT-4.',
    },
    {
        title: 'Feature Engineering: The Secret Sauce',
        date: 'September 15, 2023',
        excerpt: 'Exploring techniques and best practices for creating impactful features for machine learning models.',
    },
    {
        title: 'A/B Testing Explained Simply',
        date: 'August 1, 2023',
        excerpt: 'A beginner-friendly guide to understanding and implementing A/B tests for data-driven decisions.',
    }
];

export const socialLinks = [
    { name: 'GitHub', url: 'https://github.com', icon: Github },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
    { name: 'Blog', url: '#blog', icon: Newspaper },
];
