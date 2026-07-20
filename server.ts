import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Import mock data to initialize our in-memory store
import {
  INITIAL_JOBS,
  INITIAL_HOSPITALS,
  INITIAL_DOCTORS,
  INITIAL_RESTAURANTS,
  INITIAL_INSTITUTIONS,
  INITIAL_HOSTELS,
  INITIAL_PROPERTIES,
  INITIAL_BUSINESSES,
  INITIAL_EVENTS,
  INITIAL_OFFERS,
  INITIAL_NEWS,
  INITIAL_EMERGENCY,
  INITIAL_DONORS,
  INITIAL_LOST_FOUND,
  INITIAL_COMMUNITY,
  INITIAL_BLOGS,
  PRAYER_TIMES,
  WEATHER_INFO,
  TRAFFIC_ALERTS
} from './src/mockData';

const app = express();
app.use(express.json());

const PORT = 3000;

// In-Memory Database Stores
let dbJobs = [...INITIAL_JOBS];
let dbHospitals = [...INITIAL_HOSPITALS];
let dbDoctors = [...INITIAL_DOCTORS];
let dbRestaurants = [...INITIAL_RESTAURANTS];
let dbInstitutions = [...INITIAL_INSTITUTIONS];
let dbHostels = [...INITIAL_HOSTELS];
let dbProperties = [...INITIAL_PROPERTIES];
let dbBusinesses = [...INITIAL_BUSINESSES];
let dbEvents = [...INITIAL_EVENTS];
let dbOffers = [...INITIAL_OFFERS];
let dbNews = [...INITIAL_NEWS];
let dbEmergency = [...INITIAL_EMERGENCY];
let dbDonors = [...INITIAL_DONORS];
let dbLostFound = [...INITIAL_LOST_FOUND];
let dbCommunity = [...INITIAL_COMMUNITY];
let dbBlogs = [...INITIAL_BLOGS];
let dbTraffic = [...TRAFFIC_ALERTS];

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn('GEMINI_API_KEY not found in environment variables. AI features will run with fallback mockup generators.');
}

// ================= API ENDPOINTS =================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Weather and Prayer Times (static/dynamic)
app.get('/api/weather', (req, res) => {
  res.json(WEATHER_INFO);
});

app.get('/api/prayer-times', (req, res) => {
  res.json(PRAYER_TIMES);
});

// Jobs
app.get('/api/jobs', (req, res) => {
  res.json(dbJobs);
});

app.post('/api/jobs', (req, res) => {
  const newJob = {
    id: `job-${Date.now()}`,
    postedDate: new Date().toISOString().split('T')[0],
    ...req.body
  };
  dbJobs.unshift(newJob);
  res.status(201).json(newJob);
});

// Hospitals
app.get('/api/hospitals', (req, res) => {
  res.json(dbHospitals);
});

// Doctors
app.get('/api/doctors', (req, res) => {
  res.json(dbDoctors);
});

// Restaurants
app.get('/api/restaurants', (req, res) => {
  res.json(dbRestaurants);
});

// Educational Institutions
app.get('/api/institutions', (req, res) => {
  res.json(dbInstitutions);
});

// Hostels
app.get('/api/hostels', (req, res) => {
  res.json(dbHostels);
});

// Properties
app.get('/api/properties', (req, res) => {
  res.json(dbProperties);
});

app.post('/api/properties', (req, res) => {
  const newProp = {
    id: `prop-${Date.now()}`,
    ...req.body
  };
  dbProperties.unshift(newProp);
  res.status(201).json(newProp);
});

// Businesses
app.get('/api/businesses', (req, res) => {
  res.json(dbBusinesses);
});

app.post('/api/businesses', (req, res) => {
  const newBiz = {
    id: `biz-${Date.now()}`,
    rating: 5.0,
    reviews: [],
    isFeatured: false,
    ...req.body
  };
  dbBusinesses.unshift(newBiz);
  res.status(201).json(newBiz);
});

app.post('/api/businesses/:id/reviews', (req, res) => {
  const { id } = req.params;
  const { user, rating, comment } = req.body;
  const biz = dbBusinesses.find(b => b.id === id);
  if (biz) {
    const review = {
      user: user || 'Anonymous',
      rating: Number(rating) || 5,
      comment: comment || '',
      date: new Date().toISOString().split('T')[0]
    };
    biz.reviews.push(review);
    // Recalculate average rating
    const totalRating = biz.reviews.reduce((acc, r) => acc + r.rating, 0);
    biz.rating = Number((totalRating / biz.reviews.length).toFixed(1));
    res.status(201).json(biz);
  } else {
    res.status(404).json({ error: 'Business not found' });
  }
});

