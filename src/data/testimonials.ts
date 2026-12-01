export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  logo: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Working with oxstudio was transformative. They didn\'t just design our brand — they captured our soul. The attention to detail and creative vision exceeded every expectation.',
    author: 'Sarah Chen',
    role: 'CEO',
    company: 'Elevate Financial',
    logo: 'https://logo.clearbit.com/stripe.com',
  },
  {
    id: '2',
    quote: 'The team\'s ability to translate complex ideas into elegant visual solutions is unmatched. Our conversion rates tripled after the redesign.',
    author: 'Marcus Rivera',
    role: 'Head of Product',
    company: 'Pulse Health',
    logo: 'https://logo.clearbit.com/notion.so',
  },
  {
    id: '3',
    quote: 'From concept to launch, every step was met with professionalism, creativity, and genuine passion. They truly care about the work they produce.',
    author: 'Aisha Patel',
    role: 'Creative Director',
    company: 'Aurora Studios',
    logo: 'https://logo.clearbit.com/slack.com',
  },
  {
    id: '4',
    quote: 'The packaging design they created for us became our biggest marketing asset. Customers literally keep our boxes as decoration.',
    author: 'James Thornton',
    role: 'Founder',
    company: 'Bloom Beauty',
    logo: 'https://logo.clearbit.com/shopify.com',
  },
  {
    id: '5',
    quote: 'oxstudio brought our game characters to life in ways we couldn\'t have imagined. Their illustrations became the face of our brand.',
    author: 'Yuki Tanaka',
    role: 'Art Director',
    company: 'Velvet Games',
    logo: 'https://logo.clearbit.com/discord.com',
  },
];
