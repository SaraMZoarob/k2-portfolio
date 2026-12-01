export interface Milestone {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const milestones: Milestone[] = [
  {
    year: '2005',
    title: 'The Beginning',
    description: 'Founded by Alexzender with a vision to merge art and technology. Started as a one-person operation working from a small studio apartment.',
  },
  {
    year: '2008',
    title: 'First Major Client',
    description: 'Landed our first Fortune 500 client, designing a complete brand overhaul that gained industry recognition.',
    highlight: true,
  },
  {
    year: '2011',
    title: 'Team of 10',
    description: 'Grew to a team of 10 talented designers and developers. Opened our first proper studio space in the heart of the city.',
  },
  {
    year: '2014',
    title: 'International Expansion',
    description: 'Expanded our client base globally, working with brands across Europe and Asia. Won our first Awwwards Site of the Day.',
  },
  {
    year: '2016',
    title: 'Digital Innovation Lab',
    description: 'Launched our innovation lab focused on experimental design and emerging technologies like AR and VR experiences.',
  },
  {
    year: '2018',
    title: '27 Team Members',
    description: 'Reached a milestone of 27 creative team members across design, development, and strategy departments.',
    highlight: true,
  },
  {
    year: '2020',
    title: 'Remote-First Transition',
    description: 'Adapted to the new world with a hybrid remote-first model, maintaining our collaborative culture across continents.',
  },
  {
    year: '2022',
    title: '120+ Clients Served',
    description: 'Surpassed 120 satisfied clients, with a 95% client retention rate. Opened a second creative studio.',
  },
  {
    year: '2024',
    title: 'AI-Enhanced Design',
    description: 'Integrated AI tools into our creative workflow, enhancing our capabilities while maintaining the human touch that defines our work.',
  },
  {
    year: '2025',
    title: 'Next Chapter',
    description: 'Continuing to push boundaries with new services in motion design and immersive experiences. The best is yet to come.',
    highlight: true,
  },
];
