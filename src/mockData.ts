import {
  Job,
  Hospital,
  Doctor,
  Restaurant,
  EducationalInstitution,
  Hostel,
  RealEstateProperty,
  BusinessListing,
  EventListing,
  OfferDeal,
  NewsItem,
  EmergencyContact,
  BloodDonor,
  LostFoundItem,
  CommunityPost,
  BlogArticle,
  PrayerTimes,
  WeatherInfo,
  TrafficAlert
} from './types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Medical Officer (SMO)',
    company: 'Rajputana Hospital',
    type: 'Private',
    category: 'Healthcare',
    location: 'Latifabad Unit 6',
    salary: 'PKR 120,000 - 150,000 / month',
    experience: '3 - 5 Years',
    education: 'MBBS / FCPS',
    description: 'We are seeking a competent Senior Medical Officer for our evening shift. Responsibilities include supervising ER cases, guiding junior doctors, and diagnosing patients.',
    whatsappApply: '+923001234567',
    applyLink: 'https://rajputanahospital.com/careers',
    postedDate: '2026-07-19'
  },
  {
    id: 'job-2',
    title: 'Assistant Professor (Computer Science)',
    company: 'Mehran University (MUET)',
    type: 'Government',
    category: 'Education',
    location: 'Jamshoro Bypass / Qasimabad',
    salary: 'BPS-19 (Govt Pay Scales)',
    experience: '2+ Years Post-PhD',
    education: 'PhD in Computer Science',
    description: 'Mehran University is recruiting Assistant Professors for the Department of Software Engineering. Apply through the online MUET portal before the deadline.',
    whatsappApply: '',
    applyLink: 'https://muet.edu.pk/careers',
    postedDate: '2026-07-18'
  },
  {
    id: 'job-3',
    title: 'Social Media Marketing Specialist',
    company: 'Sinn Studio',
    type: 'Remote',
    category: 'Marketing',
    location: 'Qasimabad / Remote',
    salary: 'PKR 45,000 - 60,000 / month',
    experience: '1 - 2 Years',
    education: 'Bachelors in Business / IT',
    description: 'Sinn Studio is hiring a remote Social Media manager located in Hyderabad to handle campaigns, content creation, and response coordination.',
    whatsappApply: '+923129876543',
    applyLink: '',
    postedDate: '2026-07-20'
  },
  {
    id: 'job-4',
    title: 'Front-Desk Coordinator',
    company: 'Deans Hotel Hyderabad',
    type: 'Walk-In',
    category: 'Hospitality',
    location: 'Saddar Cantonment',
    salary: 'PKR 30,000 - 35,000 / month',
    experience: 'Fresh to 1 Year',
    education: 'Intermediate / Graduation',
    description: 'Walk-in interviews on July 25th at Saddar branch. Good communication skills in Urdu, Sindhi, and basic English are required.',
    whatsappApply: '+923023456789',
    applyLink: '',
    postedDate: '2026-07-20'
  }
];

