export interface Project {
  slug: string
  title: string
  category: string
  year: string
  description: string
  technologies: string[]
  highlights: string[]
  github?: string
}

export const projects: Project[] = [
  {
    slug: 'phd-research-proposal',
    title: 'Neuro-Symbolic Causal Compiler (NS-C²)',
    category: 'Research Proposal',
    year: '2025',
    description: 'PhD research proposal focusing on bridging the Latent-to-Logic Gap between neural representations and causal reasoning structures for autonomous systems.',
    technologies: ['Causal Inference', 'Representation Learning', 'JEPA', 'World Models', 'SCM', 'Probabilistic Programming'],
    highlights: [
      'Addressing the Latent-to-Logic Gap in AI systems',
      'Compiling JEPA-style latent prediction into explicit causal models',
      'Enabling counterfactual reasoning and long-horizon planning',
      'Focus on autonomous driving and robotic manipulation domains',
    ],
  },
  {
    slug: 'llama-sentiment-peft',
    title: 'Llama-3.2 Sentiment Analysis',
    category: 'Machine Learning',
    year: '2024',
    description: 'Fine-tuned Llama-3.2 Instruct models using parameter-efficient fine-tuning techniques (IA3 and LoRA). Benchmarked against QLoRA on approximately 944,000 sentiment examples.',
    technologies: ['Python', 'PyTorch', 'Transformers', 'PEFT', 'LoRA', 'IA3', 'Google Cloud'],
    highlights: [
      'Trained on ~944,000 sentiment examples',
      'Implemented IA3 and LoRA fine-tuning strategies',
      'Conducted confusion-matrix error analysis and bias diagnostics',
      'Managed end-to-end training workflow on Google Cloud',
    ],
  },
  {
    slug: 'fma-machine-learning',
    title: 'FMA Music Genre Classification',
    category: 'Machine Learning',
    year: '2024',
    description: 'End-to-end machine learning pipeline for music genre classification using the Free Music Archive dataset containing over 100,000 tracks.',
    technologies: ['Python', 'Librosa', 'Scikit-learn', 'NumPy', 'Pandas'],
    highlights: [
      'Processed and analyzed 100,000+ audio tracks',
      'Extracted audio features using Librosa and Echonest',
      'Built baseline genre classifiers for reference performance',
      'Implemented comprehensive feature engineering pipeline',
    ],
  },
  {
    slug: 'ai-search-tsp',
    title: 'AI Search Algorithms for TSP',
    category: 'Artificial Intelligence',
    year: '2024',
    description: 'Implementation of hill-climbing and simulated annealing algorithms for solving the Traveling Salesperson Problem with 50 cities.',
    technologies: ['Python', 'NumPy', 'Optimization', 'Search Algorithms'],
    highlights: [
      'Implemented hill-climbing and simulated annealing algorithms',
      'Solved 50-city TSP under fixed evaluation budget',
      'Conducted repeated trials and convergence analysis',
      'Applied statistical testing to validate results',
    ],
  },
  {
    slug: 'chatstream',
    title: 'ChatStream Real-Time Messaging',
    category: 'Systems',
    year: '2024',
    description: 'Asyncio-based real-time chat system featuring event-driven architecture with custom binary protocol for efficient communication.',
    technologies: ['Python', 'Asyncio', 'Binary Protocols', 'Networking'],
    highlights: [
      'Event-driven client-server coordination',
      'Custom binary protocol for efficient data transfer',
      'Room and user state management',
      'Private and multi-room secure messaging',
    ],
  },
]
