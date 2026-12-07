/**
 * Temporary licensed editorial demo content.
 * Used ONLY when no published content exists yet in MongoDB.
 * Published admin content ALWAYS takes strict priority over this file.
 */

export const DEMO_HOMEPAGE = {
  brandName: 'Ayah Bella',
  title: 'Timeless Elegance & Unhurried Connection',
  subtitle: 'An intimate editorial sanctuary celebrating poise, warmth, and refined companionship.',
  heroImage: {
    url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=85',
    alt: 'Editorial luxury portrait in warm natural light',
  },
  introduction: {
    heading: 'A Quiet Invitation',
    subheading: 'Introduction',
    body: 'Welcome to my personal space. I value genuine chemistry, effortless conversation, and moments that feel unhurried and deeply present. Whether sharing a candlelit dinner, attending a cultural evening, or escaping for a quiet weekend away, every encounter is thoughtfully curated around mutual respect and discretion.',
    portraitImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    ctaLabel: 'Read Full Introduction',
    ctaHref: '/about',
  },
  profileSummary: {
    heading: 'At a Glance',
    location: 'Available by Private Arrangement',
    availability: 'Advance notice of 24–48 hours is warmly appreciated',
    attributes: [
      { label: 'Height', value: '5\'7" / 170 cm' },
      { label: 'Eyes', value: 'Warm Hazel' },
      { label: 'Hair', value: 'Dark Chestnut' },
      { label: 'Style', value: 'Classic Editorial' },
    ],
  },
  depositPreview: {
    heading: 'Deposit & Etiquette',
    summary:
      'To protect our shared time and ensure seamless arrangements, a modest deposit is requested to confirm all bookings. Full details and accepted methods are outlined on the Deposit Policy page.',
    ctaLabel: 'Review Deposit Policy',
  },
  contactSection: {
    heading: 'Inquiries & Booking',
    description:
      'Please reach out with a brief introduction, your preferred date and duration, and any screening details. Thoughtful messages always receive a prompt, personal reply.',
    email: 'inquiries@example.com',
    phone: '+1 (555) 019-2834',
    preferredMethod: 'Email or verified screening inquiry',
    locationNote: 'Discreet private arrangements & select international travel.',
  },
  footer: {
    tagline: 'Curated editorial presence — discretion, elegance, and authenticity.',
    disclaimer: 'This website is intended solely for consenting adults (18+).',
    copyright: '© Ayah Bella. All rights reserved.',
  },
  sectionsOrder: [
    'hero',
    'introduction',
    'featuredGallery',
    'profileSummary',
    'featuredRates',
    'depositPreview',
    'contact',
  ],
  sectionVisibility: {
    hero: true,
    introduction: true,
    featuredGallery: true,
    profileSummary: true,
    featuredRates: true,
    depositPreview: true,
    contact: true,
  },
};

export const DEMO_ABOUT = {
  title: 'Introduction',
  heading: 'An Editorial Introduction',
  subheading: 'Grace, Curiosity & Presence',
  description:
    'I believe the finest moments in life are unhurried. Drawn to architecture, cinema, fine cuisine, and meaningful dialogue, I bring warmth, poise, and genuine curiosity into every room I enter.\n\nDiscretion and authenticity sit at the heart of how I connect. My goal is always to create a calm, refined atmosphere where you can step away from the pace of daily life and simply enjoy effortless company.',
  mainImage: {
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
    alt: 'Editorial portrait in natural studio lighting',
    caption: 'Studio Portrait — Warm Light Series',
  },
  additionalImages: [
    {
      url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
      alt: 'Evening fashion editorial photograph',
      caption: 'Evening Silhouette',
    },
    {
      url: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=85',
      alt: 'Warm editorial close-up portrait',
      caption: 'Afternoon Light',
    },
  ],
  attributes: [
    { label: 'Height', value: '5\'7" (170 cm)' },
    { label: 'Eyes', value: 'Warm Hazel' },
    { label: 'Hair', value: 'Long Dark Chestnut' },
    { label: 'Languages', value: 'English, French' },
    { label: 'Wardrobe', value: 'Minimalist Luxury' },
    { label: 'Base', value: 'By Private Arrangement' },
  ],
  interests: [
    'Contemporary Art',
    'Fine Dining & Wine',
    'Boutique Travel',
    'Classical Architecture',
    'Literature',
    'Wellness & Pilates',
  ],
  contentBlocks: [
    {
      heading: 'Philosophy & Etiquette',
      body: 'Mutual respect, kindness, and clear communication set the tone for a memorable experience. I appreciate thoughtful planning and always honor the privacy of everyone I meet.',
      visible: true,
    },
    {
      heading: 'Travel & Extended Engagements',
      body: 'I genuinely enjoy travel—whether a coastal weekend, a gallery opening abroad, or a quiet mountain retreat. Advance scheduling allows me to plan seamlessly around your itinerary.',
      visible: true,
    },
  ],
};