export const INITIAL_HOSPITALS: Hospital[] = [
  {
    id: 'hosp-1',
    name: 'Aga Khan Maternal and Child Care Centre',
    image: 'https://images.unsplash.com/photo-1586773860418-d3b3da9601ee?auto=format&fit=crop&w=400&q=80',
    address: 'Plot No. 1, Jamshoro Road, Hyderabad',
    phone: '022-2633001',
    emergencyContact: '022-2633005',
    departments: ['Pediatrics', 'Obstetrics & Gynecology', 'Neonatal ICU', 'Vaccination'],
    doctors: ['Dr. Aisha Memon', 'Dr. Farooq Shah'],
    timings: '24/7 Emergency, OPD 9 AM - 5 PM',
    ambulanceInfo: 'Available - Call Emergency Number',
    website: 'https://hospitals.aku.edu/hyderabad',
    rating: 4.8
  },
  {
    id: 'hosp-2',
    name: 'Liaquat University Hospital (Civil Hospital)',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80',
    address: 'Hospital Road, Saddar, Hyderabad',
    phone: '022-9213300',
    emergencyContact: '022-9213305',
    departments: ['Trauma Center', 'General Surgery', 'Cardiology', 'Urology', 'Burn Ward'],
    doctors: ['Dr. Sarfraz Abbasi', 'Dr. Nazia Khokhar'],
    timings: '24/7 emergency care',
    ambulanceInfo: 'Edhi Ambulance Point Nearby (Call 115)',
    website: 'http://lumhs.edu.pk',
    rating: 4.2
  },
  {
    id: 'hosp-3',
    name: 'Red Crescent (Hilal-e-Ahmar) General Hospital',
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=400&q=80',
    address: 'Latifabad Unit 6, Hyderabad',
    phone: '022-3812511',
    emergencyContact: '022-3812512',
    departments: ['General Medicine', 'Orthopedics', 'Dental Care', 'Physiotherapy'],
    doctors: ['Dr. Kamran Qureshi', 'Dr. Hina Talpur'],
    timings: '24/7 emergency services, OPD 10 AM - 8 PM',
    ambulanceInfo: 'Ambulance service available at subsidized rates',
    website: 'https://redcrescenthyd.org',
    rating: 4.5
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Aisha Memon',
    specialty: 'Pediatrician',
    experience: '12 Years',
    hospital: 'Aga Khan MCC Centre',
    clinic: 'Memon Pediatric Clinic, Qasimabad',
    timing: 'OPD: Mon-Fri (2:00 PM - 6:00 PM)',
    fee: 'PKR 1,500',
    bookingNumber: '022-2633001',
    rating: 4.9
  },
  {
    id: 'doc-2',
    name: 'Prof. Dr. Sarfraz Abbasi',
    specialty: 'Cardiologist',
    experience: '20 Years',
    hospital: 'Liaquat University Hospital',
    clinic: 'Abbasi Heart Care, Autobahn Road, Latifabad',
    timing: 'OPD: Mon-Thu (5:00 PM - 9:00 PM)',
    fee: 'PKR 2,500',
    bookingNumber: '+923334445556',
    rating: 4.8
  },
  {
    id: 'doc-3',
    name: 'Dr. Nazia Khokhar',
    specialty: 'Gynecologist',
    experience: '8 Years',
    hospital: 'Liaquat University Hospital',
    clinic: 'Family Healthcare Centre, Saddar',
    timing: 'OPD: Tue, Thu, Sat (3:00 PM - 7:00 PM)',
    fee: 'PKR 1,200',
    bookingNumber: '+923019876543',
    rating: 4.6
  }
];

export const INITIAL_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: 'Royal Taj Restaurant',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80',
    category: 'Traditional',
    priceRange: 'High',
    hours: '12:00 PM - 12:00 AM',
    delivery: true,
    contact: '022-3820202',
    rating: 4.7,
    popularDishes: ['Chicken Peshawari Karahi', 'Mutton Ribs', 'Royal Taj Special Kheer'],
    location: 'Autobahn Road, Latifabad Unit 3'
  },
  {
    id: 'rest-2',
    name: 'Biryani Express',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
    category: 'Biryani',
    priceRange: 'Low',
    hours: '11:00 AM - 11:00 PM',
    delivery: true,
    contact: '+923315554321',
    rating: 4.5,
    popularDishes: ['Sindhi Chicken Biryani', 'Beef Nalli Biryani', 'Double Raita'],
    location: 'Naseem Nagar, Qasimabad'
  },
  {
    id: 'rest-3',
    name: 'The Cafe Hyderabad',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&q=80',
    category: 'Cafes',
    priceRange: 'Medium',
    hours: '10:00 AM - 1:00 AM',
    delivery: false,
    contact: '+923009998877',
    rating: 4.6,
    popularDishes: ['Lotus Shake', 'Chicken Alfredo Pasta', 'Nutella Waffles'],
    location: 'Citizen Club Road, Qasimabad'
  },
  {
    id: 'rest-4',
    name: 'Lal Qila Hyderabad',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80',
    category: 'BBQ',
    priceRange: 'High',
    hours: '6:30 PM - 12:00 AM',
    delivery: true,
    contact: '022-3411122',
    rating: 4.8,
    popularDishes: ['Chicken Behari Boti', 'Mutton Seekh Kabab', 'Prawn Tempura'],
    location: 'Autobahn Road, Latifabad'
  }
];

