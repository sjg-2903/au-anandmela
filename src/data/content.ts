import type { RegionId } from './regions';
import { DEFAULT_STATES, type StateInfo } from './states';

/* ------------------------------------------------------------------ *
 *  EDITABLE CONTENT                                                   *
 *  Everything the organising committee may need to change lives here  *
 *  (or can be edited live in the Admin panel at  #/admin ).           *
 *  Empty strings are intentionally shown as "To be announced".        *
 * ------------------------------------------------------------------ */

export interface EventInfo {
  /** ISO date-time e.g. "2026-02-14T10:00". Leave empty until officially confirmed – the countdown only appears once set. */
  date: string;
  dateLabel: string;
  timings: string;
  venue: string;
  registrationUrl: string;
  registrationNote: string;
  entry: string;
  campusMapUrl: string;
  guidelines: string[];
  contactName: string;
  contactAddress: string;
  contactEmail: string;
  contactPhone: string;
  instagram: string;
  /** Get Involved form links. Empty = “To be announced” on the site (official SSF-approved forms only). */
  volunteerUrl: string;
  stallUrl: string;
  donateUrl: string;
}

export type ClubStatus = 'placeholder' | 'concept' | 'confirmed';
export interface Club {
  id: string;
  name: string;
  logo: string; // image URL or data-URI; empty = generated monogram
  region: RegionId;
  state: string;
  element: string;
  description: string;
  experience: string;
  stall: string;
  status: ClubStatus;
}

export type ActivityCategory =
  | 'Traditional games' | 'Arts & crafts' | 'Food experiences' | 'Music & dance'
  | 'Storytelling' | 'Cultural activities' | 'Creative workshops' | 'Talent showcases';

export interface Activity {
  id: string;
  category: ActivityCategory;
  name: string;
  blurb: string;
  region: RegionId | 'all';
  club: string;
  participation: string;
  status: 'concept' | 'confirmed';
}

export const GALLERY_CATEGORIES = [
  'All', 'Indian Wonderland', 'North India', 'South India', 'East & Northeast India', 'West India',
  'Club Activities', 'Behind the Scenes', 'Previous Anandmela Editions',
] as const;

export type SceneKey = RegionId | 'arrival' | 'passport' | 'stall' | 'empty';
export interface GalleryItem {
  id: string;
  category: Exclude<(typeof GALLERY_CATEGORIES)[number], 'All'>;
  title: string;
  caption: string;
  /** Real photograph URL. When empty, an illustrated concept preview (scene) is shown. */
  src: string;
  scene: SceneKey;
  shape: 'tall' | 'wide' | 'square';
}

export interface Faq { q: string; a: string }

export interface Content {
  event: EventInfo;
  clubs: Club[];
  activities: Activity[];
  states: StateInfo[];
  gallery: GalleryItem[];
  faqs: Faq[];
}

export const TBA = 'To be announced';

const event: EventInfo = {
  date: '',
  dateLabel: '',
  timings: '6:00 PM – 8:00 PM',
  venue: '',
  registrationUrl: '',
  registrationNote: '',
  entry: '',
  campusMapUrl: '',
  guidelines: [],
  contactName: 'Social Service Forum (SSF)',
  contactAddress: 'Ahmedabad University, Ahmedabad, Gujarat, India',
  contactEmail: '',
  contactPhone: '',
  instagram: '',
  volunteerUrl: '',
  stallUrl: '',
  donateUrl: '',
};

const regionCycle: RegionId[] = ['north', 'south', 'east', 'west'];

