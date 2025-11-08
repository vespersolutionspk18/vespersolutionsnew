import { ProjectData, ProjectListingItem } from './types';
import { sixtProject } from './sixt';
import { techcorpProject } from './techcorp';
import { retailhubProject } from './retailhub';

// All project data indexed by slug
export const projects: Record<string, ProjectData> = {
  'sixt': sixtProject,
  'techcorp': techcorpProject,
  'retailhub': retailhubProject
};

// Project listing items for the main work page
export const projectListings: ProjectListingItem[] = [
  {
    slug: 'sixt',
    title: 'Regional SEO Growth',
    client: 'SIXT',
    services: ['SEO', 'Digital PR'],
    description: 'An extra 3m clicks regionally through SEO',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=2000&h=1125&fit=crop',
    category: 'Car rental',
    color: '#ffa500',
    colSpan: 'col-span-12 lg:col-span-12'
  },
  {
    slug: 'techcorp',
    title: 'Digital PR Campaign',
    client: 'TechCorp',
    services: ['Digital PR', 'Content'],
    description: '340% organic traffic increase through AI-powered SEO',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Technology',
    color: '#cb7b3a',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'retailhub',
    title: 'SEO Strategy',
    client: 'RetailHub',
    services: ['SEO', 'Strategy'],
    description: 'Complete e-commerce redesign driving conversions',
    image: 'https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'E-commerce',
    color: '#d2b59d',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'healthplus',
    title: 'Healthcare Digital Transformation',
    client: 'HealthPlus',
    services: ['Digital Strategy', 'SEO', 'Content'],
    description: 'Revolutionizing patient engagement through digital channels',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Healthcare',
    color: '#90caf9',
    colSpan: 'col-span-12 lg:col-span-12'
  },
  {
    slug: 'luxestay',
    title: 'Luxury Hotel Brand Marketing',
    client: 'LuxeStay',
    services: ['Digital PR', 'Branding'],
    description: 'Elevating brand presence in competitive hospitality market',
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Hospitality',
    color: '#f8bbd0',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'fintech-pro',
    title: 'Financial Services SEO',
    client: 'FinTech Pro',
    services: ['SEO', 'Content Marketing'],
    description: 'Driving qualified leads for fintech startup',
    image: 'https://images.pexels.com/photos/7621136/pexels-photo-7621136.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Finance',
    color: '#c5e1a5',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'edulearn',
    title: 'EdTech Platform Growth',
    client: 'EduLearn',
    services: ['SEO', 'Digital PR', 'Strategy'],
    description: '500% increase in student enrollments through digital marketing',
    image: 'https://images.pexels.com/photos/5905700/pexels-photo-5905700.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Education',
    color: '#ffcc80',
    colSpan: 'col-span-12 lg:col-span-12'
  },
  {
    slug: 'greenenergy',
    title: 'Sustainable Energy Campaign',
    client: 'GreenEnergy Co',
    services: ['Digital PR', 'Content'],
    description: 'Building thought leadership in renewable energy sector',
    image: 'https://images.pexels.com/photos/9875420/pexels-photo-9875420.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Energy',
    color: '#a5d6a7',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'fashionista',
    title: 'Fashion E-commerce Boost',
    client: 'Fashionista',
    services: ['SEO', 'Social Media'],
    description: 'Transforming online presence for luxury fashion brand',
    image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Fashion',
    color: '#f48fb1',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'foodie-delivery',
    title: 'Food Delivery App Launch',
    client: 'Foodie Delivery',
    services: ['Digital Strategy', 'PR', 'SEO'],
    description: 'Successfully launched in 50 cities with data-driven marketing',
    image: 'https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Food & Beverage',
    color: '#ffab91',
    colSpan: 'col-span-12 lg:col-span-12'
  },
  {
    slug: 'proptech',
    title: 'Real Estate Tech Platform',
    client: 'PropTech Solutions',
    services: ['SEO', 'Content', 'Strategy'],
    description: 'Dominating local search for property listings',
    image: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Real Estate',
    color: '#ce93d8',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'fitness-app',
    title: 'Fitness App Growth Strategy',
    client: 'FitLife',
    services: ['Digital PR', 'SEO'],
    description: '2M+ app downloads through integrated digital campaigns',
    image: 'https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Health & Fitness',
    color: '#80deea',
    colSpan: 'col-span-12 lg:col-span-6'
  },
  {
    slug: 'travel-hub',
    title: 'Travel Booking Platform SEO',
    client: 'TravelHub',
    services: ['SEO', 'Content Marketing', 'PR'],
    description: 'Scaling organic bookings across 100+ destinations',
    image: 'https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
    category: 'Travel',
    color: '#b39ddb',
    colSpan: 'col-span-12 lg:col-span-12'
  }
];

// Helper function to get project by slug
export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects[slug];
}

// Helper function to get all project slugs
export function getAllProjectSlugs(): string[] {
  return Object.keys(projects);
}
