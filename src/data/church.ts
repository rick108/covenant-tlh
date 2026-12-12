export interface NavItem {
  label: string;
  href: string;
}

export interface ChurchEvent {
  slug: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  summary: string;
  imageKey: 'dessert' | 'party' | 'caroling' | 'eve';
}

export const CHURCH = {
  displayName: 'Covenant Church',
  legalName: 'Covenant Presbyterian Church',
  tagline: 'Knowing Christ and Making Him Known',
  domain: 'https://covenant-tlh.org',

  address: {
    street: '2221 Old Bainbridge Rd',
    cityStateZip: 'Tallahassee, FL 32303',
    full: '2221 Old Bainbridge Rd, Tallahassee, FL 32303',
    appleMapsUrl:
      'https://maps.apple.com/?address=2221+Old+Bainbridge+Rd,+Tallahassee,+FL+32303',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=2221+Old+Bainbridge+Rd,+Tallahassee,+FL+32303',
    googleReviewUrl:
      'https://search.google.com/local/writereview?placeid=ChIJ-cPyWAD17IgR_NA8mvapXIU',
  },

  phone: {
    display: '850.385.2512',
    href: 'tel:+18503852512',
  },

  worship: {
    summary: 'Sundays at 10:00 AM',
    details: 'Casual dress, family-friendly',
    full: 'Sundays at 10:00 AM · Casual dress, family-friendly',
  },

  hours: {
    monSat: 'Mon–Sat 9:00 AM – 9:00 PM',
    sunday: 'Sun 8:00 AM – 3:00 PM',
    combined: 'Mon–Sat 9:00 AM – 9:00 PM | Sun 8:00 AM – 3:00 PM',
  },

  media: {
    youtubePlaylistId: 'PL6oJyxPABhqbki5uWaMy3yt2IZXYEe04E',
    youtubePlaylistUrl:
      'https://www.youtube.com/playlist?list=PL6oJyxPABhqbki5uWaMy3yt2IZXYEe04E',
    youtubeEmbedUrl:
      'https://www.youtube-nocookie.com/embed/videoseries?list=PL6oJyxPABhqbki5uWaMy3yt2IZXYEe04E',
    facebookUrl: 'https://www.facebook.com/CovenantChurchTallahassee',
  },

  ministries: {
    smallGroups: {
      title: 'Small Groups',
      cadence: 'Men, Women & Couples · Weekly',
      description:
        'Men, Women, and Couples gather weekly across Tallahassee to open Scripture, pray together, and build lasting Christian friendship.',
    },
    foodOutreach: {
      title: 'Food Outreach',
      cadence: 'Every 2nd Saturday & 3rd Wednesday',
      description:
        'Serving ~150 local Tallahassee families every 2nd Saturday and 3rd Wednesday with nutritious groceries, practical care, and prayer.',
    },
  },
} as const;

export const UPCOMING_EVENTS: ChurchEvent[] = [
  {
    slug: 'dessert-auction',
    title: 'Dessert Auction',
    dateLabel: 'December 6',
    timeLabel: 'After Worship (~11:30 AM)',
    location: '2221 Old Bainbridge Rd, Tallahassee',
    summary:
      "Join us after worship! Proceeds benefit the church operating fund. We'll also begin packaging holiday baskets for our homebound members.",
    imageKey: 'dessert',
  },
  {
    slug: 'christmas-party',
    title: 'Christmas Party',
    dateLabel: 'December 12',
    timeLabel: '6:00 PM',
    location: '2221 Old Bainbridge Rd, Tallahassee',
    summary:
      'Join us for an evening of Christmas celebration and fellowship! Bring a fun gift for our gift exchange.',
    imageKey: 'party',
  },
  {
    slug: 'holiday-basket-delivery-caroling',
    title: 'Holiday Basket Delivery & Caroling',
    dateLabel: 'December 13',
    timeLabel: 'After Worship',
    location: 'Departing from Covenant Church',
    summary:
      'After worship, join one of two groups delivering holiday baskets and singing carols to our homebound members. Everyone is welcome!',
    imageKey: 'caroling',
  },
  {
    slug: 'christmas-eve-service',
    title: 'Christmas Eve Service',
    dateLabel: 'December 24',
    timeLabel: '6:00 PM',
    location: '2221 Old Bainbridge Rd, Tallahassee',
    summary:
      'Celebrate the birth of our Savior at our candlelight Christmas Eve service.',
    imageKey: 'eve',
  },
];

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Our Story', href: '/our-story' },
  { label: 'Small Groups', href: '/small-groups' },
  { label: 'Food Outreach', href: '/food-outreach' },
  { label: 'Sermons', href: '/sermons' },
  { label: 'Events', href: '/events' },
  { label: 'Contact Us', href: '/contact' },
];