export const INITIAL_INSTITUTIONS: EducationalInstitution[] = [
  {
    id: 'edu-1',
    name: 'University of Sindh (Jamshoro Campus)',
    type: 'University',
    programs: ['BS Computer Science', 'BBA', 'MA English', 'PharmD', 'LLB'],
    fees: 'PKR 25,000 - 45,000 / semester',
    admissions: 'Open (Fall Semester Apply before August 15)',
    facilities: ['Central Library', 'Digital Lab', 'Hostel accommodation', 'Points (Transport)'],
    location: 'Jamshoro Road',
    contact: '022-9213181',
    rating: 4.4
  },
  {
    id: 'edu-2',
    name: 'Foundation Public School (FPS) Hyderabad',
    type: 'School',
    programs: ['Pre-School', 'Primary School', 'O-Levels', 'A-Levels'],
    fees: 'PKR 12,000 - 18,000 / month',
    admissions: 'Registrations start in April each year',
    facilities: ['Science Lab', 'Activity Arena', 'Basketball Court', 'Robotics Club'],
    location: 'Autobahn Road, Latifabad',
    contact: '022-3821035',
    rating: 4.6
  }
];

export const INITIAL_HOSTELS: Hostel[] = [
  {
    id: 'hostel-1',
    name: 'Grace Girls Hostel',
    type: 'Girls',
    rent: 'PKR 15,000 / month (Including Food)',
    facilities: ['24/7 Security', 'Wi-Fi', 'Generator Backup', 'Mess Service', 'Study Room'],
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80',
    location: 'Saddar Near LUMHS, Hyderabad',
    contact: '+923157778899'
  },
  {
    id: 'hostel-2',
    name: 'Mehran Boys Residency',
    type: 'Boys',
    rent: 'PKR 9,000 / month (Room Rent)',
    facilities: ['Wi-Fi', 'Shared Kitchen', 'Water Filter', 'CCTV Monitoring', 'Parking'],
    image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=400&q=80',
    location: 'Wadhu Wah Road, Qasimabad',
    contact: '+923349991122'
  }
];

