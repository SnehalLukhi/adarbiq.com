// Central copy and structure for the Adarbiq site.
import {
  Award,
  BarChart3,
  Camera,
  Clock,
  DollarSign,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  LineChart,
  Link2,
  Mail,
  Megaphone,
  MessageCircle,
  Puzzle,
  Rocket,
  Search,
  Share2,
  Shield,
  Target,
  TrendingUp,
  Users,
  Video,
  Wallet,
} from 'lucide-react'

export const CONTACT = {
  email: 'info@adarbiq.com',
  addressLines: ['531A Upper Cross Street', '#04-95 Hong Lim Complex', 'Singapore-051531'],
  addressOneLine: '531A Upper Cross Street, #04-95 Hong Lim Complex, Singapore-051531',
  hours: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM', 'Sunday: Closed'],
  hoursShort: ['Mon-Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'],
  // General map view only - deliberately not centered on (or marking) our business address.
  mapEmbed: 'https://www.google.com/maps?ll=51.5074,-0.1278&z=15&output=embed',
  mapLink: 'https://www.google.com/maps',
}

// Icon lookup for card icons referenced by name in the service data below.
export const CARD_ICONS = { Search, Megaphone, FileText, Mail, Puzzle, Rocket, BarChart3, Link2, Shield, FlaskConical, LineChart, Users, Target, TrendingUp, Wallet, Camera, ImageIcon, Video }

