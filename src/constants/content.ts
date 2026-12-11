import { IMAGES } from "./images";

export const CONTENT = {
  partnerWithUs: {
    headline: "Already gathering people in New York?",
    body: "We’re built to work with you — list your events, get your members answers faster. Own a Nigerian restaurant, Caribbean kitchen, buka, salon, market, or business in NYC? Sign in to claim your listing and update your storefront.",
    ctaLabel: "Partner with us",
    inquiryEmail:
      import.meta.env.VITE_B2B_CONTACT_EMAIL || "Axadegbenro@gmail.com",
    emailSubject: "BawoSocial Business & Community Partner",
  },

  communityMission: {
    title: "People, places, and nights in one home.",
    subtitle:
      "BawoSocial is for Black and Afro community in NYC. Find people to gather with, places that feel like home — including Nigerian restaurants and Caribbean kitchens — and this week’s Owambe & Afrobeats events.",
    pillars: [
      {
        title: "Explore Verified Spots",
        description:
          "Discover verified Nigerian restaurants, Caribbean kitchens, bukas, suya spots, lounges, grocery markets, salons, churches, mosques, and professional services across NYC, or sign in to claim your own business.",
      },
      {
        title: "Curated Events & Owambe",
        description:
          "From Afrobeats nights, Owambe parties, and Independence Day celebrations to supper clubs, rooftop linkups, and professional mixers across all five boroughs.",
      },
      {
        title: "Circles with a purpose",
        description:
          "Join Circles like New to NYC, Safe Space for the Girls, Brotherhood NYC, Nigerian Food & Chop NYC, and Faith & Reflection — each one answers why we gather, who’s in it, and the next hang.",
      },
    ],
  },

  // Hero Section
  hero: {
    title: {
      lead: "For Black and Afro community ",
      highlight: "in the city",
    },
    subtitle: "Find people, places, and nights that feel like home.",
    ctaPrimary: "Join BawoSocial",
    ctaMicrocopy: "People, places, and nights — Circles and events across NYC.",
    ctaSecondary: "Join BawoSocial",
    joinHref: "#join",
    partnerHref: "/businesses",
    partnerCta: "Partner with us",
    shareWhatsApp:
      "Check out BawoSocial — for Black and Afro community in the city. Find people, places, and nights that feel like home, starting in NYC: https://www.joinbawo.com?utm_source=whatsapp",
    shareLink: "https://www.joinbawo.com?utm_source=share",
    shareTweet:
      "BawoSocial, for Black and Afro community in the city. Find people, places, and nights that feel like home — starting in NYC. joinbawo.com",
    shareCopy: "Copy link",
    shareCopied: "Copied!",
    knowWhenLaunch: "Join BawoSocial",
    knowWhenLaunchShort: "Join",
    /** Interactive iPhone 17 Pro App Showcase  -  real mobile product screens + live NYC metadata. */
    nextPreview: [
      {
        kicker: "Live in BawoSocial · Explore Map",
        title: "Explore Verified NYC Spots",
        badge: "140+ Verified NYC Spots",
        liveMetric: "Brooklyn · Harlem · Queens · Bronx · Staten Island",
        highlights: [
          "Brooklyn Suya Spot (Nigerian · 4.3 · Directions · 3.3 mi), BUKA",
          "Filter by Food, Shop, Resources & Services with golden NYC map pins",
          "Business owners can sign in to claim & verify their listing",
        ],
        description:
          "Search food, events, faith, and culture across an interactive NYC map of verified Nigerian restaurants, Caribbean kitchens, bukas, suya spots, grocery markets, salons, and community services, or sign in to claim your business listing.",
        image: IMAGES.showcase.explore,
        imageShot: IMAGES.showcase.exploreShot,
        imageAlt:
          "BawoSocial Explore Map screen with NYC map pins and BUKA place card showing Directions 5.5 mi",
        layout: "full-screen" as const,
      },
      {
        kicker: "Live in BawoSocial · Circles",
        title: "Circles with a purpose",
        badge: "Purpose · People · Next hang",
        liveMetric: "Active Circles Across All 5 Boroughs",
        highlights: [
          "New in the city, Sunday after church, Afrobeats nights",
          "Professional network, faith and wellness, sisterhood",
          "Each Circle answers why we gather — not a chat list",
        ],
        description:
          "Start or join a Circle around why you meet. Chat can happen inside; the home of Circles is people, purpose, and the next hang.",
        image: IMAGES.showcase.startCircle,
        imageShot: IMAGES.showcase.startCircleShot,
        imageAlt:
          "BawoSocial Start a Circle screen with Open a room and bring your people in and Start a circle button",
        layout: "full-screen" as const,
      },
      {
        kicker: "Live in BawoSocial · Circle Hub",
        title: "People, purpose, and the next hang",
        badge: "Purpose · People · Gatherings · Events",
        liveMetric: "Who’s pulling up · Next gathering",
        highlights: [
          "Brotherhood NYC — purpose, people, and events",
          "See the next hang before you decide to pull up",
          "Friday Wins & Check-In with the brothers who show up",
        ],
        description:
          "Step inside Circles like Brotherhood NYC to see why the community gathers, who’s in it, and what’s next — then show up in real life.",
        image: IMAGES.showcase.circleFeed,
        imageShot: IMAGES.showcase.jobsShot,
        imageAlt:
          "BawoSocial Community Circles screen featuring NYC Jobs & Career Network with Join",
        layout: "full-screen" as const,
      },
      {
        kicker: "Live in BawoSocial · Events & Nightlife",
        title: "Afrobeats, Owambe & Linkups",
        badge: "Curated Weekly Across NYC",
        liveMetric: "Rooftops · Supper Clubs · Founders Mixers",
        highlights: [
          "Afrobeats & Alte nights in Brooklyn and Lower Manhattan",
          "Nigerian supper clubs, suya pop-ups & Independence events",
          "See who from your Circle is pulling up before you go",
        ],
        description:
          "Afrobeats nights, Owambe celebrations, Nigerian supper clubs, rooftop linkups, and professional mixers for Black and Afro community across all five boroughs.",
        image: IMAGES.showcase.events,
        imageShot: IMAGES.showcase.eventsShot,
        imageAlt:
          "BawoSocial Events screen featuring Afrobeats & Amapiano Fridays with Share, Get Tickets, and Save",
        layout: "full-screen" as const,
      },
      {
        kicker: "Live in BawoSocial · Ask AI",
        title: "Ask AI",
        badge: "Ask AI",
        liveMetric: "Instant Local Recommendations",
        highlights: [
          "\"Where can I get proper smoky party Jollof & asun tonight?\"",
          "\"Best Nigerian-friendly barber or knotless braids in Crown Heights?\"",
          "\"Which church, mosque, or networking mixer is near me?\"",
        ],
        description:
          "Craving smoky party Jollof, pounded yam, efo riro, or suya? Looking for a caterer, braiding salon, or church? Ask AI for instant NYC answers.",
        image: IMAGES.showcase.concierge,
        imageShot: IMAGES.showcase.askAiShot,
        imageAlt:
          "BawoSocial Ask AI screen with suggestion cards for jollof, suya, groceries, and Nigerian churches in NYC",
        layout: "full-screen" as const,
      },
    ],
  },

  // Trending Community Circles Showcase (with the 4 new cover artworks + new splash art)
  communityCircles: {
    eyebrow: "Live Inside BawoSocial",
    title: "Circles that bring people together",
    subtitle:
      "Each Circle has a purpose: why we gather, who’s in it, and the next hang. Chat can happen inside — the job is community.",
    items: [
      {
        id: "new-to-nyc",
        badge: "New in the city",
        title: "New to NYC",
        members: "People across all 5 boroughs",
        purpose: "Land, meet your first people, and get a hang on the calendar.",
        nextGathering: "Next hang: weekend borough walk",
        prompt: "Why we gather: make the city feel less new.",
        description:
          "Just landed or new in town? Apartments, transit, and weekend linkups with people who already found their way.",
        image: IMAGES.groups.newToNyc,
        imagePosition: "object-center",
      },
      {
        id: "safe-space-girls",
        badge: "Sisterhood",
        title: "Safe Space for the Girls",
        members: "Women-only · People who show up",
        purpose: "Brunch, career, and real talk — in person, not just in a thread.",
        nextGathering: "Next hang: rooftop brunch",
        prompt: "Why we gather: sisterhood, soft life, and showing up for each other.",
        description:
          "A women-only Circle for sisterhood, rooftop brunches, beauty tips, career wins, and real talk across NYC.",
        image: IMAGES.groups.safeSpaceSisterhood,
        imagePosition: "object-[center_22%]",
      },
      {
        id: "afro-food-chop",
        badge: "Food & chop",
        title: "Nigerian Food & Chop NYC",
        members: "Jollof · Swallow · Suya · Groceries",
        purpose: "Meet up for jollof, suya, and the grocery run worth crossing boroughs for.",
        nextGathering: "Next hang: suya night in Brooklyn",
        prompt: "Why we gather: eat together, swap plugs, pull up.",
        description:
          "From smoky Lagos owambe Jollof, suya, and pepper soup to efo riro, pounded yam, and grocery plugs — Nigerian kitchens as the reason to meet.",
        image: IMAGES.groups.afroFoodChop,
        imagePosition: "object-[center_65%]",
      },
      {
        id: "wellness-reflection",
        badge: "Faith and wellness",
        title: "Mental Wellness, Faith & Reflection",
        members: "People · Sunday after church",
        purpose: "Sunday after church, devotionals, and protecting your peace.",
        nextGathering: "Next hang: Sunday after church",
        prompt: "Why we gather: faith, wellness, and a judgment-free room.",
        description:
          "A warm Circle for faith reflections, devotionals, first-gen pressure, and genuine support — gathering in person, not only online.",
        image: IMAGES.groups.wellnessGoldenHour,
        imagePosition: "object-[center_20%]",
      },
      {
        id: "brotherhood-nyc",
        badge: "Brothers",
        title: "Brotherhood NYC",
        members: "Brothers · Goals · Real talk",
        purpose: "Career, faith, and friendship with brothers who show up.",
        nextGathering: "Next hang: weekday goals check-in",
        prompt: "Why we gather: lock in a goal, then pull up together.",
        description:
          "Real talk, goals, and brothers who show up — career, faith, and friendship across NYC.",
        image: IMAGES.groups.brotherhoodNyc,
        imagePosition: "object-[center_30%]",
      },
    ],
    showcase: {
      kicker: "Black and Afro community · Starting in NYC",
      title: "People, places, and nights across all five boroughs",
      body: "Whether you just landed or grew up in the city, BawoSocial connects you with Circles that gather on purpose — plus verified Nigerian restaurants, Caribbean kitchens, bukas, suya spots, grocery markets, and events right outside your door.",
      tags: [
        "Brooklyn",
        "Harlem & Manhattan",
        "Queens",
        "The Bronx",
        "Staten Island",
        "Caribbean NYC",
        "Faith & Reflection NYC",
      ],
      imageAlt: "BawoSocial Black and Afro community artwork for New York City",
    },
  },

  // Live NYC Borough Pulse data for $50,000 Flagship Experience
  boroughPulse: [
    {
      name: "Brooklyn",
      tag: "Crown Heights · Bed-Stuy · Flatbush · Downtown BK",
      spotsCount: "48+ Verified Spots",
      highlight: "BUKA, suya nights, Nigerian creatives & rooftop linkups",
    },
    {
      name: "Manhattan & Harlem",
      tag: "Harlem · Midtown · Times Square · Lower East Side",
      spotsCount: "36+ Verified Spots",
      highlight: "Afrobeats lounges, founders mixers & dining",
    },
    {
      name: "Queens",
      tag: "Jamaica · Laurelton · Astoria · Long Island City",
      spotsCount: "32+ Verified Spots",
      highlight: "Nigerian kitchens, Caribbean spots, grocery markets & family hubs",
    },
    {
      name: "The Bronx",
      tag: "Williamsbridge · Fordham · Pelham Parkway",
      spotsCount: "28+ Verified Spots",
      highlight: "Bukas, fresh Agege bread bakeries, churches, mosques & caterers",
    },
    {
      name: "Staten Island & NJ Corridor",
      tag: "North Shore · Newark · Jersey City",
      spotsCount: "24+ Verified Spots",
      highlight: "Community associations, supermarkets & weekend owambes",
    },
  ],

  // Join BawoSocial — stay on joinbawo.com
  earlyAccess: {
    title: "Join BawoSocial.",
    titleHighlight: "For Black and Afro community.",
    subtitle: "Culture hub · Community Circles · Partner with us",
    benefits: [
      {
        title: "Find people, places, and nights",
        description:
          "Discover verified spots, Circles with a purpose, Afrobeats and Owambe events, and Ask AI — all in one home on BawoSocial.",
      },
      {
        title: "Partner with BawoSocial",
        description:
          "Own a Nigerian restaurant, Caribbean kitchen, buka, lounge, salon, market, or service? Use Partner with us to sign in and manage your verified profile.",
      },
      {
        title: "Stay close to your people",
        description:
          "Leave your email to join BawoSocial updates as we grow with Black and Afro community across NYC.",
      },
    ],
    cta: "Join BawoSocial",
    missionText:
      "For Black and Afro community in the city, starting with deep roots across all five boroughs of New York.",
  },

  // Origin Story Section
  origin: {
    title: {
      lead: "Why ",
      highlight: "BawoSocial",
      closing: "",
    },
    paragraphs: [
      "Built for people who want to gather on purpose. When someone asks ‘where’s good jollof near me?’ or ‘what’s on this weekend?’, BawoSocial is the answer.",
      {
        highlight: "BawoSocial",
        text: " partners with existing communities instead of replacing them.",
      },
    ],
    visionText: "",
  },

  // Features Section
  features: {
    title: "Businesses. Events. Circles.",
    items: [
      {
        title: "Verified spots",
        description:
          "Save and find restaurants, services, and shops near you — including Nigerian restaurants and Caribbean kitchens.",
      },
      {
        title: "Owambe & Events",
        description: "See this week’s events and who’s pulling up.",
      },
      {
        title: "Community Circles",
        description:
          "Join or start a Circle around why you gather — new in the city, faith, nightlife, professional.",
      },
      {
        title: "Ask AI",
        description: "Quick answers about the community and local spots.",
      },
    ],
  },

  // Testimonials Section
  testimonials: {
    title: "What We're Building For",
    subtitle: "Voices from Black and Afro community across New York City",
    reviews: [
      {
        name: "Adaora O.",
        role: "Crown Heights, Brooklyn",
        quote:
          "Finally one place where our Nigerian restaurants, weekend events, and Circles actually live together without noise.",
        avatar: IMAGES.testimonials.adaora,
      },
      {
        name: "Emeka N.",
        role: "Harlem & Queens, NYC",
        quote:
          "When you move to New York, finding proper Jollof, a reliable barber, and people who feel like home shouldn't take six months.",
        avatar: IMAGES.testimonials.emeka,
      },
      {
        name: "Fatima B.",
        role: "The Bronx, NY",
        quote:
          "Something between a trusted map of our spots, a place to gather, and a warm family reunion in the city.",
        avatar: IMAGES.testimonials.fatima,
      },
    ],
  },

  // Global Reach Section
  globalReach: {
    title: "Black and Afro community across all 5 boroughs.",
    subtitle: "People, places, and nights — borough by borough.",
    description:
      "Starting with Circles, events, and verified spots — including Nigerian restaurants, bukas, Caribbean kitchens, and grocery markets — across Brooklyn, Harlem, Queens, The Bronx, and Staten Island.",
    cities: [
      { name: "Brooklyn", country: "🇺🇸" },
      { name: "Harlem", country: "🇺🇸" },
      { name: "Queens", country: "🇺🇸" },
      { name: "The Bronx", country: "🇺🇸" },
      { name: "Staten Island", country: "🇺🇸" },
      { name: "New Jersey", country: "🇺🇸" },
    ],
  },

  inAppFeatureCaptions: [
    "Explore Map: Verified Nigerian restaurants, Caribbean kitchens, bukas, suya spots, markets, salons, and services in NYC.",
    "Ask AI: Instant recommendations for dining, nightlife, groceries, and NYC intel.",
    "Community Circles: New to NYC, Safe Space for the Girls, Brotherhood NYC, Nigerian Food & Chop NYC — purpose, people, next hang.",
    "Curated Events: Afrobeats nights, Owambe parties, supper clubs, and professional mixers.",
    "Partner with us: Claim your listing, update hours & photos, and reach Black and Afro community on BawoSocial.",
  ],

  // Final CTA Section
  finalCta: {
    title: "Join BawoSocial or Partner with us.",
    subtitle:
      "Stay with the culture hub for Black and Afro community in NYC, or Partner with BawoSocial to manage your verified listing.",
    cta: "Join BawoSocial",
    ctaSecondary: "Join BawoSocial",
  },

  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What is BawoSocial?",
        answer:
          "The culture hub for Black and Afro community in the city, starting across all 5 boroughs of NYC. Find people, places, and nights that feel like home — Circles, events, verified spots, and Ask AI.",
      },
      {
        question: "Who is BawoSocial for?",
        answer:
          "Black and Afro community in NYC — African American, West African, Caribbean, Afro-Latino, mixed, and friends of the culture. Come for community, friendship, faith, nightlife, or professional life. BawoSocial is not a dating app. If you own a Nigerian restaurant, Caribbean kitchen, lounge, salon, or service, Partner with us so the community can find you.",
      },
      {
        question: "How do businesses partner with BawoSocial or claim their listing?",
        answer:
          "Click 'Partner with us' in the top navigation bar (or visit /businesses) to open Partner with BawoSocial. You can log in with your existing BawoSocial account or create a new business account, search the Explore directory for your business, submit an ownership claim, and update your profile details.",
      },
      {
        question: "How do I join BawoSocial?",
        answer:
          "Use Join BawoSocial anywhere on this page to stay on joinbawo.com and leave your email. You will hear from us as BawoSocial grows with Black and Afro community across NYC.",
      },
      {
        question: "What businesses are on the BawoSocial Explore Map?",
        answer:
          "Our Explore Map and Resource Directory feature verified Nigerian restaurants, Caribbean kitchens, bukas, suya spots, lounges, grocery stores, braiding salons, barbershops, churches, mosques, shipping/cargo companies, and legal/immigration services across New York City.",
      },
      {
        question: "How is BawoSocial different from generic social apps or WhatsApp groups?",
        answer:
          "WhatsApp is for chats. Circles on BawoSocial are community spaces: why we meet, who’s coming, and the next hang. Pair that with a searchable map of verified spots (Nigerian restaurants, Caribbean kitchens, and more) and this week’s events — without hunting through group threads.",
      },
    ],
  },

  // Footer
  footer: {
    brand: "BawoSocial",
    tagline:
      "Connecting Black and Afro community in New York City through culture, Circles, curated events, and verified spots — including Nigerian restaurants and Caribbean kitchens.",
    sections: {
      quickLinks: {
        title: "Quick Links",
        links: [
          { label: "Partner with us", href: "/businesses" },
          { label: "Community Circles", href: "#community-circles" },
          { label: "NYC Network", href: "#building-the-network" },
          { label: "About BawoSocial", href: "#about" },
          { label: "Features", href: "#features" },
          { label: "Events", href: "/nyc#events" },
          { label: "Join BawoSocial", href: "#join" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      legal: {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Terms of Service", href: "/terms" },
          { label: "Support", href: "/support" },
          { label: "Affiliate disclosure", href: "/affiliate-disclosure" },
        ],
      },
    },
    copyright: "2026 BawoSocial. For Black and Afro community · Starting in NYC.",
  },

  // Email Signup
  emailSignup: {
    title: "Join BawoSocial",
    subtitle:
      "Stay connected as BawoSocial grows with Black and Afro community across NYC",
    placeholder: "Enter your email address",
    cta: "Join BawoSocial",
    success: "Thanks! You're on the BawoSocial list.",
    error: "Please enter a valid email address.",
  },

  // Join form (email signup on joinbawo.com)
  waitlist: {
    title: "Join BawoSocial",
    subtitle:
      "Stay connected as BawoSocial grows with Black and Afro community across NYC",
    button: "Join BawoSocial",
    success: "Thanks! You're on the BawoSocial list.",
    error: "Please enter a valid email address.",
    helperText: "We'll never spam you. Unsubscribe anytime.",
    fields: {
      name: "Your name",
      email: "Your email",
      city: "Borough or City (optional)",
    },
  },
} as const;