export const INITIAL_PROPERTIES: RealEstateProperty[] = [
  {
    id: 'prop-1',
    title: 'Modern 120 Sq Yards Double-Story Bungalow',
    type: 'Buy',
    propertyType: 'Residential',
    location: 'Gulistan-e-Sajjad, Qasimabad',
    price: 'PKR 21,500,000',
    ownerName: 'Sindh Estate Agency',
    contact: '+923005559988',
    amenities: ['4 Bedrooms', 'Attached Baths', 'American Kitchen', 'Tiled Flooring', 'Car Parking'],
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=400&q=80',
    description: 'A beautiful newly constructed 120 sq yards bungalow in the heart of Gulistan-e-Sajjad. Gated street security and sweet water access.'
  },
  {
    id: 'prop-2',
    title: 'Commercial Office Space in Autobahn Tower',
    type: 'Rent',
    propertyType: 'Commercial',
    location: 'Autobahn Road, Latifabad Unit 2',
    price: 'PKR 65,000 / month',
    ownerName: 'Hyderabad Deals Brokerage',
    contact: '+923126667788',
    amenities: ['Power Backup', 'Centrally Air Conditioned', 'Elevator Access', 'Broadband Line'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80',
    description: 'Perfect corporate look office setup on the 4th floor. Direct frontage to the main Autobahn Road. High foot traffic area.'
  }
];

export const INITIAL_BUSINESSES: BusinessListing[] = [
  {
    id: 'biz-1',
    name: 'Bombay Bakery',
    category: 'Bakery & Confectionery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
    description: 'The world-famous legendary bakery of Hyderabad, operating since 1911. Known specifically for its exquisite Macaroon Cake, Coffee Cake, and Chocolate Cake.',
    address: 'Saddar Bazaar, Hyderabad Cantonment',
    phone: '022-2780365',
    whatsapp: '+923214441911',
    email: 'info@bombaybakery.com.pk',
    hours: '10:00 AM - 8:00 PM (Closed on Friday)',
    services: ['Fresh Cakes', 'Biscuits', 'Macaroons', 'Gift Packing'],
    rating: 4.9,
    isFeatured: true,
    reviews: [
      { user: 'Ahmed Shah', rating: 5, comment: 'The Chocolate Cake is legendary. Absolute masterpiece since decades!', date: '2026-07-15' },
      { user: 'Sania Memon', rating: 5, comment: 'Pristine taste that never changes. Proud of Bombay Bakery Hyderabad!', date: '2026-07-18' }
    ]
  },
  {
    id: 'biz-2',
    name: 'Shahbaz General Store & Supermarket',
    category: 'Supermarket',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    description: 'One-stop shop for grocery, fresh fruit, cosmetics, and household items. Located in Latifabad Unit 7, serving the community with wholesale prices.',
    address: 'Latifabad Unit 7, Main Boulevard, Hyderabad',
    phone: '022-3864002',
    whatsapp: '+923053864002',
    email: 'shahbazsuperstore@gmail.com',
    hours: '9:00 AM - 11:30 PM (Daily)',
    services: ['Groceries', 'Free Home Delivery within Latifabad', 'Credit Cards Accepted', 'Pharmacy Section'],
    rating: 4.4,
    isFeatured: false,
    reviews: [
      { user: 'Kamran Ali', rating: 4, comment: 'Nice place to buy family groceries. Staff is cooperative.', date: '2026-07-12' }
    ]
  },
  {
    id: 'biz-3',
    name: 'Rehan Computers & Gaming Hub',
    category: 'Electronics & Computers',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80',
    description: 'Specialists in customized gaming PCs, laptops, computer accessories, repairs, and network hardware.',
    address: 'Saddar Computer Market, Hyderabad',
    phone: '022-2730044',
    whatsapp: '+923113004455',
    email: 'sales@rehancomputers.com',
    hours: '11:00 AM - 9:00 PM (Closed on Sunday)',
    services: ['Gaming PC Builds', 'Laptop Repairing', 'CCVT Security Setup', 'Hardware Parts'],
    rating: 4.6,
    isFeatured: true,
    reviews: [
      { user: 'Imran Khan', rating: 5, comment: 'Best prices for graphics cards in Hyderabad. Excellent customer support.', date: '2026-07-19' }
    ]
  }
];

export const INITIAL_EVENTS: EventListing[] = [
  {
    id: 'event-1',
    title: 'Hyderabad Tech Summit 2026',
    type: 'Free',
    category: 'Seminar',
    date: '2026-08-12',
    time: '10:00 AM - 4:00 PM',
    location: 'Indus Hotel Banquet Hall, Thandi Sarak',
    organizer: 'Sindh Tech Council & Freelancers Forum',
    contact: '+923321112223',
    description: 'Join Hyderabad\'s biggest technology gathering. Featuring keynotes from tech leaders, startup pitch competitions, and dedicated mentoring tables for young freelancers.'
  },
  {
    id: 'event-2',
    title: 'Sindh Cultural Food & Craft Festival',
    type: 'Paid',
    category: 'Exhibition',
    date: '2026-09-05',
    time: '4:00 PM - 11:00 PM',
    location: 'Rani Bagh Open Theater, Hyderabad',
    organizer: 'Hyderabad Municipal Corporation (HMC)',
    contact: '022-9200115',
    description: 'Explore the organic colors of Sindh! Over 50 stalls featuring traditional Sindhi Ajrak, pottery from Hala, delicious local food counters, and a night of Sufi music.'
  }
];

export const INITIAL_OFFERS: OfferDeal[] = [
  {
    id: 'offer-1',
    businessName: 'Royal Taj Restaurant',
    title: 'Flat 20% OFF on Family Platter',
    discount: '20% OFF',
    category: 'Restaurants',
    couponCode: 'ROYALTAJ20',
    expiryDate: '2026-07-31',
    description: 'Valid for dine-in and takeaway on the Autobahn Road branch. Applicable on weekends and weekdays.'
  },
  {
    id: 'offer-2',
    businessName: 'Eden Garments Saddar',
    title: 'Summer Mid-Season Sale - Buy 2 Get 1 Free',
    discount: 'Buy 2 Get 1 Free',
    category: 'Clothing',
    couponCode: 'EDENFREE',
    expiryDate: '2026-08-05',
    description: 'Applicable on both gents and ladies summer fabric lines. Visit the Saddar Cantonment branch.'
  }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Historic Rani Bagh Zoo Undergoes Cleanliness and Renovation Drive',
    category: 'Politics',
    description: 'The Hyderabad local administration has launched an extensive upgrade program for Rani Bagh Zoo. Over 10 million PKR is allocated for restoring animal habitats, clearing pedestrian pathways, and deploying security cameras.',
    date: '2026-07-19',
    source: 'Hyderabad Times',
    isBreaking: true
  },
  {
    id: 'news-2',
    title: 'Admissions Opened for LUMHS Undergraduate Allied Health Sciences',
    category: 'Education',
    description: 'Liaquat University of Medical & Health Sciences (LUMHS) Jamshoro has officially declared dates for BS Nursing, Doctor of Physiotherapy, and other technical degrees. Candidates can file digital forms starting today.',
    date: '2026-07-20',
    source: 'Sindh Academic Bulletin',
    isBreaking: false
  },
  {
    id: 'news-3',
    title: 'Autobahn Road Construction Completed: Traffic Flow Restored Completely',
    category: 'Business',
    description: 'The construction of the storm-drainage pipeline on Latifabad Autobahn Boulevard has concluded. All temporary bypasses are removed, offering relief to daily travelers and local shoppers.',
    date: '2026-07-18',
    source: 'City Radio 101.3 News',
    isBreaking: false
  }
];