// Order follows the navigation: Search Arbitrage, Social Media Marketing, Monetisation Solutions, Digital Marketing.
export const SERVICES = [
  {
    slug: 'search-arbitrage',
    name: 'Search Arbitrage',
    icon: Search,
    quotePath: '/searcharbitragesquote',
    quoteLabel: 'Get Started',
    tagline: 'Acquire undervalued clicks and convert them with premium demand partners.',
    badge: 'Search Arbitrage',
    heroTitle: 'Search Arbitrage',
    heroIntro: 'Acquire undervalued clicks and convert them with premium demand partners.',
    intro: [
      'We buy undervalued clicks from multiple sources and monetize them through premium demand partners.',
      'Our system auto-routes traffic to Afd, Rsoc, Afs, Yahoo and Bing based on yield, compliance and user intent.',
      'Everything is measured server-side with real-time throttling, scrub protection and price-mapping.',
    ],
    blocks: [
      {
        heading: 'Arbitrage Stack',
        intro: 'Afd, Rsoc, Afs, Yahoo & Bing — the core partners we integrate with and optimize across.',
        cols: 3,
        cards: [
          {
            title: 'Afd (Google AdSense for Domains)',
            desc: "Transform parked domains into high-converting revenue streams with Google's premium demand ecosystem and AI-powered optimization.",
            icon: 'Search',
            bullets: [
              'AI-driven feed integration with real-time quality scoring and RPM optimization.',
              'Advanced page-level A/B testing for maximum revenue per visitor.',
              'Enterprise-grade throttling, fraud protection, and compliance monitoring.',
              '2025-ready: Machine learning algorithms for predictive yield optimization.',
              'Global scale: Multi-region deployment with localized ad experiences.',
            ],
          },
          {
            title: 'Rsoc',
            desc: 'Revolutionary search arbitrage platform connecting premium publishers with high-intent buyers through advanced programmatic infrastructure.',
            icon: 'Megaphone',
            bullets: [
              'Next-gen multi-feed demand orchestration with real-time bid optimization.',
              'AI-powered compliance filtering and brand safety protection.',
              'Dynamic bid shading and floor optimization for maximum yield.',
              '2025 innovation: Predictive analytics for traffic quality scoring.',
              'Enterprise integration: Seamless API connectivity and custom reporting.',
            ],
          },
          {
            title: 'Afs (AdSense for Search)',
            desc: "Monetize internal search traffic with Google's cutting-edge search monetization technology and privacy-first approach.",
            icon: 'FileText',
            bullets: [
              'Advanced custom search UX with personalized ad placements and user experience optimization.',
              'AI-driven query-level blocking and brand safety with real-time content analysis.',
              'Server-side metrics, callbacks, and comprehensive analytics dashboard.',
              '2025 features: Privacy-compliant tracking and cookieless attribution.',
              'Global reach: Multi-language support with localized search experiences.',
            ],
          },
          {
            title: 'Yahoo Search Partners',
            desc: "Leverage Yahoo's premium search ecosystem with advanced monetization tools and global reach capabilities.",
            icon: 'Mail',
            bullets: [
              'Direct Yahoo feed integration with real-time performance optimization.',
              'Advanced marketplace routing with intelligent traffic distribution.',
              'Enterprise-grade fallback rules and sub-100ms latency control.',
              "2025 advantage: Yahoo's privacy-focused advertising platform.",
              'Global monetization: Multi-region support with localized ad experiences.',
            ],
          },
          {
            title: 'Microsoft Bing Ads',
            desc: "Maximize revenue through Microsoft's sophisticated search advertising platform with AI-powered optimization.",
            icon: 'Mail',
            bullets: [
              'Direct Microsoft feed integration with advanced bid management.',
              'AI-driven marketplace performance routing and yield optimization.',
              'Enterprise fallback rules with intelligent traffic allocation.',
              "2025 innovation: Microsoft's privacy-first advertising solutions.",
              'Global scale: Worldwide reach with localized targeting and optimization.',
            ],
          },
        ],
      },
      {
        heading: 'Arbitrage Partners',
        intro: 'We integrate with premium search demand and optimize in real time for RPM and compliance.',
        cols: 4,
        cards: [
          { title: 'Afd (AdSense for Domains)', bullets: ['Quality scoring', 'RPM experiments', 'Scrub protection'] },
          { title: 'Rsoc', bullets: ['Multi-feed orchestration', 'Compliance filtering', 'Bid shading'] },
          { title: 'Afs (AdSense for Search)', bullets: ['Custom search UI', 'Brand safety', 'Server-side metrics'] },
          { title: 'Yahoo + Bing', bullets: ['Direct feed testing', 'Marketplace routing', 'Latency control'] },
        ],
      },
      {
        heading: 'Acquire, Route, Monetize',
        cols: 3,
        cards: [
          { title: 'Acquire', desc: 'Buy undervalued clicks from multiple sources with smart budgets and rules.', icon: 'Target' },
          { title: 'Route', desc: 'Match queries to the best-paying partner in real time using our price map.', icon: 'Link2' },
          { title: 'Monetize', desc: 'Serve compliant results and high-RPM formats; measure, learn, and iterate.', icon: 'Wallet' },
        ],
      },
      {
        heading: 'Monetisation Solutions',
        cols: 3,
        cards: [
          { title: 'Ad Mediation & Demand Aggregation', desc: 'Connect to multiple ad networks and maximize yield.', icon: 'Puzzle', bullets: ['Optimize fill rates, eCPMs and revenues.', 'Waterfall and in-app header bidding.'] },
          { title: 'Programmatic Ad Serving', desc: 'Deliver ads via RTB, PMPs and SSPs.', icon: 'Rocket', bullets: ['Support banners, video, rewarded formats.', 'Automate placements for better ROI.'] },
          { title: 'High-Impact Ad Formats', desc: 'Engaging formats that boost revenue.', icon: 'TrendingUp', bullets: ['Rewarded video ads for apps.', 'Interactive and immersive ads.', 'High CPM experiences.'] },
          { title: 'Yield Optimization & Analytics', desc: 'Real-time tracking and optimization.', icon: 'BarChart3', bullets: ['ML for floor pricing.', 'Prioritize high-paying partners.'] },
          { title: 'Affiliate & Subscription Models', desc: 'Diversified monetisation for web and apps.', icon: 'Wallet', bullets: ['Affiliate links and partnerships.', 'Premium subscriptions.', 'Hybrid models.'] },
        ],
      },
      {
        heading: 'Engagement & Strategy',
        cols: 3,
        cards: [
          { title: 'User Engagement Strategies', desc: 'Retain users with incentive-driven experiences.', icon: 'Users', bullets: ['Push notifications for re-engagement.', 'In-app gamification (rewards, badges).', 'Loyalty programs.'] },
          { title: 'Audience Targeting & Data Strategy', desc: 'Make data-driven decisions.', icon: 'Target', bullets: ['Collect & analyze user behavior.', 'Segment by location/interests/actions.', 'Use AI to predict intent.'] },
          { title: 'Ad Quality & Fraud Protection', desc: 'Protect budgets and brand safety.', icon: 'Shield', bullets: ['Block IVT and fake clicks.', 'Ensure brand-safe advertising.', 'Industry-standard detection.'] },
          { title: 'Monetisation Strategy Consulting', desc: 'Tailored consulting for publishers & advertisers.', icon: 'LineChart', bullets: ['Roadmap for short- and long-term growth.', 'Dedicated expert advice.'] },
        ],
      },
    ],
  },
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    icon: Share2,
    quotePath: '/socialmediamarketingquote',
    quoteLabel: 'Get Started',
    tagline: 'Grow brand awareness and community with performance creatives.',
    badge: 'Social Media Marketing',
    heroTitle: 'Own Every Social Channel',
    heroIntro: 'We build platform-native campaigns and creatives that entertain, educate and convert across Facebook, TikTok, Snapchat, LinkedIn and Twitter (X).',
    intro: [
      'We plan, produce and optimize social campaigns that drive measurable outcomes across Meta, LinkedIn, TikTok and more.',
      'Our creative and media teams iterate fast using data to improve CPAs and ROAS.',
      'From audience strategy and content production to attribution and CRM, we cover the full social growth stack.',
    ],
    blocks: [
      {
        heading: 'Channel Playbooks',
        intro: 'High-impact creative formats, audience strategies and optimization frameworks for each platform.',
        cols: 3,
        cards: [
          { title: 'Facebook', bullets: ['Meta Advantage+ campaigns with AI-powered optimization', 'Facebook Shops + Instagram Checkout integration', 'Creator monetization through Reels Play bonus program', 'Live shopping events with instant checkout', 'Branded content partnerships and sponsored posts', 'Advanced audience targeting with custom and lookalike audiences', 'CAPI integration for enhanced conversion tracking', 'Facebook Gaming monetization for content creators'] },
          { title: 'TikTok', bullets: ['TikTok Shop integration with live commerce features', 'Creator Fund and TikTok Creator Rewards program', 'Branded hashtag challenges with viral potential', 'Spark Ads on trending UGC content', 'TikTok for Business advertising suite', 'Influencer partnerships and creator collaborations', 'TikTok LIVE gifts and virtual coins monetization', 'Product showcase videos with direct purchase links'] },
          { title: 'Snapchat', bullets: ['AR Lens sponsorships and branded filters', 'Snapchat Spotlight creator fund rewards', 'Snap Ads with full-screen immersive experiences', 'Snapchat Discover publisher partnerships', 'Snapchat Public Profiles for business monetization', 'Snapchat Shopping with AR try-on features', 'Snapchat Games advertising integration', 'Snap Map location-based advertising'] },
          { title: 'LinkedIn', bullets: ['LinkedIn Premium subscriptions and newsletter monetization', 'LinkedIn Learning course creation and sales', 'B2B lead generation with high-value prospects', 'LinkedIn Events monetization and ticket sales', 'LinkedIn Live streaming with sponsor integration', 'LinkedIn Sales Navigator for enterprise clients', 'LinkedIn Creator Accelerator Program', 'LinkedIn Marketing Solutions for B2B growth'] },
          { title: 'Twitter (X)', bullets: ['Twitter Blue subscription revenue sharing', 'Twitter Spaces monetization with ticketed events', 'Twitter Creator Fund and Super Follows', 'Promoted Tweets and Twitter Ads campaigns', 'Twitter Shopping with product catalogs', 'Twitter API monetization for developers', 'Twitter Moments sponsorship opportunities', 'Twitter Live streaming with monetization features'] },
        ],
      },
      {
        heading: 'What You Get',
        intro: 'Everything you need for profitable social growth.',
        cols: 4,
        cards: [
          { title: 'Creative System', desc: 'Hooks, concepts and storyboards turned into platform-native variations each week.', icon: 'Video' },
          { title: 'Audience Playbooks', desc: 'Warm & cold audiences, look-alikes and exclusions with budget guardrails.', icon: 'Users' },
          { title: 'Measurement', desc: 'CAPI/Pixel, UTMs and channel dashboards with weekly learnings.', icon: 'BarChart3' },
          { title: 'Optimization', desc: 'Creative rotation, bidding and placement testing to hit CPA/KPI goals.', icon: 'TrendingUp' },
        ],
      },
      {
        heading: 'Digital Marketing',
        cols: 3,
        cards: [
          { title: 'Paid Social Campaigns', desc: 'Full-funnel paid campaigns across Meta, LinkedIn and TikTok.', icon: 'Megaphone', bullets: ['Creative testing framework.', 'Audience & look-alike targeting.', 'Event tracking and attribution.'] },
          { title: 'Community & Content', desc: 'Organic and paid content to engage audiences.', icon: 'Users', bullets: ['Short-form video and carousels.', 'UGC and influencer collabs.', 'Editorial calendars and scheduling.'] },
          { title: 'Analytics & Reporting', desc: 'Outcome-driven dashboards and insights.', icon: 'BarChart3', bullets: ['Channel-wise ROAS/CPA.', 'Creative performance tracking.', 'Clear next actions.'] },
        ],
      },
      {
        heading: 'Monetisation Solutions',
        cols: 2,
        cards: [
          { title: 'Affiliate & Partnerships', desc: 'Build revenue with affiliate programs and partner campaigns.', icon: 'Link2', bullets: ['Offer selection and tracking.', 'Creator/partner onboarding.', 'Payout and compliance.'] },
          { title: 'Lead Gen & Funnels', desc: 'High-converting landing pages and CRM automations.', icon: 'TrendingUp', bullets: ['Lead magnets and forms.', 'Email sequences & retargeting.', 'Optimized user journeys.'] },
        ],
      },
      {
        heading: 'Engagement & Strategy',
        cols: 2,
        cards: [
          { title: 'Audience Strategy', desc: 'Segmentation by interest, intent and lifecycle.', icon: 'Target', bullets: ['First-party data usage.', 'Behavior cohorts.', 'Predictive audiences.'] },
          { title: 'Brand Safety & Quality', desc: 'Protect brand integrity and budgets.', icon: 'Shield', bullets: ['Placement controls.', 'Invalid engagement monitoring.', 'Policy-compliant creatives.'] },
        ],
      },
      {
        heading: 'Creative Production',
        cols: 3,
        cards: [
          { title: 'Video & Reels', desc: 'High-impact short-form videos designed for thumb-stopping attention.', icon: 'Video', bullets: ['Hook-first scripts.', 'Motion graphics & captions.', 'Platform-native formats.'] },
          { title: 'Product Photography', desc: 'On-brand stills and carousel imagery that convert.', icon: 'Camera', bullets: ['Lighting & composition.', 'Lifestyle and studio sets.', 'Fast delivery workflows.'] },
          { title: 'Design Systems', desc: 'Reusable brand components for speed at scale.', icon: 'ImageIcon', bullets: ['Templates for posts/ads.', 'Variant generation at scale.', 'Brand consistency.'] },
        ],
      },
    ],
    cta: { title: 'Let’s Launch Your Best Social Yet', text: 'Get a channel-wise plan with creatives, targeting, budgets and KPI projections.' },
  },
  {
    slug: 'monetisation',
    name: 'Monetisation Solutions',
    icon: DollarSign,
    quotePath: '/monetisationquote',
    quoteLabel: 'Get Monetisation',
    tagline: 'Turn traffic into predictable revenue.',
    badge: 'Revenue Optimization',
    heroTitle: 'Monetisation Solutions',
    heroIntro: 'Turn traffic into predictable revenue.',
    intro: [
      'We design monetisation systems for apps and websites using ads, affiliates and subscriptions.',
      'Our focus is sustainable ARPU growth with excellent user experience.',
    ],
    blocks: [
      {
        heading: 'App, Web and Game Monetization',
        cols: 3,
        cards: [
          { title: 'App Monetization', desc: 'Increase ARPDAU with better placements, mediation and brand-safe demand.', icon: 'Rocket' },
          { title: 'Web Monetization', desc: 'Optimize layout, formats and partners to lift eCPM and revenue.', icon: 'TrendingUp' },
          { title: 'Game Monetization', desc: 'Balance ads and IAP for LTV growth across casual and mid-core.', icon: 'BarChart3' },
        ],
      },
      {
        heading: 'App Monetization',
        intro: 'Turn your mobile app into a revenue engine with smarter ad strategy, mediation and premium demand.',
        cols: 3,
        cards: [
          { title: 'Mediation & Waterfall', bullets: ['Set up AdMob, MAX, IronSource', 'Floor price testing by geo', 'Hybrid bidding + waterfall'] },
          { title: 'Ad Placements', bullets: ['Rewarded ads for key actions', 'Interstitial pacing controls', 'Native and banner balance'] },
          { title: 'Demand Partners', bullets: ['Direct deals and PMPs', 'Brand-safe SDK networks', 'Video + Playables mix'] },
          { title: 'Measurement', bullets: ['Revenue per user/segment', 'Consent + privacy compliance', 'Server-to-server postbacks'] },
          { title: 'LTV Optimization', bullets: ['Cohort analysis & pacing', 'A/B tests for formats', 'Churn-aware ad frequency'] },
          { title: 'Store Growth', bullets: ['ASA & UAC support', 'Creative testing for store', 'SKAN v4+ mapping'] },
        ],
      },
      {
        heading: 'Web Monetization',
        intro: 'Unlock new revenue with better layouts, header bidding and affiliate flows for your site.',
        cols: 3,
        cards: [
          { title: 'Header Bidding', bullets: ['Prebid set-up & analytics', 'Price floors by device/geo', 'Server-side bidding tests'] },
          { title: 'Ad Layouts', bullets: ['CLS-safe placements', 'Sticky units & adhesion', 'Video outstream opportunities'] },
          { title: 'Demand & PMP', bullets: ['SSP mix & direct deals', 'Contextual + semantic targeting', 'Brand safety + IVT control'] },
          { title: 'Affiliate & Commerce', bullets: ['Topical hubs & comparators', 'Link tracking and ROAS', 'Hybrid ad + affiliate model'] },
          { title: 'Performance', bullets: ['Core Web Vitals protection', 'Lazy loading & defer', 'CDN + image optimization'] },
          { title: 'Analytics', bullets: ['Revenue by page/template', 'RPM heatmaps', 'A/B testing toolkit'] },
        ],
      },
      {
        heading: 'Game Monetization',
        intro: 'Grow LTV with the right balance of ads and in-app purchases across genres.',
        cols: 3,
        cards: [
          { title: 'Ad Mix', bullets: ['Rewarded videos around high-value events', 'Playable + video for UA and monetization', 'Interstitial pacing without churn'] },
          { title: 'Economy & IAP', bullets: ['Bundles and limited-time offers', 'Price testing by cohort', 'Reward loops that retain'] },
          { title: 'A/B & LiveOps', bullets: ['Event-based promos', 'Remote config for tests', 'Weekly content cadence'] },
          { title: 'Mediation & SDKs', bullets: ['MAX/AdMob/ironSource setup', 'Network prioritization', 'Crash-safe updates'] },
          { title: 'Measurement', bullets: ['Revenue by cohort & geo', 'Ad-engagement vs churn', 'Consent + privacy compliance'] },
          { title: 'Brand Deals', bullets: ['In-game sponsorships', 'Playable brand integrations', 'Creator campaigns for launches'] },
        ],
      },
      {
        heading: 'Ad Stack & Demand',
        cols: 3,
        cards: [
          { title: 'Ad Mediation & Demand Aggregation', desc: 'Connect to multiple ad networks and maximize yield.', icon: 'Puzzle', bullets: ['Optimize fill rates, eCPMs and revenues.', 'Waterfall and in-app header bidding.'] },
          { title: 'Programmatic Ad Serving', desc: 'Deliver ads via RTB, PMPs and SSPs.', icon: 'Rocket', bullets: ['Banners, interstitial, native & rewarded.', 'Automated placements for better ROI.'] },
          { title: 'High-Impact Ad Formats', desc: 'Engaging formats that boost revenue.', icon: 'TrendingUp', bullets: ['Rewarded video for apps.', 'Interactive experiences.', 'High CPM formats.'] },
        ],
      },
      {
        heading: 'Optimization & Analytics',
        cols: 2,
        cards: [
          { title: 'Yield Optimization & Analytics', desc: 'Track and optimize performance in real time.', icon: 'BarChart3', bullets: ['ML floor pricing.', 'Demand prioritization.', 'Partner performance analysis.'] },
          { title: 'A/B Testing for Ad Strategy', desc: 'Controlled experiments for formats and pricing.', icon: 'FlaskConical', bullets: ['Discover highest-performing combinations.', 'Improve revenue and retention.'] },
        ],
      },
      {
        heading: 'Models & Strategy',
        cols: 2,
        cards: [
          { title: 'Affiliate & Subscription Models', desc: 'Diversify revenue for web and apps.', icon: 'Wallet', bullets: ['Affiliate links & partnerships.', 'Premium subscriptions.', 'Hybrid models.'] },
          { title: 'Monetisation Strategy Consulting', desc: 'Tailored consulting for publishers & advertisers.', icon: 'LineChart', bullets: ['Short- & long-term roadmap.', 'Dedicated expert advice.'] },
        ],
      },
    ],
    cta: { title: 'Build Your Monetization Plan', text: 'Get an App/Web/Game strategy with projected RPM, ARPDAU and LTV improvements.' },
  },
  {
    slug: 'digitalmarketing',
    name: 'Digital Marketing',
    icon: BarChart3,
    quotePath: '/quote',
    quoteLabel: 'Get Plan',
    tagline: 'Google Ads, App Installs, Lead Generation, Affiliate and E-commerce growth.',
    badge: 'Digital Marketing',
    heroTitle: 'Scale What Works',
    heroIntro: 'Google Ads, App Installs, Lead Gen, Affiliate and E-commerce — executed with measurement and speed.',
    intro: [
      'We design ROI-positive marketing programs across search and social with rigorous testing.',
      'From high-intent search to full-funnel e-commerce, our playbooks scale profitably.',
    ],
    blocks: [
      {
        heading: 'Google Ads',
        cols: 3,
        cards: [
          { title: 'Search & Performance Max', desc: 'Capture high-intent demand across keywords and inventory.', icon: 'Search', bullets: ['Granular SKAG/intent clusters', 'Ad rank and QS improvements', 'PMax with feed & creative'] },
          { title: 'Tracking & Bidding', desc: 'Measure correctly; bid for business goals.', icon: 'BarChart3', bullets: ['CAPI/GA4 + conversions', 'TROAS/TCPA frameworks', 'Attribution sanity checks'] },
          { title: 'Creatives & Extensions', desc: 'Compelling copy and assets that win auctions.', icon: 'Megaphone', bullets: ['Responsive search ads', 'Sitelinks/callouts/price', 'Ad customizers'] },
        ],
      },
      {
        heading: 'App Install Campaigns',
        cols: 3,
        cards: [
          { title: 'UAC & ASA', desc: 'Scale installs with downstream event optimization.', icon: 'Rocket', bullets: ['Event mapping for ROAS', 'Creative iteration weekly', 'Store listings A/B tests'] },
          { title: 'Measurement', desc: 'Privacy-safe installs and cohorts.', icon: 'Shield', bullets: ['SKAN v4+ schema', 'MMP integrations', 'Cohort LTV tracking'] },
          { title: 'Retention & Monetization', desc: 'Turn installs into revenue.', icon: 'Wallet', bullets: ['Onboarding funnels', 'Push/CRM playbooks', 'Ads/IAP mix guidance'] },
        ],
      },
      {
        heading: 'Lead Generation',
        cols: 3,
        cards: [
          { title: 'Funnels & Offers', desc: 'High-intent landers with clear value props.', icon: 'FileText', bullets: ['Form simplification', 'Trust & proof blocks', 'Speed & mobile first'] },
          { title: 'Audiences & Nurture', desc: 'Warm + cold mixes with automation.', icon: 'Users', bullets: ['Look-alikes & exclusions', 'Email/SMS sequences', 'CRM + webhook piping'] },
          { title: 'Compliance & QA', desc: 'Verified leads only.', icon: 'Shield', bullets: ['Validation & dedupe', 'Geo/time routing', 'Spam prevention'] },
        ],
      },
      {
        heading: 'Affiliate Marketing',
        cols: 3,
        cards: [
          { title: 'Program Setup', desc: 'Attract, approve and activate partners.', icon: 'Link2', bullets: ['Offer structure & payouts', 'Tracking links & pixels', 'Comms & enablement'] },
          { title: 'Recruit & Manage', desc: 'Grow top-performing partners.', icon: 'Megaphone', bullets: ['Creator/influencer sourcing', 'Promo calendars', 'Fraud & compliance rules'] },
          { title: 'Reporting', desc: 'Transparent performance.', icon: 'BarChart3', bullets: ['Partner leaderboards', 'SKU/offer ROAS', 'Weekly insights'] },
        ],
      },
      {
        heading: 'E-Commerce Growth',
        cols: 3,
        cards: [
          { title: 'Feed & Catalogs', desc: 'Perfect product data across channels.', icon: 'FileText', bullets: ['Titles/attributes optimization', 'Merchant Center hygiene', 'Back-in-stock flows'] },
          { title: 'Conversion & AOV', desc: 'Raise CR and order value.', icon: 'TrendingUp', bullets: ['Upsells/cross-sells', 'Reviews & UGC', 'Checkout speedups'] },
          { title: 'Retention', desc: 'Repeat revenue engine.', icon: 'Users', bullets: ['Email/SMS segmentation', 'Loyalty & subscriptions', 'Win-back automations'] },
        ],
      },
    ],
    cta: { title: 'Get Your Digital Marketing Plan', text: 'Channel mix, budgets and KPI projections for Google Ads, App, Lead Gen, Affiliate and E-commerce.' },
  },
]

