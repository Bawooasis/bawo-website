import { IMAGES } from "./images";

export const CONTENT = {
  partnerWithUs: {
    headline: "Already gathering people in New York?",
    body: "Run a Circle, a church group, a promoter list or a business? List your events here so your people can find them. If you own a kitchen, salon, shop or service in NYC, sign in to claim your listing and keep your hours and photos current.",
    ctaLabel: "Partner with us",
    inquiryEmail:
      import.meta.env.VITE_B2B_CONTACT_EMAIL || "Axadegbenro@gmail.com",
    emailSubject: "BawoSocial Business & Community Partner",
  },

  communityMission: {
    title: "What you’d usually ask the group chat for.",
    subtitle:
      "BawoSocial is for the Afro diaspora in New York. Find people to meet up with, places that feel like home, and what’s on this week, from Owambe to Afrobeats nights.",
    pillars: [
      {
        title: "Spots people vouch for",
        description:
          "Kitchens, markets, lounges, salons, churches, mosques and services we’ve checked across NYC. Own one? Sign in and claim it.",
      },
      {
        title: "Events worth leaving the house for",
        description:
          "Afrobeats nights, Owambe parties, supper clubs and mixers in all five boroughs.",
      },
      {
        title: "Circles with a purpose",
        description:
          "New to NYC, Safe Space for the Girls, Brotherhood NYC, Food & Chop NYC and Faith & Reflection. Each one says why it meets, who’s in it and when the next hang is.",
      },
    ],
  },

  // Hero Section
  hero: {
    kicker: "Now in New York City",
    title: {
      lead: "Where the Afro diaspora ",
      highlight: "comes together",
    },
    subtitle: "Find your people, the spots that taste like home, and something to do this weekend.",
    ctaPrimary: "Join BawoSocial",
    ctaMicrocopy: "Circles and events across NYC.",
    ctaSecondary: "Join BawoSocial",
    joinHref: "#join",
    partnerHref: "/businesses",
    partnerCta: "Partner with us",
    shareWhatsApp:
      "Have you seen BawoSocial? It’s for the Afro diaspora in NYC, with spots, events and Circles in one app: https://www.joinbawo.com?utm_source=whatsapp",
    shareLink: "https://www.joinbawo.com?utm_source=share",
    shareCopy: "Copy link",
    shareCopied: "Copied!",
    knowWhenLaunch: "Join BawoSocial",
    knowWhenLaunchShort: "Join",
    /** Interactive iPhone 17 Pro App Showcase  -  real mobile product screens + live NYC metadata. */
    nextPreview: [
      {
        kicker: "Explore map",
        title: "Spots we’ve checked across NYC",
        badge: "140+ and counting",
        liveMetric: "Brooklyn, Harlem, Queens, the Bronx, Staten Island",
        highlights: [
          "Brooklyn Suya Spot and BUKA, with ratings and directions",
          "Filter by Food, Shop, Resources and Services",
          "Own a business? Sign in and claim your listing",
        ],
        description:
          "Search a map of NYC kitchens, markets, lounges, salons and community services. Tap a pin for hours, ratings and directions.",
        image: IMAGES.showcase.explore,
        imageShot: IMAGES.showcase.exploreShot,
        imageAlt:
          "BawoSocial Explore Map screen with NYC map pins and BUKA place card showing Directions 5.5 mi",
        layout: "full-screen" as const,
      },
      {
        kicker: "Circles",
        title: "Circles with a purpose",
        badge: "Start or join one",
        liveMetric: "Across all 5 boroughs",
        highlights: [
          "New in the city, Sunday after church, Afrobeats nights",
          "Professional networking, faith and wellness, sisterhood",
          "Every Circle says why it meets. It’s not just another chat.",
        ],
        description:
          "Start or join a Circle around the reason you meet. There’s chat inside, but the point is getting together in person.",
        image: IMAGES.showcase.startCircle,
        imageShot: IMAGES.showcase.startCircleShot,
        imageAlt:
          "BawoSocial Start a Circle screen with Open a room and bring your people in and Start a circle button",
        layout: "full-screen" as const,
      },
      {
        kicker: "Circle hub",
        title: "See who’s going before you go",
        badge: "People, plans, events",
        liveMetric: "Next gathering on the calendar",
        highlights: [
          "Brotherhood NYC: goals, check-ins and events",
          "See the next hang before you decide to pull up",
          "Friday Wins & Check-In with the brothers who show up",
        ],
        description:
          "Open a Circle like Brotherhood NYC to see why it meets, who’s in it and what’s next. Then show up.",
        image: IMAGES.showcase.circleFeed,
        imageShot: IMAGES.showcase.jobsShot,
        imageAlt:
          "BawoSocial Community Circles screen featuring NYC Jobs & Career Network with Join",
        layout: "full-screen" as const,
      },
      {
        kicker: "Events",
        title: "Afrobeats, Owambe and linkups",
        badge: "New events every week",
        liveMetric: "Rooftops, supper clubs, founder mixers",
        highlights: [
          "Afrobeats and Alte nights in Brooklyn and Lower Manhattan",
          "Supper clubs, suya pop-ups and holiday parties",
          "See who from your Circle is going",
        ],
        description:
          "Afrobeats nights, Owambe parties, supper clubs, rooftop linkups and mixers across the five boroughs.",
        image: IMAGES.showcase.events,
        imageShot: IMAGES.showcase.eventsShot,
        imageAlt:
          "BawoSocial Events screen featuring Afrobeats & Amapiano Fridays with Share, Get Tickets, and Save",
        layout: "full-screen" as const,
      },
      {
        kicker: "Ask AI",
        title: "Ask AI",
        badge: "Ask AI",
        liveMetric: "Answers for your part of NYC",
        highlights: [
          "\"Where can I get proper smoky party Jollof & asun tonight?\"",
          "\"Best barber or knotless braids in Crown Heights?\"",
          "\"Which church, mosque, or networking mixer is near me?\"",
        ],
        description:
          "Want proper party jollof, pounded yam or suya tonight? Need a caterer, a braider or a church nearby? Ask and get an NYC answer.",
        image: IMAGES.showcase.concierge,
        imageShot: IMAGES.showcase.askAiShot,
        imageAlt:
          "BawoSocial Ask AI screen with suggestion cards for jollof, suya, groceries, and churches in NYC",
        layout: "full-screen" as const,
      },
    ],
  },

  // Trending Community Circles Showcase (with the 4 new cover artworks + new splash art)
  communityCircles: {
    eyebrow: "Circles",
    title: "Circles that actually meet up",
    subtitle:
      "Every Circle has a reason to exist, real people in it and a next hang on the calendar. There’s chat inside, but the point is showing up.",
    items: [
      {
        id: "new-to-nyc",
        badge: "New in the city",
        title: "New to NYC",
        members: "Newcomers in all 5 boroughs",
        purpose: "Meet your first people here and get a plan on the calendar.",
        nextGathering: "Next hang: weekend borough walk",
        prompt: "For anyone still figuring out which train to take.",
        description:
          "Just moved here? Get help with apartments and the subway, and meet people who already figured it out.",
        image: IMAGES.groups.newToNyc,
        imagePosition: "object-center",
      },
      {
        id: "safe-space-girls",
        badge: "Sisterhood",
        title: "Safe Space for the Girls",
        members: "Women only",
        purpose: "Brunch, career talk and real talk, in person.",
        nextGathering: "Next hang: rooftop brunch",
        prompt: "Sisterhood, soft life and showing up for each other.",
        description:
          "A women-only Circle for rooftop brunches, beauty tips, career wins and honest conversation.",
        image: IMAGES.groups.safeSpaceSisterhood,
        imagePosition: "object-[center_22%]",
      },
      {
        id: "afro-food-chop",
        badge: "Food & chop",
        title: "Food & Chop NYC",
        members: "Jollof, swallow, suya, groceries",
        purpose: "Meet up for jollof and suya, and share the grocery store worth crossing boroughs for.",
        nextGathering: "Next hang: suya night in Brooklyn",
        prompt: "Eat together, share your plugs, pull up.",
        description:
          "Smoky party jollof, suya, pepper soup, efo riro and pounded yam. Food is the reason to meet.",
        image: IMAGES.groups.afroFoodChop,
        imagePosition: "object-[center_65%]",
      },
      {
        id: "wellness-reflection",
        badge: "Faith and wellness",
        title: "Mental Wellness, Faith & Reflection",
        members: "Sunday after church",
        purpose: "Devotionals, Sunday hangs and protecting your peace.",
        nextGathering: "Next hang: Sunday after church",
        prompt: "Faith, wellness and a room with no judgment.",
        description:
          "Faith, devotionals, first-gen pressure and real support, in person and not only online.",
        image: IMAGES.groups.wellnessGoldenHour,
        imagePosition: "object-[center_20%]",
      },
      {
        id: "brotherhood-nyc",
        badge: "Brothers",
        title: "Brotherhood NYC",
        members: "Goals and real talk",
        purpose: "Career, faith and friendship with brothers who show up.",
        nextGathering: "Next hang: weekday goals check-in",
        prompt: "Set a goal, then pull up together.",
        description:
          "Real talk and goals with brothers across NYC.",
        image: IMAGES.groups.brotherhoodNyc,
        imagePosition: "object-[center_30%]",
      },
    ],
    showcase: {
      kicker: "Starting in New York City",
      title: "From Harlem to Flatbush, and over to Jersey",
      body: "Whether you just got here or grew up here, find Circles that meet on purpose, plus the kitchens, markets and events near you.",
      tags: [
        "Brooklyn",
        "Harlem & Manhattan",
        "Queens",
        "The Bronx",
        "Staten Island",
        "Caribbean NYC",
        "Faith & Reflection NYC",
      ],
      imageAlt: "BawoSocial Afro diaspora community artwork for New York City",
    },
  },

  // Live NYC Borough Pulse data for $50,000 Flagship Experience
  boroughPulse: [
    {
      name: "Brooklyn",
      tag: "Crown Heights, Bed-Stuy, Flatbush, Downtown BK",
      spotsCount: "48+ verified spots",
      highlight: "BUKA, suya nights, creatives and rooftop linkups",
    },
    {
      name: "Manhattan & Harlem",
      tag: "Harlem, Midtown, Times Square, Lower East Side",
      spotsCount: "36+ verified spots",
      highlight: "Afrobeats lounges, founder mixers and dinners",
    },
    {
      name: "Queens",
      tag: "Jamaica, Laurelton, Astoria, Long Island City",
      spotsCount: "32+ verified spots",
      highlight: "Kitchens, markets and family spots",
    },
    {
      name: "The Bronx",
      tag: "Williamsbridge, Fordham, Pelham Parkway",
      spotsCount: "28+ verified spots",
      highlight: "Bukas, Agege bread bakeries, churches, mosques and caterers",
    },
    {
      name: "Staten Island & NJ Corridor",
      tag: "North Shore, Newark, Jersey City",
      spotsCount: "24+ verified spots",
      highlight: "Community associations, supermarkets and weekend owambes",
    },
  ],

  // Join BawoSocial — stay on joinbawo.com
  earlyAccess: {
    title: "Join BawoSocial",
    titleHighlight: "and find your people in NYC.",
    subtitle: "Spots, events and Circles in one place",
    benefits: [
      {
        title: "Spots, events and Circles",
        description:
          "Places to eat and shop, Afrobeats and Owambe nights, Circles and Ask AI, all in one app.",
      },
      {
        title: "For business owners",
        description:
          "Own a restaurant, lounge, salon, market or service? Sign in through Partner with us and manage your listing.",
      },
      {
        title: "Hear from us first",
        description:
          "Leave your email and we’ll tell you when new Circles, events and features go live in NYC.",
      },
    ],
    cta: "Join BawoSocial",
    missionText:
      "Starting in New York, in all five boroughs.",
  },

  // Origin Story Section
  origin: {
    title: {
      lead: "Why ",
      highlight: "BawoSocial",
      closing: "",
    },
    paragraphs: [
      "We built this for people who want to get together on purpose. When someone asks where to find good jollof, or what’s on this weekend, we want the answer to be on BawoSocial.",
      {
        highlight: "BawoSocial",
        text: " works with the communities that already exist. We’re not here to replace them.",
      },
    ],
    visionText: "",
  },

  // Features Section
  features: {
    title: "Spots, events and Circles",
    items: [
      {
        title: "Verified spots",
        description:
          "Find and save restaurants, services and shops near you.",
      },
      {
        title: "Owambe and events",
        description: "See what’s on this week and who’s going.",
      },
      {
        title: "Community Circles",
        description:
          "Join or start a Circle around why you meet: new in the city, faith, nightlife or work.",
      },
      {
        title: "Ask AI",
        description: "Quick answers about local spots and the community.",
      },
    ],
  },

  // Testimonials Section
  testimonials: {
    title: "What We're Building For",
    subtitle: "Voices from the Afro diaspora across New York City",
    reviews: [
      {
        name: "Adaora O.",
        role: "Crown Heights, Brooklyn",
        quote:
          "Finally one place where our restaurants, weekend events, and Circles actually live together without noise.",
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
    title: "All five boroughs, plus New Jersey",
    subtitle: "Pick your borough and see what’s close.",
    description:
      "Circles, events and verified spots across Brooklyn, Harlem, Queens, the Bronx, Staten Island and New Jersey.",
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
    "Explore Map: Verified kitchens, markets, salons, and services in NYC.",
    "Ask AI: Instant recommendations for dining, nightlife, groceries, and NYC intel.",
    "Community Circles: New to NYC, Safe Space for the Girls, Brotherhood NYC, Food & Chop NYC.",
    "Curated Events: Afrobeats nights, Owambe parties, supper clubs, and professional mixers.",
    "Partner with us: Claim your listing, update hours & photos, and reach the Afro diaspora on BawoSocial.",
  ],

  // Final CTA Section
  finalCta: {
    title: "Join BawoSocial, or partner with us",
    subtitle:
      "Join to find your people in NYC. Run a business? Partner with us to manage your listing.",
    cta: "Join BawoSocial",
    ctaSecondary: "Join BawoSocial",
  },

  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "What is BawoSocial?",
        answer:
          "An app for the Afro diaspora in New York City. It has Circles, events, a map of verified spots and Ask AI, across all five boroughs.",
      },
      {
        question: "Who is BawoSocial for?",
        answer:
          "Anyone in the Afro diaspora: Caribbean, East African, West African and Afro-Latin communities, and anyone who loves the culture. People come for friendship, faith, nightlife or work. BawoSocial is not a dating app. If you own a kitchen, lounge, salon or service people love, partner with us so they can find you.",
      },
      {
        question: "How do businesses partner with BawoSocial or claim their listing?",
        answer:
          "Click Partner with us at the top of the page, or go to /businesses. Sign in with your BawoSocial account or make a business account, find your business in the directory, claim it, then update your details.",
      },
      {
        question: "How do I join BawoSocial?",
        answer:
          "Leave your email in any Join box on this page. We’ll keep you posted as BawoSocial grows in NYC.",
      },
      {
        question: "What businesses are on the BawoSocial Explore Map?",
        answer:
          "Kitchens, markets, lounges, grocery stores, braiding salons, barbershops, churches, mosques, shipping and cargo companies, and legal and immigration services across New York City.",
      },
      {
        question: "How is BawoSocial different from generic social apps or WhatsApp groups?",
        answer:
          "WhatsApp is for chatting. A Circle on BawoSocial says why it meets, who’s coming and when the next hang is. You also get a map of verified spots and this week’s events, without scrolling back through group threads.",
      },
    ],
  },

  // Footer
  footer: {
    brand: "BawoSocial",
    tagline:
      "For the Afro diaspora in New York City: Circles, events and spots that feel like home.",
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
    copyright: "2026 BawoSocial. Starting in NYC.",
  },

  // Email Signup
  emailSignup: {
    title: "Join BawoSocial",
    subtitle:
      "Stay connected as BawoSocial grows with the Afro diaspora across NYC",
    placeholder: "Enter your email address",
    cta: "Join BawoSocial",
    success: "Thanks! You're on the BawoSocial list.",
    error: "Please enter a valid email address.",
  },

  // Join form (email signup on joinbawo.com)
  waitlist: {
    title: "Join BawoSocial",
    subtitle:
      "Stay connected as BawoSocial grows with the Afro diaspora across NYC",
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
