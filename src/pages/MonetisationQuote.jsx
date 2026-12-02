import { Award, BarChart3, Clock, Gamepad2, Globe, Shield, Smartphone, Target, TrendingUp, Users } from 'lucide-react'
import ServiceQuotePage from '../components/ServiceQuotePage'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name', autoComplete: 'name', span: 1 },
  { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email', autoComplete: 'email', span: 1 },
  { name: 'company', label: 'Company Name', placeholder: 'Enter your company name', autoComplete: 'organization', span: 1 },
  { name: 'website', label: 'Website/App URL', type: 'url', placeholder: 'https://yourwebsite.com or App Store link', span: 1 },
  { name: 'platform', label: 'Platform Type', type: 'select', required: true, placeholder: 'Select platform', options: ['Mobile App (iOS/Android)', 'Web Application', 'Game (Mobile/Web/Console)', 'Multi-Platform', 'Other'], span: 1 },
  { name: 'monthlyUsers', label: 'Monthly Active Users', type: 'select', placeholder: 'Select user count', options: ['Under 1,000', '1,000 - 10,000', '10,000 - 100,000', '100,000 - 1M', '1M - 10M', 'Over 10M'], span: 1 },
  { name: 'currentRevenue', label: 'Current Monthly Revenue', type: 'select', placeholder: 'Select revenue range', options: ['Under $1,000', '$1,000 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000 - $100,000', 'Over $100,000'], span: 1 },
  { name: 'timeline', label: 'Timeline for Implementation', type: 'select', placeholder: 'Select timeline', options: ['ASAP (Within 1 week)', 'Within 1 month', '2-3 months', '3-6 months', 'Flexible timeline'], span: 1 },
  { name: 'goals', label: 'What are your main monetization goals?', type: 'textarea', required: true, rows: 4, placeholder: 'Tell us about your revenue goals, target metrics (ARPDAU, RPM, LTV), and any specific monetization challenges...' },
]

const PLATFORMS = [
  {
    name: 'App Monetization',
    icon: Smartphone,
    description: 'Transform your mobile app into a revenue powerhouse',
    features: ['AdMob, MAX, IronSource mediation setup and optimization', 'Rewarded video ads for key user actions and engagement', 'In-app purchase (IAP) strategy and pricing optimization', 'Subscription models with retention-focused onboarding', 'Hybrid monetization combining ads and premium features', 'Advanced analytics and cohort analysis for LTV optimization', 'A/B testing for ad placements and frequency capping', 'Fraud protection and brand safety implementation'],
    benefits: ['Up to 500% ARPDAU increase', 'Advanced mediation', 'Real-time optimization'],
    chip: 'Up to $100K/month potential',
    record: { label: 'Our Track Record:', items: ['2.8M+ apps monetized', 'Average 300% revenue increase', '99.9% uptime guarantee'] },
  },
  {
    name: 'Web Monetization',
    icon: Globe,
    description: 'Maximize website revenue with advanced ad technology',
    features: ['Header bidding setup with Prebid.js and Google Ad Manager', 'Programmatic advertising with multiple SSPs and DSPs', 'Native advertising integration and sponsored content', 'Video advertising with outstream and instream formats', 'Affiliate marketing integration and revenue sharing', 'Subscription paywalls and premium content monetization', 'Email monetization and newsletter advertising', 'Performance optimization and Core Web Vitals protection'],
    benefits: ['Up to 400% RPM increase', 'Header bidding', 'Multi-format ads'],
    chip: 'Up to $200K/month potential',
    record: { label: 'Our Track Record:', items: ['50M+ page views optimized', 'Average 250% RPM increase', 'Sub-100ms load times'] },
  },
  {
    name: 'Game Monetization',
    icon: Gamepad2,
    description: 'Optimize game revenue across casual and hardcore genres',
    features: ['Balanced ad and IAP monetization strategy', 'Rewarded video ads for lives, coins, and power-ups', 'Playable ads and interactive advertising formats', 'LiveOps events and limited-time offers optimization', 'Player progression and retention-focused monetization', 'Cross-platform monetization (mobile, web, console)', 'Esports and tournament monetization strategies', 'Creator economy and user-generated content monetization'],
    benefits: ['Up to 600% LTV increase', 'LiveOps expertise', 'Cross-platform'],
    chip: 'Up to $500K/month potential',
    record: { label: 'Our Track Record:', items: ['100M+ players monetized', 'Average 400% LTV increase', '24/7 live operations'] },
  },
].map((p) => ({ ...p, featuresLabel: 'Key Features:', benefitsLabel: 'Key Benefits:' }))

