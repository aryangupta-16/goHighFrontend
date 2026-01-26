// Trek-Operator Relationships and Extended Data

export interface TrekOperatorOffering {
  trekId: string
  operatorId: string
  price: number
  availableDates: {
    date: string
    availableSeats: number
  }[]
  itinerary: {
    day: number
    title: string
    description: string
    activities: string[]
  }[]
  inclusions: string[]
  exclusions: string[]
  groupSize: {
    min: number
    max: number
  }
  stayType: string
  cancellationPolicy: string
  rating: number
  reviews: {
    id: string
    userName: string
    rating: number
    comment: string
    date: string
  }[]
}

// Trek Operator Offerings
export const trekOperatorOfferings: TrekOperatorOffering[] = [
  // Kedarkantha Trek - Multiple Operators
  {
    trekId: '6',
    operatorId: '1',
    price: 8499,
    availableDates: [
      { date: '2026-01-18', availableSeats: 12 },
      { date: '2026-01-25', availableSeats: 8 },
      { date: '2026-02-01', availableSeats: 15 },
      { date: '2026-02-08', availableSeats: 10 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Dehradun to Sankri',
        description:
          'Drive from Dehradun to Sankri base camp through scenic mountain roads.',
        activities: ['200km drive', 'Base camp arrival', 'Briefing session'],
      },
      {
        day: 2,
        title: 'Sankri to Juda Ka Talab',
        description:
          'Trek through pine forests to reach the beautiful Juda Ka Talab campsite.',
        activities: ['4km trek', 'Forest trail', 'Lake camping'],
      },
      {
        day: 3,
        title: 'Juda Ka Talab to Kedarkantha Base',
        description:
          'Continue trekking through oak and pine forests to base camp.',
        activities: ['4km trek', 'Altitude gain', 'Base camp setup'],
      },
      {
        day: 4,
        title: 'Summit Day - Kedarkantha Peak',
        description:
          'Early morning summit push to catch sunrise from 12,500 ft.',
        activities: ['Summit attempt', 'Sunrise views', 'Descent to base'],
      },
      {
        day: 5,
        title: 'Base Camp to Sankri',
        description: 'Descend back to Sankri village.',
        activities: ['Descent trek', 'Village exploration', 'Celebration'],
      },
      {
        day: 6,
        title: 'Sankri to Dehradun',
        description: 'Drive back to Dehradun.',
        activities: ['Return journey', 'Drop-off'],
      },
    ],
    inclusions: [
      'Accommodation (Camping/Guesthouse)',
      'All meals (Veg + Eggs)',
      'Trekking permit',
      'Forest camping charges',
      'Dehradun to Dehradun transport',
      'Expert trek leader',
      'First aid medical kits',
      'Sleeping bags, tents',
    ],
    exclusions: [
      'Personal expenses',
      'Insurance',
      'Porter to carry personal luggage',
      'Anything not mentioned in inclusions',
    ],
    groupSize: { min: 8, max: 15 },
    stayType: 'Camping + Guesthouse',
    cancellationPolicy:
      'Full refund if cancelled 15 days before. 50% refund if cancelled 7-14 days before. No refund if cancelled within 7 days.',
    rating: 4.8,
    reviews: [
      {
        id: '1',
        userName: 'Priya Sharma',
        rating: 5,
        comment:
          'Amazing experience! Well-organized trek with experienced guides. Summit views were breathtaking.',
        date: '2025-12-20',
      },
      {
        id: '2',
        userName: 'Rahul Mehta',
        rating: 4,
        comment:
          'Great trek for beginners. Food was good and guides were helpful.',
        date: '2025-12-15',
      },
    ],
  },
  {
    trekId: '6',
    operatorId: '2',
    price: 7999,
    availableDates: [
      { date: '2026-01-20', availableSeats: 10 },
      { date: '2026-01-27', availableSeats: 14 },
      { date: '2026-02-03', availableSeats: 12 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Dehradun to Sankri',
        description:
          'Scenic drive to Sankri village through Mussoorie and Purola.',
        activities: [
          'Drive through mountains',
          'Village arrival',
          'Trek briefing',
        ],
      },
      {
        day: 2,
        title: 'Sankri to Juda Ka Talab',
        description:
          'Trek through dense pine forests with occasional clearings.',
        activities: ['Forest trek', 'Wildlife spotting', 'Lake camping'],
      },
      {
        day: 3,
        title: 'Juda Ka Talab to Base Camp',
        description:
          'Continue ascending through oak forests to reach base camp.',
        activities: ['Gradual ascent', 'Acclimatization', 'Camp setup'],
      },
      {
        day: 4,
        title: 'Summit Push and Descent',
        description:
          'Early morning summit attempt followed by descent to Juda Ka Talab.',
        activities: ['Pre-dawn start', 'Summit climb', 'Descent'],
      },
      {
        day: 5,
        title: 'Juda Ka Talab to Sankri',
        description: 'Final descent through forests back to Sankri.',
        activities: ['Forest descent', 'Village visit'],
      },
      {
        day: 6,
        title: 'Sankri to Dehradun',
        description: 'Drive back to Dehradun with memories.',
        activities: ['Return drive'],
      },
    ],
    inclusions: [
      'All meals during trek',
      'Camping equipment',
      'Trekking permits',
      'Transport from Dehradun',
      'Professional guides',
      'First aid support',
    ],
    exclusions: [
      'Personal gear',
      'Travel insurance',
      'Tips to guides/staff',
      'Personal expenses',
    ],
    groupSize: { min: 6, max: 14 },
    stayType: 'Camping',
    cancellationPolicy:
      'Full refund if cancelled 20 days before. 60% refund if cancelled 10-19 days before. No refund within 10 days.',
    rating: 4.6,
    reviews: [
      {
        id: '1',
        userName: 'Amit Kumar',
        rating: 5,
        comment:
          'Budget-friendly option without compromising on safety. Highly recommend!',
        date: '2025-12-18',
      },
    ],
  },
  {
    trekId: '6',
    operatorId: '3',
    price: 6999,
    availableDates: [
      { date: '2026-01-19', availableSeats: 18 },
      { date: '2026-01-26', availableSeats: 20 },
      { date: '2026-02-02', availableSeats: 16 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Dehradun to Sankri',
        description: 'Road journey to base village.',
        activities: ['Drive', 'Check-in'],
      },
      {
        day: 2,
        title: 'Sankri to Juda Ka Talab',
        description: 'First day of trekking.',
        activities: ['Trek', 'Camp'],
      },
      {
        day: 3,
        title: 'Juda Ka Talab to Base Camp',
        description: 'Reach base camp.',
        activities: ['Trek', 'Acclimatize'],
      },
      {
        day: 4,
        title: 'Summit Day',
        description: 'Summit attempt and return.',
        activities: ['Early start', 'Summit', 'Descend'],
      },
      {
        day: 5,
        title: 'Base to Sankri',
        description: 'Return to village.',
        activities: ['Descent'],
      },
      {
        day: 6,
        title: 'Sankri to Dehradun',
        description: 'Journey back.',
        activities: ['Drive back'],
      },
    ],
    inclusions: [
      'Basic meals',
      'Camping gear',
      'Permits',
      'Transport',
      'Guides',
    ],
    exclusions: [
      'Personal equipment',
      'Insurance',
      'Extra meals',
      'Porter service',
    ],
    groupSize: { min: 10, max: 20 },
    stayType: 'Basic Camping',
    cancellationPolicy: 'Refund available as per YHAI policy.',
    rating: 4.5,
    reviews: [],
  },

  // Valley of Flowers Trek
  {
    trekId: '2',
    operatorId: '1',
    price: 12499,
    availableDates: [
      { date: '2026-07-15', availableSeats: 10 },
      { date: '2026-07-22', availableSeats: 12 },
      { date: '2026-08-05', availableSeats: 8 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Haridwar to Joshimath',
        description: 'Drive to Joshimath via Rishikesh.',
        activities: ['275km drive', 'Overnight stay'],
      },
      {
        day: 2,
        title: 'Joshimath to Ghangaria',
        description: 'Drive to Govindghat and trek to Ghangaria.',
        activities: ['Drive', '13km trek', 'Village stay'],
      },
      {
        day: 3,
        title: 'Ghangaria to Valley of Flowers',
        description: 'Day trek to explore the valley.',
        activities: [
          'Valley exploration',
          'Flora photography',
          'Return to base',
        ],
      },
      {
        day: 4,
        title: 'Ghangaria to Hemkund Sahib',
        description: 'Visit the sacred Hemkund Sahib.',
        activities: ['Gurudwara visit', 'Lake views', 'Return'],
      },
      {
        day: 5,
        title: 'Ghangaria to Joshimath',
        description: 'Descend back to Joshimath.',
        activities: ['Descent trek', 'Drive'],
      },
      {
        day: 6,
        title: 'Joshimath to Haridwar',
        description: 'Return journey.',
        activities: ['Drive back'],
      },
    ],
    inclusions: [
      'All meals',
      'Transport from Haridwar',
      'Trek permits',
      'Guesthouse accommodation',
      'Guide services',
    ],
    exclusions: ['Personal expenses', 'Ponies/porters', 'Insurance'],
    groupSize: { min: 8, max: 12 },
    stayType: 'Guesthouse + Lodge',
    cancellationPolicy: 'Standard 15-day cancellation policy applies.',
    rating: 4.9,
    reviews: [
      {
        id: '1',
        userName: 'Sneha Patel',
        rating: 5,
        comment: 'The valley was in full bloom! Absolutely magical experience.',
        date: '2025-08-10',
      },
    ],
  },

  // Chadar Trek
  {
    trekId: '1',
    operatorId: '1',
    price: 18999,
    availableDates: [
      { date: '2026-01-22', availableSeats: 8 },
      { date: '2026-02-05', availableSeats: 6 },
      { date: '2026-02-19', availableSeats: 10 },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Leh arrival and acclimatization',
        description: 'Arrive in Leh, rest and acclimatize.',
        activities: ['Airport pickup', 'Rest', 'Local sightseeing'],
      },
      {
        day: 2,
        title: 'Leh acclimatization day',
        description: 'Full day acclimatization in Leh.',
        activities: ['Short walks', 'Monastery visit', 'Oxygen level checks'],
      },
      {
        day: 3,
        title: 'Leh to Chilling',
        description: 'Drive to Chilling, trek to Tilad Do.',
        activities: ['Drive', 'Frozen river introduction', 'Camp'],
      },
      {
        day: 4,
        title: 'Tilad Do to Shingra Koma',
        description: 'Trek on frozen Zanskar river.',
        activities: ['Ice walking', 'Waterfall views', 'Camp'],
      },
      {
        day: 5,
        title: 'Shingra Koma to Tibb Cave',
        description: 'Continue on frozen river.',
        activities: ['Ice formations', 'Cave stay', 'Night in cave'],
      },
      {
        day: 6,
        title: 'Tibb Cave to Naerak',
        description: 'Trek to frozen waterfall.',
        activities: ['Frozen waterfall', 'Photography', 'Return to Tibb'],
      },
      {
        day: 7,
        title: 'Tibb to Tilad Do',
        description: 'Return journey on ice.',
        activities: ['Return trek', 'Camp'],
      },
      {
        day: 8,
        title: 'Tilad Do to Leh',
        description: 'Final day, return to Leh.',
        activities: ['Morning trek', 'Drive to Leh', 'Hotel rest'],
      },
      {
        day: 9,
        title: 'Departure from Leh',
        description: 'Airport drop.',
        activities: ['Checkout', 'Airport transfer'],
      },
    ],
    inclusions: [
      'Leh hotel (2 nights)',
      'All meals during trek',
      'Camping equipment',
      'Trek permits',
      'Transport',
      'Expert guides',
      'Safety equipment',
    ],
    exclusions: ['Leh flights', 'Personal winter gear', 'Insurance', 'Tips'],
    groupSize: { min: 6, max: 12 },
    stayType: 'Hotel + Camping + Cave',
    cancellationPolicy:
      'Special high-altitude trek policy - contact for details.',
    rating: 4.9,
    reviews: [
      {
        id: '1',
        userName: 'Vikram Singh',
        rating: 5,
        comment:
          'Once in a lifetime experience! Walking on frozen river was surreal.',
        date: '2025-02-25',
      },
      {
        id: '2',
        userName: 'Neha Gupta',
        rating: 5,
        comment:
          'Challenging but absolutely worth it. Guides were experienced and safety-conscious.',
        date: '2025-02-15',
      },
    ],
  },
]

// Helper function to get operators for a trek
export function getOperatorsForTrek(trekId: string): TrekOperatorOffering[] {
  return trekOperatorOfferings.filter(offering => offering.trekId === trekId)
}

// Helper function to get treks for an operator
export function getTreksForOperator(
  operatorId: string,
): TrekOperatorOffering[] {
  return trekOperatorOfferings.filter(
    offering => offering.operatorId === operatorId,
  )
}