// Home page service cards, exactly as the original Home lists them (six cards).
export const HOME_SERVICES = [
  { title: 'Search Arbitrage', icon: Search, description: 'Acquire undervalued clicks and route them to high-RPM demand for profit.', features: ['High-intent click acquisition', 'Premium demand partners', 'Compliance & scrub protection', 'Price-map routing'], link: '/service/search-arbitrage', image: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=640&h=400&fit=crop' },
  { title: 'Social Media Marketing', icon: Share2, description: 'Platform-native ads and content that entertain, educate and convert.', features: ['Facebook/Instagram ads', 'TikTok & Snapchat creatives', 'LinkedIn B2B lead gen', 'Influencer & UGC'], link: '/service/social-media-marketing', image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=640&h=400&fit=crop' },
  { title: 'Conversion Optimization', icon: Target, description: 'Data-driven CRO strategies that maximize your conversion rates', features: ['A/B Testing', 'UX Analysis', 'Funnel Optimization', 'Landing Pages'], link: '/service', image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=640&h=400&fit=crop' },
  { title: 'Monetisation Solutions', icon: DollarSign, description: 'Grow ARPU with ads, affiliates and subscriptions — without hurting UX.', features: ['Ad stack & mediation', 'Affiliate programs', 'Subscriptions & paywalls', 'Yield analytics'], link: '/service/monetisation', image: 'https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=640&h=400&fit=crop' },
  { title: 'Digital Marketing', icon: BarChart3, description: 'Full-funnel growth: Google Ads, App Installs, Lead Gen, Affiliate, E-commerce.', features: ['Google Ads/PMax', 'App Install campaigns', 'Lead gen funnels', 'Affiliate & E-com growth'], link: '/service/digitalmarketing', image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=640&h=400&fit=crop' },
  { title: 'Growth Marketing', icon: Rocket, description: 'End-to-end growth strategies that scale your business sustainably', features: ['Growth Hacking', 'Retention Strategies', 'Viral Marketing', 'Scaling Systems'], link: '/service', image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=640&h=400&fit=crop' },
]

// Services page cards (the original Services page lists its own descriptions, features and pricing text).
export const SERVICES_PAGE = [
  {
    title: 'Search Arbitrage',
    icon: Search,
    description: 'Profit-focused arbitrage strategies that buy traffic at scale and monetize through top-tier demand partners.',
    features: ['High-intent keyword acquisition', 'Auto-rotation of landers and funnels', 'Quality scoring, throttling and scrub protection', 'Real-time bid & budget automation', 'Supply–demand price mapping', 'LTV-driven optimizations'],
    price: 'Custom rev-share / fixed + performance',
    link: '/service/search-arbitrage',
  },
  {
    title: 'Social Media Marketing',
    icon: Share2,
    description: 'Engaging social campaigns that build communities and drive sales',
    features: ['Paid Social Campaigns', 'Content Creation & Strategy', 'Community Management', 'Influencer Partnerships', 'Social Commerce', 'Analytics & Reporting'],
    price: 'Starting from $3,000/month',
    link: '/service/social-media-marketing',
  },
  {
    title: 'Conversion Optimization',
    icon: Target,
    description: 'Data-driven CRO strategies that maximize your conversion rates',
    features: ['A/B Testing & Experiments', 'UX Analysis & Optimization', 'Landing Page Optimization', 'Funnel Analysis', 'User Behavior Tracking', 'ROI Improvement'],
    price: 'Starting from $2,000/month',
    link: null,
  },
  {
    title: 'Revenue Monetization',
    icon: DollarSign,
    description: 'Strategic monetization solutions to maximize your revenue streams',
    features: ['Affiliate Program Management', 'Ad Revenue Optimization', 'Subscription Model Setup', 'E-commerce Optimization', 'Revenue Analytics', 'Monetization Strategy'],
    price: 'Starting from $2,500/month',
    link: '/service/monetisation',
  },
  {
    title: 'Analytics & Tracking',
    icon: BarChart3,
    description: 'Comprehensive analytics setup for data-driven decision making',
    features: ['GA4 Implementation & Setup', 'Custom Tracking & Events', 'Reporting Dashboards', 'ROI Analysis & Attribution', 'Data Visualization', 'Performance Monitoring'],
    price: 'Starting from $1,500/month',
    link: '/service/digitalmarketing',
  },
  {
    title: 'Growth Marketing',
    icon: Rocket,
    description: 'End-to-end growth strategies that scale your business sustainably',
    features: ['Growth Hacking Strategies', 'Retention & Loyalty Programs', 'Viral Marketing Campaigns', 'Scaling Systems', 'Market Expansion', 'Performance Optimization'],
    price: 'Starting from $4,000/month',
    link: null,
  },
]

export const HOME_STATS = [
  { number: '5x', label: 'Avg. ROAS on Paid' },
  { number: '+210%', label: 'Organic Traffic YoY' },
  { number: '+32%', label: 'CVR Uplift from CRO' },
  { number: '24/7', label: 'Monitoring & Support' },
]

export const TRUST = [
  { icon: Shield, label: 'GDPR Compliant' },
  { icon: Award, label: 'Certified Experts' },
  { icon: Clock, label: '24/7 Support' },
]

export const WHY_HOME = [
  { icon: Award, title: 'Expert Team', desc: 'Our certified digital marketing experts bring years of experience and proven strategies to every project, ensuring maximum ROI.' },
  { icon: Clock, title: 'Fast Results', desc: 'We understand the importance of speed in digital marketing. Our optimized processes deliver measurable results within 30 days.' },
  { icon: MessageCircle, title: '24/7 Support', desc: 'Our dedicated support team is always available to help you optimize campaigns, troubleshoot issues, and maximize performance.' },
]

export const PROCESS_HOME = [
  { n: '01', title: 'Audit & Analysis', desc: 'Comprehensive analysis of your current digital presence, competitors, and growth opportunities.' },
  { n: '02', title: 'Strategy Development', desc: 'Custom growth strategy tailored to your business goals, target audience, and market position.' },
  { n: '03', title: 'Implementation', desc: 'Rapid deployment of campaigns across all channels with continuous optimization and testing.' },
  { n: '04', title: 'Scale & Optimize', desc: 'Continuous monitoring, optimization, and scaling to maximize ROI and sustainable growth.' },
]

export const PROCESS_SERVICES = [
  { n: '01', title: 'Audit & Analysis', desc: 'Comprehensive analysis of your current digital presence and growth opportunities' },
  { n: '02', title: 'Strategy Development', desc: 'Custom growth strategy tailored to your business goals and target audience' },
  { n: '03', title: 'Implementation', desc: 'Rapid deployment of campaigns across all channels with continuous optimization' },
  { n: '04', title: 'Testing & Optimization', desc: 'A/B testing and data-driven optimization to maximize performance' },
  { n: '05', title: 'Scale & Growth', desc: 'Scaling successful campaigns and expanding to new growth channels' },
  { n: '06', title: 'Monitor & Report', desc: 'Continuous monitoring, reporting, and strategic adjustments for sustained growth' },
]

export const REVENUE_ENGINE = [
  { icon: Target, title: 'Paid Media', desc: 'ROAS-driven campaigns on Google, Meta and LinkedIn with continuous creative testing.', image: 'https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=320&h=200&fit=crop' },
  { icon: Search, title: 'SEO Growth', desc: 'Technical fixes, topical maps and content velocity to capture high-intent demand.', image: 'https://images.unsplash.com/photo-1543286386-2e659306cd6c?w=320&h=200&fit=crop' },
  { icon: FlaskConical, title: 'CRO & Experimentation', desc: 'A/B tests, funnel analysis and UX improvements for higher conversion rates.', image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=320&h=200&fit=crop' },
  { icon: DollarSign, title: 'Affiliate Monetisation', desc: 'Partner sourcing, payout optimization and tracking to add incremental revenue.', image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?w=320&h=200&fit=crop' },
]

export const HOME_TESTIMONIALS = [
  { name: 'Sarah Johnson', company: 'TechStart Inc.', role: 'CEO', content: 'Adarbiq transformed our digital presence. Their team delivered an exceptional web application that exceeded our expectations.', rating: 5 },
  { name: 'Michael Chen', company: 'E-commerce Solutions', role: 'CTO', content: "Outstanding mobile app development. The team's expertise and attention to detail made all the difference.", rating: 5 },
  { name: 'Emily Rodriguez', company: 'Creative Agency', role: 'Creative Director', content: 'Professional, reliable, and innovative. Adarbiq helped us achieve our digital transformation goals.', rating: 5 },
]

export const ABOUT_TESTIMONIALS = [
  { name: 'Alex Morgan', company: 'FinTech Co.', role: 'Founder', content: 'Adarbiq accelerated our launch and improved conversions by 35%. Their data-driven approach transformed our marketing ROI.', rating: 5 },
  { name: 'Sarah Williams', company: 'E-commerce Solutions', role: 'CMO', content: 'The team delivered exceptional results across all channels. Our revenue increased by 300% within the first year.', rating: 5 },
  { name: 'David Chen', company: 'SaaS Startup', role: 'CEO', content: 'Outstanding expertise in digital marketing. They built a scalable growth system that continues to drive results.', rating: 5 },
]

export const JOBS = [
  {
    title: 'Performance Marketing Manager (Paid Media)',
    department: 'Growth Marketing',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '4-6 years',
    summary: 'Own ROAS-driven campaigns across Google, Meta, and LinkedIn. You will manage budgets, build experiments, and scale winners to hit CAC/LTV targets.',
    requirements: ['Hands-on with Google Ads, Facebook Ads, and LinkedIn Ads', 'Deep understanding of attribution and pixel/server-side tracking', 'Strong command of A/B testing and creative iteration', 'Proven track record managing 6–7 figure monthly budgets'],
  },
  {
    title: 'SEO & Content Lead',
    department: 'Organic Growth',
    location: 'Remote',
    type: 'Full-time',
    experience: '4+ years',
    summary: 'Lead our SEO strategy: technical audits, topical maps, briefs, and content velocity to capture high-intent traffic and monetize via funnels.',
    requirements: ['Technical SEO (Core Web Vitals, schema, internal linking)', 'Editorial strategy and content operations', 'Experience with Ahrefs/Semrush/Search Console', 'Results improving rankings and organic conversions'],
  },
  {
    title: 'CRO/Analytics Specialist',
    department: 'Conversion & Monetisation',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    summary: 'Increase revenue per visitor using experimentation. You will design hypotheses, implement tests, and quantify uplift end-to-end.',
    requirements: ['GA4, GTM, Looker/Data Studio proficiency', 'Experiment design with Optimizely/VWO/Google Optimize alternatives', 'SQL or spreadsheet modeling skills', 'Comfort collaborating with design and engineering'],
  },
  {
    title: 'Affiliate Partnerships Manager',
    department: 'Monetisation',
    location: 'Remote',
    type: 'Full-time',
    experience: '3+ years',
    summary: 'Build and manage affiliate programs. Source partners, negotiate terms, and optimize EPC/CR with creative and landing page improvements.',
    requirements: ['Experience with affiliate networks and tracking platforms', 'Strong partner management and negotiation skills', 'Understanding of funnels and payout structures', 'Copy/creative feedback for higher CTR/CVR'],
  },
  {
    title: 'MarTech Engineer (Tracking/Automation)',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '3-5 years',
    summary: 'Own analytics and automation: server-side tagging, ETL to warehouse, and marketing data pipelines to enable precise attribution.',
    requirements: ['GTM server-side/Segment/RudderStack experience', 'Event schemas and data modelling', 'APIs, webhooks, and automation tools (Zapier/Make)', 'Privacy compliance and data governance awareness'],
  },
]

export const NAV = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
]

export const FOOTER_SERVICES = [
  { name: 'Digital Marketing Strategy', href: '/service/digitalmarketing' },
  { name: 'SEO & Content Marketing', href: '/service' },
  { name: 'Paid Ads (Google/Facebook)', href: '/service/digitalmarketing' },
  { name: 'Conversion Rate Optimization', href: '/service' },
  { name: 'Affiliate Monetisation', href: '/service/monetisation' },
  { name: 'Analytics & Tracking', href: '/service' },
]

export const FOOTER_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/service' },
  { name: 'Career', href: '/career/career-openings' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
]