export const INITIAL_EMERGENCY: EmergencyContact[] = [
  { id: 'emerg-1', category: 'Police', name: 'Police Helpline (Madadgar)', phone: '15', description: 'Immediate response unit' },
  { id: 'emerg-2', category: 'Ambulance & Fire', name: 'Edhi Ambulance Services', phone: '115', description: 'Subsidized clinical transport' },
  { id: 'emerg-3', category: 'Ambulance & Fire', name: 'Fire Brigade Station Saddar', phone: '16', description: 'Fire emergency line' },
  { id: 'emerg-4', category: 'Utility', name: 'HESCO Electricity Complaint Centre', phone: '118', description: 'Hyderabad Electric Supply Company' },
  { id: 'emerg-5', category: 'Utility', name: 'Sui Southern Gas Helpline', phone: '1199', description: 'SSGC gas leakage reporting' },
  { id: 'emerg-6', category: 'Government Help', name: 'Hyderabad Deputy Commissioner Office', phone: '022-9200021', description: 'District administration' }
];

export const INITIAL_DONORS: BloodDonor[] = [
  { id: 'donor-1', name: 'Sajid Ali Memon', bloodGroup: 'O+', area: 'Qasimabad Phase 1', lastDonation: '2026-04-12', available: true, phone: '+923004445551', whatsapp: '+923004445551' },
  { id: 'donor-2', name: 'Noman Shahzada', bloodGroup: 'B-', area: 'Latifabad Unit 11', lastDonation: '2026-02-28', available: true, phone: '+923218889991', whatsapp: '+923218889991' },
  { id: 'donor-3', name: 'Fiza Batool', bloodGroup: 'AB+', area: 'Hirabad', lastDonation: '2026-06-01', available: false, phone: '+923157771122', whatsapp: '+923157771122' },
  { id: 'donor-4', name: 'Yasir Qureshi', bloodGroup: 'A-', area: 'Gari Khata', lastDonation: '2025-12-15', available: true, phone: '+923337775550', whatsapp: '+923337775550' }
];

export const INITIAL_LOST_FOUND: LostFoundItem[] = [
  {
    id: 'lf-1',
    type: 'Lost',
    category: 'Document',
    title: 'MUMHS Original Degree File Lost',
    description: 'Lost an envelope containing LUMHS MBBS original transcript and degree papers, likely dropped while traveling in a rickshaw from Saddar to Qasimabad near Citizen Club.',
    location: 'Saddar to Qasimabad Path',
    reward: 'PKR 10,000',
    contact: '+923021112223',
    date: '2026-07-19'
  },
  {
    id: 'lf-2',
    type: 'Found',
    category: 'Mobile Phone',
    title: 'Samsung Galaxy A32 Found',
    description: 'Found a black Samsung smartphone lying on a bench in Rani Bagh near the play zone. It is pattern-locked. The owner can claim by proving ownership and unlocking the device.',
    location: 'Rani Bagh Park',
    contact: '+923124445556',
    date: '2026-07-20'
  }
];

