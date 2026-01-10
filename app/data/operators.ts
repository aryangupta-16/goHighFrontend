export interface Operator {
  id: string;
  name: string;
  logo: string;
  rating: number;
  reviews: number;
  treksOffered: number;
  yearsExperience: number;
  specialization: string;
  location: string;
  verified: boolean;
  description: string;
}

export const featuredOperators: Operator[] = [
  {
    id: '1',
    name: 'Indiahikes',
    logo: '/assets/operators/indiahikes.jpg',
    rating: 4.9,
    reviews: 2847,
    treksOffered: 52,
    yearsExperience: 12,
    specialization: 'Himalayan Treks',
    location: 'Pan-India',
    verified: true,
    description: 'India\'s most trusted trekking company with responsible travel practices and expert local guides.'
  },
  {
    id: '2',
    name: 'Trek The Himalayas',
    logo: '/assets/operators/trek-himalayas.jpg',
    rating: 4.8,
    reviews: 1654,
    treksOffered: 38,
    yearsExperience: 10,
    specialization: 'Adventure Expeditions',
    location: 'Uttarakhand & HP',
    verified: true,
    description: 'Offering authentic Himalayan experiences with focus on safety and sustainability.'
  },
  {
    id: '3',
    name: 'Youth Hostel Association of India',
    logo: '/assets/operators/yhai.jpg',
    rating: 4.9,
    reviews: 3421,
    treksOffered: 65,
    yearsExperience: 45,
    specialization: 'Youth Adventure',
    location: 'All India',
    verified: true,
    description: 'Pioneering adventure organization promoting trekking and mountaineering across India.'
  },
  {
    id: '4',
    name: 'Himalayan Glacier',
    logo: '/assets/operators/himalayan-glacier.jpg',
    rating: 4.7,
    reviews: 892,
    treksOffered: 28,
    yearsExperience: 8,
    specialization: 'High Altitude Treks',
    location: 'Ladakh & Kashmir',
    verified: true,
    description: 'Specialists in Ladakh and Kashmir treks with experienced local guides and porters.'
  },
  {
    id: '5',
    name: 'Bikat Adventures',
    logo: '/assets/operators/bikat.jpg',
    rating: 4.8,
    reviews: 1234,
    treksOffered: 42,
    yearsExperience: 15,
    specialization: 'Himalayan Expeditions',
    location: 'Uttarakhand',
    verified: true,
    description: 'Expert-led treks in Uttarakhand with emphasis on environmental conservation.'
  },
  {
    id: '6',
    name: 'Himalayan Trails',
    logo: '/assets/operators/himalayan-trails.jpg',
    rating: 4.6,
    reviews: 756,
    treksOffered: 35,
    yearsExperience: 9,
    specialization: 'Cultural Treks',
    location: 'Sikkim & NE India',
    verified: true,
    description: 'Unique trekking experiences in Sikkim and Northeast India with cultural immersion.'
  }
];

export const allOperators: Operator[] = [...featuredOperators];
