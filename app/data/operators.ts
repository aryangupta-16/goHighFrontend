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
  regions: string[];
  tripStyle: 'Budget' | 'Comfort' | 'Premium';
  groupSize: 'Small' | 'Medium' | 'Large';
  difficultyFocus: 'Beginner' | 'Moderate' | 'Advanced' | 'Mixed';
  tags: string[];
  experienceType: 'Trekking' | 'Road Trips' | 'Both';
  // Extended fields for profile page
  aboutLong?: string;
  responseTime?: string;
  completionRate?: number;
  certifications?: string[];
  safetyFeatures?: string[];
  teamPhoto?: string;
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
    description: 'India\'s most trusted trekking company with responsible travel practices and expert local guides.',
    regions: ['Uttarakhand', 'Himachal Pradesh', 'Ladakh', 'Sikkim'],
    tripStyle: 'Comfort',
    groupSize: 'Medium',
    difficultyFocus: 'Mixed',
    tags: ['Beginner-friendly', 'Local guides', 'Safety certified'],
    experienceType: 'Trekking',
    aboutLong: 'We are a Bangalore-based adventure company specializing in Himalayan treks and high-altitude expeditions. Our focus is on responsible trekking, environmental conservation, and creating meaningful experiences in the mountains. With over 12 years of experience, we have successfully led thousands of trekkers to summit various Himalayan peaks.',
    responseTime: '< 2 hours',
    completionRate: 98,
    certifications: ['IMF Certified', 'Wilderness First Aid', 'Leave No Trace Trained'],
    safetyFeatures: ['Verified by platform', 'Experienced local guides', 'First-aid trained staff', 'Emergency protocols followed', 'Oxygen cylinders on high-altitude treks'],
    teamPhoto: '/assets/operators/indiahikes-team.jpg'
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
    description: 'Offering authentic Himalayan experiences with focus on safety and sustainability.',
    regions: ['Uttarakhand', 'Himachal Pradesh'],
    tripStyle: 'Comfort',
    groupSize: 'Small',
    difficultyFocus: 'Moderate',
    tags: ['Small groups', 'Eco-friendly', 'Premium stays'],
    experienceType: 'Trekking'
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
    description: 'Pioneering adventure organization promoting trekking and mountaineering across India.',
    regions: ['Uttarakhand', 'Himachal Pradesh', 'Ladakh', 'Sikkim', 'North East'],
    tripStyle: 'Budget',
    groupSize: 'Large',
    difficultyFocus: 'Mixed',
    tags: ['Budget trips', 'Youth focused', 'Large groups'],
    experienceType: 'Both'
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
    description: 'Specialists in Ladakh and Kashmir treks with experienced local guides and porters.',
    regions: ['Ladakh', 'Kashmir', 'Spiti'],
    tripStyle: 'Comfort',
    groupSize: 'Small',
    difficultyFocus: 'Advanced',
    tags: ['High-altitude expert', 'Small groups', 'Local guides'],
    experienceType: 'Trekking'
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
    description: 'Expert-led treks in Uttarakhand with emphasis on environmental conservation.',
    regions: ['Uttarakhand'],
    tripStyle: 'Premium',
    groupSize: 'Small',
    difficultyFocus: 'Advanced',
    tags: ['Premium stays', 'Eco-friendly', 'Expert guides'],
    experienceType: 'Trekking'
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
    description: 'Unique trekking experiences in Sikkim and Northeast India with cultural immersion.',
    regions: ['Sikkim', 'North East'],
    tripStyle: 'Comfort',
    groupSize: 'Small',
    difficultyFocus: 'Beginner',
    tags: ['Beginner-friendly', 'Cultural tours', 'Local homestays'],
    experienceType: 'Both'
  },
  {
    id: '7',
    name: 'Spiti Ecosphere',
    logo: '/assets/operators/spiti-ecosphere.jpg',
    rating: 4.8,
    reviews: 543,
    treksOffered: 22,
    yearsExperience: 7,
    specialization: 'Spiti Valley Adventures',
    location: 'Spiti Valley',
    verified: true,
    description: 'Community-based tourism offering authentic Spiti experiences with local families.',
    regions: ['Spiti', 'Himachal Pradesh'],
    tripStyle: 'Budget',
    groupSize: 'Small',
    difficultyFocus: 'Moderate',
    tags: ['Local homestays', 'Community tourism', 'Budget trips'],
    experienceType: 'Both'
  },
  {
    id: '8',
    name: 'Mountain Shepherds',
    logo: '/assets/operators/mountain-shepherds.jpg',
    rating: 4.9,
    reviews: 987,
    treksOffered: 31,
    yearsExperience: 11,
    specialization: 'Premium Mountain Experiences',
    location: 'Himachal Pradesh',
    verified: true,
    description: 'Luxury trekking experiences with premium camping and hospitality in the Himalayas.',
    regions: ['Himachal Pradesh', 'Ladakh'],
    tripStyle: 'Premium',
    groupSize: 'Small',
    difficultyFocus: 'Moderate',
    tags: ['Premium stays', 'Small groups', 'Luxury camping'],
    experienceType: 'Trekking'
  },
  {
    id: '9',
    name: 'Adventure Nation',
    logo: '/assets/operators/adventure-nation.jpg',
    rating: 4.5,
    reviews: 1876,
    treksOffered: 48,
    yearsExperience: 6,
    specialization: 'Multi-Activity Adventures',
    location: 'Pan-India',
    verified: true,
    description: 'Diverse adventure experiences including trekking, road trips, and camping across India.',
    regions: ['Uttarakhand', 'Himachal Pradesh', 'Ladakh', 'Kashmir'],
    tripStyle: 'Comfort',
    groupSize: 'Medium',
    difficultyFocus: 'Mixed',
    tags: ['Road trips', 'Beginner-friendly', 'Weekend trips'],
    experienceType: 'Both'
  },
  {
    id: '10',
    name: 'Nomadic Weekends',
    logo: '/assets/operators/nomadic-weekends.jpg',
    rating: 4.7,
    reviews: 1432,
    treksOffered: 27,
    yearsExperience: 5,
    specialization: 'Weekend Getaways',
    location: 'North India',
    verified: true,
    description: 'Perfect for working professionals seeking weekend adventure escapes.',
    regions: ['Uttarakhand', 'Himachal Pradesh'],
    tripStyle: 'Comfort',
    groupSize: 'Medium',
    difficultyFocus: 'Beginner',
    tags: ['Weekend trips', 'Beginner-friendly', 'Working professionals'],
    experienceType: 'Both'
  },
  {
    id: '11',
    name: 'Ladakh Explorers',
    logo: '/assets/operators/ladakh-explorers.jpg',
    rating: 4.8,
    reviews: 765,
    treksOffered: 19,
    yearsExperience: 9,
    specialization: 'Ladakh Expeditions',
    location: 'Ladakh',
    verified: true,
    description: 'Local Ladakhi operators offering authentic cultural and adventure experiences.',
    regions: ['Ladakh'],
    tripStyle: 'Budget',
    groupSize: 'Small',
    difficultyFocus: 'Advanced',
    tags: ['High-altitude expert', 'Local guides', 'Budget trips'],
    experienceType: 'Both'
  },
  {
    id: '12',
    name: 'Kashmir Adventure Tours',
    logo: '/assets/operators/kashmir-tours.jpg',
    rating: 4.6,
    reviews: 654,
    treksOffered: 24,
    yearsExperience: 8,
    specialization: 'Kashmir Trails',
    location: 'Kashmir',
    verified: false,
    description: 'Explore the meadows and lakes of Kashmir with experienced local guides.',
    regions: ['Kashmir'],
    tripStyle: 'Comfort',
    groupSize: 'Medium',
    difficultyFocus: 'Moderate',
    tags: ['Local guides', 'Meadow treks', 'Cultural tours'],
    experienceType: 'Trekking'
  }
];

export const allOperators: Operator[] = [...featuredOperators];
