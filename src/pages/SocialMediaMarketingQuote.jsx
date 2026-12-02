import { Award, BarChart3, Camera, Clock, Facebook, Globe, Linkedin, Shield, Target, TrendingUp, Twitter, Users, Zap } from 'lucide-react'
import ServiceQuotePage from '../components/ServiceQuotePage'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name', autoComplete: 'name', span: 1 },
  { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email', autoComplete: 'email', span: 1 },
  { name: 'company', label: 'Company Name', placeholder: 'Enter your company name', autoComplete: 'organization', span: 1 },
  { name: 'website', label: 'Website URL', type: 'url', placeholder: 'https://yourwebsite.com', span: 1 },
  { name: 'industry', label: 'Industry', type: 'select', required: true, placeholder: 'Select your industry', options: ['E-commerce & Retail', 'SaaS & Technology', 'Healthcare & Wellness', 'Finance & Fintech', 'Education & Training', 'Entertainment & Media', 'Real Estate', 'Food & Beverage', 'Fashion & Beauty', 'Other'], span: 1 },
  { name: 'monthlyBudget', label: 'Monthly Marketing Budget', type: 'select', placeholder: 'Select budget range', options: ['Under $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000 - $100,000', 'Over $100,000'], span: 1 },
  { name: 'currentChannels', label: 'Current Social Media Channels', type: 'checkboxes', options: ['Facebook', 'Instagram', 'TikTok', 'Snapchat', 'LinkedIn', 'Twitter'] },
  { name: 'goals', label: 'What are your main monetization goals?', type: 'textarea', required: true, rows: 4, placeholder: 'Tell us about your revenue goals, target audience, and any specific monetization objectives...' },
  { name: 'timeline', label: 'Timeline for Implementation', type: 'select', placeholder: 'Select timeline', options: ['ASAP (Within 1 week)', 'Within 1 month', '2-3 months', '3-6 months', 'Flexible timeline'], span: 2 },
]

const PLATFORMS = [
  {
    name: 'Facebook & Instagram',
    icon: Facebook,
    description: "Meta's powerhouse platforms for maximum reach and engagement",
    features: ['Meta Advantage+ campaigns with AI optimization', 'Facebook Shops + Instagram Checkout integration', 'Creator monetization through Reels Play bonus', 'Live shopping events with instant checkout', 'Branded content partnerships and sponsored posts', 'Advanced audience targeting with custom audiences', 'CAPI integration for enhanced conversion tracking', 'Facebook Gaming monetization for creators'],
    benefits: ['2.9B+ monthly active users', 'Advanced AI targeting', 'Integrated shopping features'],
    chip: 'Up to $50K/month potential',
  },
  {
    name: 'TikTok',
    icon: Zap,
    description: 'The viral video platform driving explosive growth',
    features: ['TikTok Shop integration with live commerce', 'Creator Fund and TikTok Creator Rewards', 'Branded hashtag challenges with viral potential', 'Spark Ads on trending UGC content', 'TikTok for Business advertising suite', 'Influencer partnerships and collaborations', 'TikTok LIVE gifts and virtual coins', 'Product showcase videos with direct purchase'],
    benefits: ['1B+ monthly active users', 'Highest engagement rates', 'Gen Z & Millennial focus'],
    chip: 'Up to $30K/month potential',
  },
  {
    name: 'Snapchat',
    icon: Camera,
    description: 'AR-first platform for immersive brand experiences',
    features: ['AR Lens sponsorships and branded filters', 'Snapchat Spotlight creator fund rewards', 'Snap Ads with full-screen experiences', 'Snapchat Discover publisher partnerships', 'Snapchat Public Profiles for business', 'Snapchat Shopping with AR try-on', 'Snapchat Games advertising integration', 'Snap Map location-based advertising'],
    benefits: ['363M+ daily active users', 'AR innovation leader', 'Gen Z dominant audience'],
    chip: 'Up to $25K/month potential',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    description: 'Professional network for B2B monetization',
    features: ['LinkedIn Premium subscriptions and newsletters', 'LinkedIn Learning course creation and sales', 'B2B lead generation with high-value prospects', 'LinkedIn Events monetization and ticket sales', 'LinkedIn Live streaming with sponsors', 'LinkedIn Sales Navigator for enterprise', 'LinkedIn Creator Accelerator Program', 'LinkedIn Marketing Solutions for B2B growth'],
    benefits: ['900M+ members', 'Highest B2B conversion rates', 'Premium audience'],
    chip: 'Up to $75K/month potential',
  },
  {
    name: 'Twitter (X)',
    icon: Twitter,
    description: 'Real-time conversations and trend monetization',
    features: ['Twitter Blue subscription revenue sharing', 'Twitter Spaces monetization with ticketed events', 'Twitter Creator Fund and Super Follows', 'Promoted Tweets and Twitter Ads campaigns', 'Twitter Shopping with product catalogs', 'Twitter API monetization for developers', 'Twitter Moments sponsorship opportunities', 'Twitter Live streaming with monetization'],
    benefits: ['450M+ monthly active users', 'Real-time engagement', 'News and trend focus'],
    chip: 'Up to $20K/month potential',
  },
].map((p) => ({ ...p, featuresLabel: 'Monetization Features:', benefitsLabel: 'Key Benefits:' }))