// Events
app.get('/api/events', (req, res) => {
  res.json(dbEvents);
});

app.post('/api/events', (req, res) => {
  const newEvent = {
    id: `event-${Date.now()}`,
    ...req.body
  };
  dbEvents.unshift(newEvent);
  res.status(201).json(newEvent);
});

// Offers & Deals
app.get('/api/offers', (req, res) => {
  res.json(dbOffers);
});

app.post('/api/offers', (req, res) => {
  const newOffer = {
    id: `offer-${Date.now()}`,
    ...req.body
  };
  dbOffers.unshift(newOffer);
  res.status(201).json(newOffer);
});

// News
app.get('/api/news', (req, res) => {
  res.json(dbNews);
});

app.post('/api/news', (req, res) => {
  const newNews = {
    id: `news-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  };
  dbNews.unshift(newNews);
  res.status(201).json(newNews);
});

// Emergency contacts
app.get('/api/emergency', (req, res) => {
  res.json(dbEmergency);
});

// Donors
app.get('/api/donors', (req, res) => {
  res.json(dbDonors);
});

app.post('/api/donors', (req, res) => {
  const newDonor = {
    id: `donor-${Date.now()}`,
    lastDonation: 'Never',
    ...req.body
  };
  dbDonors.unshift(newDonor);
  res.status(201).json(newDonor);
});

// Lost & Found
app.get('/api/lostfound', (req, res) => {
  res.json(dbLostFound);
});

app.post('/api/lostfound', (req, res) => {
  const newItem = {
    id: `lf-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  };
  dbLostFound.unshift(newItem);
  res.status(201).json(newItem);
});

// Community
app.get('/api/community', (req, res) => {
  res.json(dbCommunity);
});

app.post('/api/community', (req, res) => {
  const newPost = {
    id: `post-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    likes: 0,
    replies: [],
    ...req.body
  };
  dbCommunity.unshift(newPost);
  res.status(201).json(newPost);
});

app.post('/api/community/:id/replies', (req, res) => {
  const { id } = req.params;
  const { author, content } = req.body;
  const post = dbCommunity.find(p => p.id === id);
  if (post) {
    const reply = {
      author: author || 'Resident',
      content,
      date: new Date().toISOString().split('T')[0]
    };
    post.replies.push(reply);
    res.status(201).json(post);
  } else {
    res.status(404).json({ error: 'Post not found' });
  }
});

app.post('/api/community/:id/likes', (req, res) => {
  const { id } = req.params;
  const post = dbCommunity.find(p => p.id === id);
  if (post) {
    post.likes += 1;
    res.json(post);
  } else {
    res.status(404).json({ error: 'Post not found' });
  }
});

// Blogs
app.get('/api/blogs', (req, res) => {
  res.json(dbBlogs);
});

// Traffic
app.get('/api/traffic', (req, res) => {
  res.json(dbTraffic);
});

app.post('/api/traffic', (req, res) => {
  const newAlert = {
    id: `tr-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...req.body
  };
  dbTraffic.unshift(newAlert);
  res.status(201).json(newAlert);
});

// Admin Panel statistics / logs
app.get('/api/admin/stats', (req, res) => {
  res.json({
    usersCount: 1482,
    businessesCount: dbBusinesses.length,
    jobsCount: dbJobs.length,
    hospitalsCount: dbHospitals.length,
    doctorsCount: dbDoctors.length,
    restaurantsCount: dbRestaurants.length,
    propertiesCount: dbProperties.length,
    eventsCount: dbEvents.length,
    dealsCount: dbOffers.length,
    newsCount: dbNews.length,
    bloodDonorsCount: dbDonors.length,
    lostFoundCount: dbLostFound.length,
    communityPostsCount: dbCommunity.length,
    revenue: {
      listings: 45000,
      ads: 18400,
      premiumSubscriptions: 120000,
      total: 183400
    },
    ads: [
      { id: 'ad-1', title: 'Aga Khan Pharmacy Banner', status: 'Active', position: 'Header', impressions: 4820 },
      { id: 'ad-2', title: 'Royal Taj Platter Promo', status: 'Active', position: 'Sidebar', impressions: 9284 }
    ]
  });
});

