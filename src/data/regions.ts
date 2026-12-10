export type RegionId = 'north' | 'south' | 'east' | 'west';

export interface Region {
  id: RegionId;
  name: string;
  short: string;
  world: string;
  tagline: string;
  blurb: string;
  palette: { main: string; accent: string; light: string; dark: string; extra: string; names: string };
  decorations: string[];
  effects: string[];
  /** map ids (slugs) that belong to this zone on the illustrated map */
  mapIds: string[];
  clubFocus: string;
}

export const REGIONS: Region[] = [
  {
    id: 'north',
    name: 'North India',
    short: 'North',
    world: 'The Himalayan Wonderland',
    tagline: 'Where snow-peaks touch the sky',
    blurb:
      'Step into a world of snow-capped peaks, whispering pines, still lakes and fluttering prayer flags. The northern zone is dressed in ice blue, white, silver and navy.',
    palette: { main: '#2a5fa8', accent: '#8fd0f0', light: '#eaf6fd', dark: '#0d1b3a', extra: '#c9d3dc', names: 'Ice blue · White · Silver · Navy' },
    decorations: [
      'Snow-covered mountains at different heights',
      'Giant pine trees',
      'Kashmiri shikara on a lake-like landscape',
      'Snow-covered cottage',
      'Giant yak',
      'Colourful Ladakhi prayer flags',
    ],
    effects: ['Slowly falling snow', 'Moving clouds', 'Floating snowflakes', 'Gentle lake animation', 'Soft mountain ambience'],
    mapIds: ['jammu-and-kashmir', 'ladakh', 'himachal-pradesh', 'punjab', 'haryana', 'uttarakhand', 'uttar-pradesh', 'delhi', 'chandigarh'],
    clubFocus: 'Clubs allocated here explore the northern states and turn what they find into stalls.',
  },
  {
    id: 'south',
    name: 'South India',
    short: 'South',
    world: 'The Tropical Wonderland',
    tagline: 'Temples, backwaters and golden light',
    blurb:
      'Coconut palms sway beside snake boats, brass lamps glow before temple gateways and flower carpets bloom on the ground. The southern zone glows in turmeric, burnt orange, coconut green, cream and gold.',
    palette: { main: '#e8a317', accent: '#d9541e', light: '#fff2d1', dark: '#4e2308', extra: '#4f8f3a', names: 'Turmeric · Burnt orange · Coconut green · Cream · Gold' },
    decorations: [
      'Giant Kathakali face',
      'Kerala snake boat',
      'Coconut trees and banana leaves',
      'South Indian temple-inspired architecture',
      'Decorated elephant',
      'Traditional brass lamps',
      'Floral Pookalam',
    ],
    effects: ['Moving tropical leaves', 'Floating flower petals', 'Animated water', 'Softly glowing lamps', 'Gentle sea-breeze motion'],
    mapIds: ['kerala', 'tamil-nadu', 'karnataka', 'andhra-pradesh', 'telangana', 'puducherry'],
    clubFocus: 'Clubs allocated here explore the southern states and turn what they find into stalls.',
  },
  {
    id: 'east',
    name: 'East & Northeast India',
    short: 'East & NE',
    world: 'The Green Wonderland',
    tagline: 'Rivers, rain, tea and rainforest',
    blurb:
      'A bamboo gateway opens onto waterfalls, tea terraces, misty hills and creatures of the forest. The eastern zone is painted in emerald green, crimson red, ivory and yellow.',
    palette: { main: '#0f8a5f', accent: '#c0222f', light: '#fbf5e0', dark: '#06301f', extra: '#f4c430', names: 'Emerald · Crimson · Ivory · Yellow' },
    decorations: [
      'Bamboo entrance',
      'Giant leaves and creepers',
      'One-horned rhinoceros',
      'Royal Bengal tiger',
      'Waterfall installation',
      'Chhau masks',
      'Hanging fish',
      'Layered tea gardens',
      'Traditional bamboo hut',
    ],
    effects: ['Flowing waterfall', 'Moving leaves', 'Floating butterflies', 'Gentle mist', 'Animated tea garden'],
    mapIds: ['west-bengal', 'odisha', 'bihar', 'jharkhand', 'chhattisgarh', 'assam', 'arunachal-pradesh', 'nagaland', 'manipur', 'mizoram', 'tripura', 'meghalaya', 'sikkim'],
    clubFocus: 'Clubs allocated here explore the eastern and north-eastern states and turn what they find into stalls.',
  },
  {
    id: 'west',
    name: 'West India',
    short: 'West',
    world: 'The Desert Wonderland',
    tagline: 'Sunsets, sand and a riot of colour',
    blurb:
      'A giant sun sinks behind dunes while camels, kites, puppets and painted pots fill the sand. The western zone burns in mustard, terracotta, Rani pink, purple and beige.',
    palette: { main: '#e3a62a', accent: '#e0218a', light: '#f8ead0', dark: '#3d1330', extra: '#6a2c91', names: 'Mustard · Terracotta · Rani pink · Purple · Beige' },
    decorations: [
      'Decorated camel',
      'Giant Hawa Mahal-inspired facade',
      'Traditional Rajasthani puppets',
      'Desert dunes and a huge setting sun',
      'Colourful kites',
      'Dandiya sticks',
      'Oversized painted matkas',
      'Gujarati Bhunga hut',
      'Bandhani and Leheriya patterns',
    ],
    effects: ['Moving desert sand', 'Floating kites', 'Animated puppets', 'Moving colourful fabric', 'Warm sunset lighting'],
    mapIds: ['rajasthan', 'gujarat', 'maharashtra', 'goa', 'madhya-pradesh', 'dadra-and-nagar-haveli-and-daman-and-diu'],
    clubFocus: 'Clubs allocated here explore the western states and turn what they find into stalls.',
  },
];

export const regionById = (id: RegionId) => REGIONS.find((r) => r.id === id)!;
export const regionOfMapId = (mapId: string): Region | undefined => REGIONS.find((r) => r.mapIds.includes(mapId));
