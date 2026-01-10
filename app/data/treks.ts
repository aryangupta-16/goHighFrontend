export interface Trek {
  id: string;
  name: string;
  location: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Expert';
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  highlights: string[];
}

export const featuredTreks: Trek[] = [
  {
    id: '1',
    name: 'Chadar Trek',
    location: 'Ladakh, Jammu & Kashmir',
    duration: '9 Days',
    difficulty: 'Hard',
    price: 18999,
    rating: 4.9,
    reviews: 342,
    image: '/assets/treks/chadar.jpg',
    description: 'Walk on the frozen Zanskar River and experience one of the most unique winter treks in the world.',
    highlights: ['Frozen waterfall', 'Ice caves', 'Zanskar River']
  },
  {
    id: '2',
    name: 'Valley of Flowers Trek',
    location: 'Uttarakhand',
    duration: '6 Days',
    difficulty: 'Moderate',
    price: 12499,
    rating: 4.8,
    reviews: 456,
    image: '/assets/treks/valley-of-flowers.jpg',
    description: 'Explore the UNESCO World Heritage Site blooming with hundreds of alpine flowers.',
    highlights: ['Alpine meadows', 'Hemkund Sahib', 'Rare flora']
  },
  {
    id: '3',
    name: 'Roopkund Trek',
    location: 'Uttarakhand',
    duration: '8 Days',
    difficulty: 'Hard',
    price: 15999,
    rating: 4.7,
    reviews: 289,
    image: '/assets/treks/roopkund.jpg',
    description: 'Discover the mysterious skeletal lake surrounded by snow-capped peaks and lush meadows.',
    highlights: ['Mystery Lake', 'Bedni Bugyal', 'Oak forests']
  },
  {
    id: '4',
    name: 'Kashmir Great Lakes',
    location: 'Jammu & Kashmir',
    duration: '8 Days',
    difficulty: 'Moderate',
    price: 14999,
    rating: 4.9,
    reviews: 523,
    image: '/assets/treks/kashmir-lakes.jpg',
    description: 'Trek through pristine alpine lakes, flower-filled meadows, and mountain passes.',
    highlights: ['7 Alpine lakes', 'Gadsar Pass', 'Sonamarg views']
  },
  {
    id: '5',
    name: 'Hampta Pass Trek',
    location: 'Himachal Pradesh',
    duration: '5 Days',
    difficulty: 'Moderate',
    price: 9999,
    rating: 4.8,
    reviews: 387,
    image: '/assets/treks/hampta-pass.jpg',
    description: 'Cross from the lush Kullu Valley to the barren Lahaul Valley via the dramatic Hampta Pass.',
    highlights: ['Chandratal Lake', 'Lush valleys', 'Mountain pass']
  },
  {
    id: '6',
    name: 'Kedarkantha Trek',
    location: 'Uttarakhand',
    duration: '6 Days',
    difficulty: 'Easy',
    price: 8499,
    rating: 4.6,
    reviews: 612,
    image: '/assets/treks/kedarkantha.jpg',
    description: 'Perfect winter trek offering 360-degree views of Himalayan peaks from the summit.',
    highlights: ['Summit views', 'Snow trek', 'Pine forests']
  }
];

export const allTreks: Trek[] = [...featuredTreks];