// ================= AI POWERED ASSISTANT / SEARCH =================
app.post('/api/gemini/assist', async (req, res) => {
  const { prompt, currentTab } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Construct a localized context rich system instruction
  const systemInstruction = `
    You are Hyderabad Hub Assistant, a hyper-personalized local AI concierge for Hyderabad, Sindh, Pakistan.
    Your mission is to guide users to discover jobs, businesses, restaurants, medical centers, and culture in Hyderabad.
    
    Local culture context:
    - Neighborhoods: Latifabad (Units 1 to 12), Qasimabad, Hirabad, Saddar Cantonment, Gari Khata, Autobahn Road, Citizen Club Road, Wadhu Wah Road, Thandi Sarak, Shahi Bazar.
    - Food culture: Bombay Bakery (famous for Chocolate & Macaroon cake), Rabri from Shahi Bazar, Badam Thadal (refreshing almond-poppy seed drink served in clay glasses), Biryani, Sajji in Saddar.
    - Historical spots: Pacco Qillo (Fort), Tomb of Mian Ghulam Shah Kalhoro, Rani Bagh Zoo, Sindh Museum, Indus River view at bypass, Jamshoro nearby.
    - Universities: Mehran University (MUET), Liaquat University of Medical & Health Sciences (LUMHS), University of Sindh.
    - Spirit/Language: The city is culturally rich, speaking Sindhi and Urdu. Use welcoming local phrases like "Salamat", "Keda Haaol Aaheen", "Khush Aahyoo", "Jiye Sindh".

    Help answer queries concisely and elegantly.
    If requested, generate a schema markup for LocalBusiness or JobPosting.
    Always structure your answers with beautiful markdown, bullet points, and high readability. Keep the response helpful and warm.
  `;

  try {
    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `User asks regarding page tab "${currentTab || 'General'}": ${prompt}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: response.text });
    } else {
      // Fallback local mockup AI responses if API Key is not set up
      console.log('No Gemini API client, generating local mockup response');
      let fallbackText = '';
      const lower = prompt.toLowerCase();
      if (lower.includes('cake') || lower.includes('bakery') || lower.includes('bombay')) {
        fallbackText = `🎂 **Bombay Bakery Care**
        Bombay Bakery located in Saddar Cantonment has been baking legendary cakes since 1911.
        *   **Famous Cakes**: Chocolate Cake, Macaroon Cake, Coffee Cake.
        *   **Tip**: Go early (around 10 AM or 4 PM) as they sell out fast! Friday is closed.`;
      } else if (lower.includes('rabri') || lower.includes('sweet')) {
        fallbackText = `🥛 **Shahi Bazar Rabri Special**
        For the best traditional sweet experience in Hyderabad:
        *   Head over to **Shahi Bazar** or **Chotki Bazar**.
        *   Try the delicious thick, cream-layered **Rabri** served in traditional clay pots.
        *   It has been the signature sweet of Hyderabad, Sindh for over 70 years!`;
      } else if (lower.includes('hospital') || lower.includes('doctor') || lower.includes('emergency')) {
        fallbackText = `🏥 **Medical Concierge Info**:
        For general trauma and public sector: **Liaquat University Hospital (Civil Hospital)** in Saddar.
        For maternal/child care: **Aga Khan Maternal and Child Care Centre** on Jamshoro Road.
        For emergency ambulances: dial **115 (Edhi)** or **1122**.`;
      } else if (lower.includes('jobs') || lower.includes('career') || lower.includes('work')) {
        fallbackText = `💼 **Hyderabad Careers Update**:
        We currently have active openings in:
        *   **Healthcare**: Rajputana Hospital Senior Medical Officer.
        *   **Education**: Assistant Professor at Mehran University (MUET).
        *   **Remote Work**: Social Media Marketing specialist.
        Let me know if you would like to submit a new job listing!`;
      } else {
        fallbackText = `✨ **Salamat & Welcome to Hyderabad Hub!**
        I am your smart assistant for Hyderabad, Sindh. I can guide you to find:
        *   Best Biryani and traditional dining spots on **Autobahn Road**.
        *   Upcoming exhibitions and sufi music events at **Rani Bagh**.
        *   Blood Donors in **Qasimabad** and **Latifabad**.
        *   Contact phone numbers for **HESCO** electricity complaints.
        
        *Your prompt was: "${prompt}". Configure your GEMINI_API_KEY in the Secrets menu to receive fully dynamic live-grounded responses!*`;
      }
      res.json({ text: fallbackText });
    }
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error.message || 'Error executing AI generation' });
  }
});


// ================= VITE OR STATIC SERVING =================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hyderabad Hub Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