export default function MonetisationQuote() {
  return (
    <ServiceQuotePage
      hero={{
        badge: 'Monetization Solutions',
        title: (
          <>
            Maximize <span className="hl">Revenue</span> Across All Platforms
          </>
        ),
        intro: 'Transform your App, Web, and Game properties into revenue-generating machines. Our proven strategies deliver measurable results across all monetization channels.',
        crumbs: [{ label: 'Services', to: '/service' }, { label: 'Monetisation Solutions', to: '/service/monetisation' }, { label: 'Quote' }],
        stats: [
          { icon: TrendingUp, value: '500%', label: 'Average Revenue Increase' },
          { icon: Users, value: '1000+', label: 'Apps & Websites Optimized' },
          { icon: Globe, value: '50+', label: 'Countries Served' },
          { icon: Award, value: '99.9%', label: 'Uptime Guarantee' },
        ],
      }}
      showcase={{
        title: 'Platform-Specific Monetization',
        intro: 'Each platform requires unique monetization strategies. We specialize in maximizing revenue across Apps, Web, and Games.',
        items: PLATFORMS,
      }}
      framework={{
        title: 'Our Monetization Framework',
        intro: 'We use proven strategies to maximize revenue across all monetization channels',
        items: [
          { title: 'Ad Revenue Optimization', description: 'Maximize ad revenue across all platforms', features: ['Advanced mediation and waterfall optimization', 'Real-time bidding and floor price management', 'Brand safety and fraud protection', 'Cross-platform ad serving'] },
          { title: 'Subscription Models', description: 'Build recurring revenue streams', features: ['Freemium to premium conversion strategies', 'Retention-focused onboarding flows', 'Pricing optimization and A/B testing', 'Churn prediction and win-back campaigns'] },
          { title: 'In-App Purchases', description: 'Optimize IAP revenue and user experience', features: ['Strategic placement and timing optimization', 'Bundle creation and limited-time offers', 'Price elasticity testing and optimization', 'Purchase flow simplification'] },
          { title: 'Affiliate & Partnerships', description: 'Diversify revenue through partnerships', features: ['Affiliate program setup and management', 'Influencer and creator partnerships', 'Brand collaboration and sponsorship deals', 'Revenue sharing and commission optimization'] },
        ],
      }}
      form={{
        title: 'Get Your Monetization Strategy',
        intro: "Tell us about your platform and goals, and we'll create a personalized monetization plan",
        fields: FIELDS,
        submitLabel: 'Get My Monetization Strategy',
        note: "We'll respond within 24 hours with your personalized monetization plan",
        eventName: 'monetisation_quote_submit',
        mailSubject: 'Monetization strategy request',
      }}
      why={{
        title: 'Why Choose Adarbiq?',
        intro: "We're not just another monetization company. We're your strategic partner in maximizing revenue across all platforms.",
        items: [
          { icon: Target, title: 'Platform Expertise', description: 'Deep knowledge of App, Web, and Game monetization best practices' },
          { icon: Shield, title: 'Revenue Protection', description: 'Advanced fraud protection and brand safety across all platforms' },
          { icon: BarChart3, title: 'Data-Driven Optimization', description: 'Real-time analytics and AI-powered optimization for maximum revenue' },
          { icon: Clock, title: '24/7 Support', description: 'Round-the-clock monitoring and optimization for your success' },
        ],
      }}
      cta={{
        title: 'Ready to Maximize Your Revenue?',
        text: "Join hundreds of developers and publishers who've increased their revenue by 500%+ with our proven monetization strategies.",
        primaryLabel: 'Get Started Now',
        secondaryLabel: 'Schedule a Call',
      }}
    />
  )
}