export const INITIAL_COMMUNITY: CommunityPost[] = [
  {
    id: 'post-1',
    title: 'Which school is best for Matric education in Latifabad?',
    category: 'Recommendations',
    content: 'Hi fellow Hyderabadis, I am seeking advice on admission for my younger brother. He has just finished 8th grade. Should we go with Saint Bonaventure\'s High School or are there other solid matric options in Latifabad?',
    author: 'Zohaib Ghouri',
    date: '2026-07-19',
    likes: 12,
    replies: [
      { author: 'Mehak Solangi', content: 'St. Bonaventure\'s is indeed one of the oldest and most disciplined schools. Highly recommended!', date: '2026-07-19' },
      { author: 'Faraz Ahmed', content: 'Fauji Foundation School is also a very competitive option in Latifabad.', date: '2026-07-20' }
    ]
  },
  {
    id: 'post-2',
    title: 'HESCO Load-Shedding Schedule Alert for Qasimabad Area',
    category: 'Announcements',
    content: 'Please note there is a scheduled maintenance shutdown tomorrow (July 21st) from 8:00 AM to 2:00 PM affecting Qasimabad Phase 1 & 2 feed channels. Plan your water pumps and work accordingly.',
    author: 'Hyderabad Citizen Portal',
    date: '2026-07-20',
    likes: 24,
    replies: []
  }
];

export const INITIAL_BLOGS: BlogArticle[] = [
  {
    id: 'blog-1',
    title: 'The Ultimate Street Food Guide of Hyderabad, Sindh',
    category: 'Food',
    content: 'Hyderabad is a culinary wonderland. When someone visits, Bombay Bakery\'s chocolate cake is just the beginning. In this guide, we dive deep into the legendary street food hotspots: Rabri of Shahi Bazar, the smoky charcoal BBQ of Autobahn Road, the spicy Sajji in Saddar, and the cooling badam thadal served in clay glasses...',
    author: 'Muntaha Sheikh',
    date: '2026-07-15',
    readTime: '4 Min Read',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'blog-2',
    title: 'Mehran University (MUET) vs Sindh University: A Comparison for Freshmen',
    category: 'Education',
    content: 'Choosing where to spend your next four years is a monumental decision. Jamshoro is the education center of Sindh. While MUET leads in engineering disciplines and modern software research labs, University of Sindh excels in pure sciences, arts, and commercial business programs. We compare faculties, points, transport, fees, and campus life.',
    author: 'Prof. J. Memon',
    date: '2026-07-12',
    readTime: '6 Min Read',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=400&q=80'
  }
];

export const PRAYER_TIMES: PrayerTimes = {
  date: 'July 20, 2026',
  islamicDate: 'Safhar 5, 1448 AH',
  fajr: '4:18 AM',
  sunrise: '5:42 AM',
  dhuhr: '12:35 PM',
  asr: '5:10 PM',
  maghrib: '7:24 PM',
  isha: '8:48 PM'
};

export const WEATHER_INFO: WeatherInfo = {
  temp: 36,
  condition: 'Partly Cloudy',
  humidity: 62,
  windSpeed: '18 km/h',
  rainChance: '15%',
  aqi: 74,
  forecast: [
    { day: 'Mon', temp: 36, condition: 'Partly Cloudy' },
    { day: 'Tue', temp: 38, condition: 'Sunny' },
    { day: 'Wed', temp: 39, condition: 'Hot & Humid' },
    { day: 'Thu', temp: 37, condition: 'Scattered Thunderstorms' },
    { day: 'Fri', temp: 35, condition: 'Partly Cloudy' },
    { day: 'Sat', temp: 36, condition: 'Sunny' },
    { day: 'Sun', temp: 37, condition: 'Sunny' }
  ]
};

export const TRAFFIC_ALERTS: TrafficAlert[] = [
  {
    id: 'tr-1',
    type: 'Construction',
    location: 'Wadhu Wah Road Crossing',
    description: 'Water filtration line installation work is in progress. Expect minor lane delays. Alternate route: bypass through bypass road.',
    suggestedRoute: 'Qasimabad Bypass to Main Highway',
    date: '2026-07-20'
  },
  {
    id: 'tr-2',
    type: 'Road Closure',
    location: 'Cantonment Area Near Fauji Foundation',
    description: 'Closed temporarily for routine checking drills until 5 PM today.',
    suggestedRoute: 'Use Thandi Sarak as alternate bypass',
    date: '2026-07-20'
  }
];