const conceptClubs: Club[] = [
  { id: 'club-01', name: 'Fine Arts Club (concept example)', logo: '', region: 'west', state: 'Gujarat · Rajasthan', element: 'Bandhani and Leheriya tie-dye patterns',
    description: 'Concept only: a fine-arts club could introduce Bandhani-inspired artwork by connecting the tie-dye dots of Gujarat and the waves of Rajasthani Leheriya with its own craft skills.',
    experience: 'Children might design a dotted pattern on a paper or cloth swatch.', stall: '', status: 'concept' },
  { id: 'club-02', name: 'Sports Club (concept example)', logo: '', region: 'north', state: 'Punjab · Haryana', element: 'Traditional regional games',
    description: 'Concept only: a sports club could introduce traditional regional games, linking each game to the state where it is played.',
    experience: 'Children might try a simple version of a traditional game with friendly volunteers.', stall: '', status: 'concept' },
  { id: 'club-03', name: 'Music Club (concept example)', logo: '', region: 'south', state: 'Kerala · Tamil Nadu', element: 'Traditional instruments',
    description: 'Concept only: a music club could introduce traditional instruments, letting children hear, see and touch them.',
    experience: 'Children might play rhythm patterns on drums or bells.', stall: '', status: 'concept' },
  { id: 'club-04', name: 'Literature Club (concept example)', logo: '', region: 'east', state: 'West Bengal · Assam', element: 'Regional folklore',
    description: 'Concept only: a literature club could introduce regional folklore through short story-telling sessions.',
    experience: 'Children might listen to a folk tale and draw their favourite character.', stall: '', status: 'concept' },
];

const placeholderClubs: Club[] = Array.from({ length: 33 }, (_, i) => {
  const n = i + 5;
  const id = `club-${String(n).padStart(2, '0')}`;
  return {
    id,
    name: `Club ${String(n).padStart(2, '0')} · name to be announced`,
    logo: '',
    region: regionCycle[i % 4],
    state: 'State to be announced',
    element: 'Cultural element to be announced',
    description: 'Placeholder slot. Once the club is confirmed, add its name, logo, the state it explores and the activity it has designed.',
    experience: 'To be announced',
    stall: '',
    status: 'placeholder' as ClubStatus,
  };
});

const clubs: Club[] = [...conceptClubs, ...placeholderClubs];