export const DEMO_GALLERY = [
  {
    _id: 'demo-1',
    title: 'Golden Hour Editorial',
    album: 'Editorial',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85',
    caption: 'Golden Hour — Minimalist Studio Series',
    alt: 'Golden hour editorial fashion photograph',
    isFeatured: true,
    order: 0,
  },
  {
    _id: 'demo-2',
    title: 'Ivory Portrait',
    album: 'Portraits',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
    caption: 'Natural light portrait study',
    alt: 'Natural light portrait study',
    isFeatured: true,
    order: 1,
  },
  {
    _id: 'demo-3',
    title: 'Evening Couture',
    album: 'Evening',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85',
    caption: 'Evening silhouette in tailored silk',
    alt: 'Evening fashion portrait',
    isFeatured: true,
    order: 2,
  },
  {
    _id: 'demo-4',
    title: 'Soft Monochrome',
    album: 'Portraits',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
    caption: 'Classic composition in soft contrast',
    alt: 'Classic editorial portrait',
    isFeatured: true,
    order: 3,
  },
  {
    _id: 'demo-5',
    title: 'Mediterranean Afternoon',
    album: 'Travel',
    imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85',
    caption: 'Warm coastal editorial series',
    alt: 'Coastal summer editorial look',
    isFeatured: false,
    order: 4,
  },
  {
    _id: 'demo-6',
    title: 'Quiet Sanctuary',
    album: 'Editorial',
    imageUrl: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1000&q=85',
    caption: 'Intimate natural light study',
    alt: 'Warm natural light editorial portrait',
    isFeatured: false,
    order: 5,
  },
];

export const DEMO_RATES = [
  {
    _id: 'demo-rate-1',
    title: 'Private Introduction',
    duration: '2 Hours',
    price: 1200,
    currency: 'USD',
    description: 'An unhurried introduction over aperitifs or private conversation.',
    additionalInfo: 'Ideal for first-time meetings.',
    order: 0,
    isVisible: true,
  },
  {
    _id: 'demo-rate-2',
    title: 'Evening Dinner Date',
    duration: '4 Hours',
    price: 2200,
    currency: 'USD',
    description: 'Fine dining, cultural events, and relaxed evening company.',
    additionalInfo: 'Advance reservation recommended.',
    order: 1,
    isVisible: true,
  },
  {
    _id: 'demo-rate-3',
    title: 'Overnight Sanctuary',
    duration: '12 Hours',
    price: 4500,
    currency: 'USD',
    description: 'An unhurried evening transitioning into a peaceful morning together.',
    additionalInfo: 'Includes dinner and morning coffee.',
    order: 2,
    isVisible: true,
  },
  {
    _id: 'demo-rate-4',
    title: 'Weekend Retreat',
    duration: '48 Hours',
    price: 8500,
    currency: 'USD',
    description: 'Curated domestic or international travel companionship.',
    additionalInfo: 'Travel expenses arranged separately.',
    order: 3,
    isVisible: true,
  },
];

export const DEMO_DEPOSIT_POLICY = {
  title: 'Deposit Policy',
  introduction:
    'A deposit is requested to confirm every appointment. This mutual courtesy respects both of our schedules and secures dedicated time exclusively for our arrangement.',
  depositInfo:
    'Standard engagements require a 25% deposit upon booking confirmation. Travel and extended engagements require a 50% retainer at least 72 hours prior to departure.',
  paymentInstructions:
    'Once your screening and date are confirmed, private payment details will be shared directly via email. Please never send funds before receiving direct confirmation.',
  sections: [
    {
      heading: 'Rescheduling',
      content:
        'Plans occasionally shift. With at least 24 hours notice, your deposit may be applied once toward a rescheduled date within 60 days.',
    },
    {
      heading: 'Cancellations',
      content:
        'Cancellations made with less than 24 hours notice forfeit the deposit. Should I ever need to reschedule due to unforeseen circumstances, your deposit is refunded promptly and in full.',
    },
    {
      heading: 'Privacy & Discretion',
      content:
        'All transaction details and personal correspondence remain strictly confidential and are never shared with third parties.',
    },
  ],
  notices: [
    'Deposits are required for all first-time arrangements.',
    'Please include your preferred date and screening details before requesting payment instructions.',
  ],
};

export const DEMO_CONTRACT = {
  title: 'Engagement Agreement & Etiquette',
  effectiveDate: 'Current Edition',
  introduction:
    'Transparency and mutual understanding ensure every encounter feels relaxed, respectful, and effortless. Please review the terms below prior to confirming an arrangement.',
  sections: [
    {
      heading: '1. Mutual Respect & Conduct',
      content:
        'All engagements are based on genuine mutual respect, courtesy, and clear boundaries. Both parties agree to uphold a calm, dignified standard of conduct at all times.',
    },
    {
      heading: '2. Confidentiality',
      content:
        'Complete discretion is observed before, during, and after every engagement. Photography, audio recording, or sharing personal details without explicit consent is strictly prohibited.',
    },
    {
      heading: '3. Verification & Screening',
      content:
        'For safety and peace of mind, brief verification is required for all new inquiries. Submitted verification details are reviewed privately and never retained unnecessarily.',
    },
  ],
  termsAndConditions: [
    'All clients must be consenting adults aged 18 or older.',
    'Honorariums reflect time and companionship only.',
    'Punctuality and clear communication are warmly appreciated.',
  ],
  notices: ['Confirming a booking acknowledges acceptance of these guidelines and the Deposit Policy.'],
};

export const DEMO_PRIVATE_DELIGHTS = {
  title: 'Private Delights Profile',
  displayName: 'Ayah Bella',
  profileUrl: 'https://privatedelights.ch/',
  location: 'Verified Listing — Private Arrangement',
  ctaLabel: 'Visit Verified Private Delights Profile',
  description:
    'For additional verification, current availability notes, and platform-verified reviews, you are welcome to view my official Private Delights profile.',
  featuredImage: {
    url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
    alt: 'Featured Private Delights editorial portrait',
  },
  details: [
    { label: 'Verification', value: 'Platform Verified' },
    { label: 'Reviews', value: 'Available on Profile' },
    { label: 'Screening', value: 'Required for New Inquiries' },
    { label: 'Response Time', value: 'Within 24 Hours' },
  ],
};