export default function SocialMediaMarketingQuote() {
  return (
    <ServiceQuotePage
      hero={{
        badge: 'Social Media Monetization',
        title: (
          <>
            Transform Your Social Presence Into <span className="hl">Revenue</span>
          </>
        ),
        intro: 'Unlock the full monetization potential of Facebook, TikTok, Snapchat, LinkedIn, and Twitter. Turn your social media presence into a profitable business with our proven strategies.',
        crumbs: [{ label: 'Services', to: '/service' }, { label: 'Social Media Marketing', to: '/service/social-media-marketing' }, { label: 'Quote' }],
        stats: [
          { icon: TrendingUp, value: '400%', label: 'Average Revenue Increase' },
          { icon: Users, value: '1000+', label: 'Successful Campaigns' },
          { icon: Globe, value: '50+', label: 'Countries Served' },
          { icon: Award, value: '98%', label: 'Client Satisfaction' },
        ],
      }}
      showcase={{
        title: 'Platform Monetization Strategies',
        intro: 'Each platform offers unique monetization opportunities. We help you maximize revenue across all channels.',
        items: PLATFORMS,
      }}
      framework={{
        title: 'Our Monetization Framework',
        intro: 'We use proven strategies to help you generate revenue from your social media presence',
        items: [
          { title: 'Creator Monetization', description: 'Turn your content into revenue streams', features: ['Creator funds and bonus programs', 'Brand partnerships and sponsorships', 'Subscription and premium content', 'Live streaming monetization'] },
          { title: 'E-commerce Integration', description: 'Drive sales directly from social platforms', features: ['Social commerce and shopping features', 'Live shopping events', 'Product catalogs and showcases', 'AR try-on experiences'] },
          { title: 'Advertising Revenue', description: 'Maximize ad performance and ROI', features: ['AI-powered campaign optimization', 'Advanced audience targeting', 'Cross-platform ad management', 'Performance analytics and insights'] },
          { title: 'Lead Generation', description: 'Convert followers into customers', features: ['B2B lead generation campaigns', 'Lead magnets and gated content', 'Email list building', 'CRM integration and automation'] },
        ],
      }}
      form={{
        title: 'Get Your Social Monetization Plan',
        intro: "Tell us about your social media presence and goals, and we'll create a personalized monetization strategy",
        fields: FIELDS,
        submitLabel: 'Get My Monetization Plan',
        note: "We'll respond within 24 hours with your personalized social media monetization strategy",
        eventName: 'social_quote_submit',
        mailSubject: 'Social media monetization plan request',
      }}
      why={{
        title: 'Why Choose Adarbiq for Social Media?',
        intro: "We're not just another social media agency. We're your strategic partner in maximizing social revenue.",
        items: [
          { icon: Target, title: 'Revenue-Focused', description: 'Every strategy is designed to generate measurable revenue and ROI' },
          { icon: Shield, title: 'Platform Expertise', description: "Deep knowledge of each platform's monetization features and best practices" },
          { icon: BarChart3, title: 'Data-Driven', description: 'Advanced analytics and optimization based on real performance data' },
          { icon: Clock, title: '24/7 Support', description: 'Round-the-clock support and account management for your success' },
        ],
      }}
      cta={{
        title: 'Ready to Monetize Your Social Media?',
        text: "Join hundreds of creators and businesses who've increased their social media revenue by 400%+ with our proven strategies.",
        primaryLabel: 'Get Started Now',
        secondaryLabel: 'Schedule a Call',
      }}
    />
  )
}