const activities: Activity[] = [
  { id: 'act-games', category: 'Traditional games', name: 'The Great Game Trail', blurb: 'A route through the four zones where each stop could teach a game played in that part of India.', region: 'all', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-arts', category: 'Arts & crafts', name: 'Pattern & Print Corner', blurb: 'Colour, dots and stamps inspired by Bandhani, block printing and folk painting.', region: 'west', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-food', category: 'Food experiences', name: 'Taste of Four Regions', blurb: 'Child-friendly bites that hint at what is eaten in the north, south, east and west.', region: 'all', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-music', category: 'Music & dance', name: 'Rhythm Circle', blurb: 'Drums, bells and folk steps that move from one region\'s beat to the next.', region: 'south', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-story', category: 'Storytelling', name: 'Folk Tale Tent', blurb: 'A cosy corner where volunteers could tell folk stories from different states.', region: 'east', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-culture', category: 'Cultural activities', name: 'Costume & Mask Studio', blurb: 'Try on colours, masks and crowns that belong to India\'s festivals and dances.', region: 'north', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-workshop', category: 'Creative workshops', name: 'Make-It Workshop', blurb: 'Hands-on making – from paper kites to little lanterns – guided by club volunteers.', region: 'west', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
  { id: 'act-talent', category: 'Talent showcases', name: 'Wonderland Stage', blurb: 'An open stage where children can share a song, dance, poem or trick they love.', region: 'all', club: 'To be confirmed', participation: 'To be confirmed', status: 'concept' },
];

const g = (id: string, category: GalleryItem['category'], title: string, scene: SceneKey, shape: GalleryItem['shape'], caption: string): GalleryItem => ({ id, category, title, caption, src: '', scene, shape });

const gallery: GalleryItem[] = [
  g('g1', 'Indian Wonderland', 'The Arrival Gate', 'arrival', 'wide', 'Concept preview of the grand entrance to Indian Wonderland.'),
  g('g2', 'Indian Wonderland', 'The Wonder Passport', 'passport', 'tall', 'Concept preview of the proposed explorer passport.'),
  g('g3', 'North India', 'The Himalayan Wonderland', 'north', 'wide', 'Concept preview of the northern zone decoration.'),
  g('g4', 'South India', 'The Tropical Wonderland', 'south', 'tall', 'Concept preview of the southern zone decoration.'),
  g('g5', 'East & Northeast India', 'The Green Wonderland', 'east', 'square', 'Concept preview of the east & north-east zone decoration.'),
  g('g6', 'West India', 'The Desert Wonderland', 'west', 'wide', 'Concept preview of the western zone decoration.'),
  g('g7', 'Club Activities', 'Club stall (photo coming soon)', 'stall', 'square', 'Photographs of real club stalls will appear here once the event takes place.'),
  g('g8', 'Behind the Scenes', 'Preparation days (photo coming soon)', 'empty', 'tall', 'Volunteers, painting and making – photographs to be added.'),
  g('g9', 'Previous Anandmela Editions', 'Earlier editions (photo coming soon)', 'empty', 'wide', 'Photographs from previous Anandmela editions will be added by the committee.'),
  g('g10', 'North India', 'Snow and shikara', 'north', 'tall', 'Concept preview – a lake-side corner of the northern zone.'),
  g('g11', 'West India', 'Sunset in the sand', 'west', 'square', 'Concept preview – the setting-sun backdrop of the western zone.'),
  g('g12', 'South India', 'Backwater lanes', 'south', 'wide', 'Concept preview – the water and boat zone of the south.'),
];

const faqs: Faq[] = [
  { q: 'What is Anandmela?', a: 'Anandmela is the annual flagship event organised by the Social Service Forum at Ahmedabad University, bringing children from various NGOs and the university community together for a day of fun and shared experiences – games, creative activities, learning, food, entertainment and talent showcases.' },
  { q: 'Who organises Anandmela?', a: 'Anandmela is organised by the Social Service Forum (SSF) at Ahmedabad University, with support from student volunteers and the university community.' },
  { q: 'What is the theme for 2026?', a: 'Indian Wonderland. The campus will be transformed into four regional zones – North India, South India, East & Northeast India and West India – each with its own decorations, colours and cultural installations.' },
  { q: 'What do the university clubs do?', a: 'Clubs are distributed across the four regions. Each club explores the states of its region, finds a unique cultural, historical, geographical or traditional element, connects it to its own expertise and creates an interactive stall or experience for children.' },
  { q: 'When and where is the event?', a: 'Anandmela 2026 will run from 6:00 PM to 8:00 PM. The official date and venue details will be published here once confirmed by the organisers.' },
  { q: 'How can an NGO register?', a: 'Registration details will be shared here once they are confirmed. You can also use the contact details in the Visit section when they are published.' },
  { q: 'How can I volunteer?', a: 'Use the Volunteer registration link in the Get Involved section. The official form will contain the details and instructions for volunteers.' },
  { q: 'Can I register a stall?', a: 'Yes. Interested individuals, student groups and businesses can use the Stall registration link in the Get Involved section, subject to the event\'s stall guidelines and availability.' },
  { q: 'How can I contribute?', a: 'You can contribute through approved monetary or in-kind donations – they help us arrange activities, materials, refreshments and gifts for the children. Please use the official contribution information shared by SSF in the Get Involved section.' },
  { q: 'Where can I find event updates?', a: 'Follow the Social Service Forum\'s official communication channels for confirmed dates, venue details and announcements.' },
  { q: 'Are the pictures on this website real photographs?', a: 'No. The environments shown are concept illustrations and are labelled as concept previews. Real photographs will be added only when they are available.' },
];

export const DEFAULT_CONTENT: Content = { event, clubs, activities, states: DEFAULT_STATES, gallery, faqs };
