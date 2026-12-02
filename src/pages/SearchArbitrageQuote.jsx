import { Award, BarChart3, Clock, FileText, Globe, Mail, Megaphone, Search, Shield, Target, TrendingUp, Users } from 'lucide-react'
import ServiceQuotePage from '../components/ServiceQuotePage'

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true, placeholder: 'Enter your full name', autoComplete: 'name', span: 1 },
  { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'Enter your email', autoComplete: 'email', span: 1 },
  { name: 'company', label: 'Company Name', placeholder: 'Enter your company name', autoComplete: 'organization', span: 1 },
  { name: 'website', label: 'Website URL', type: 'url', placeholder: 'https://yourwebsite.com', span: 1 },
  { name: 'monthlyTraffic', label: 'Monthly Traffic Volume', type: 'select', required: true, placeholder: 'Select traffic volume', options: ['Under 10,000 visitors', '10,000 - 50,000 visitors', '50,000 - 100,000 visitors', '100,000 - 500,000 visitors', '500,000 - 1M visitors', 'Over 1M visitors'], span: 1 },
  { name: 'currentRevenue', label: 'Current Monthly Revenue', type: 'select', placeholder: 'Select revenue range', options: ['Under $1,000', '$1,000 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000 - $50,000', 'Over $50,000'], span: 1 },
  { name: 'goals', label: 'What are your main goals?', type: 'textarea', required: true, rows: 4, placeholder: 'Tell us about your revenue goals, target markets, and any specific requirements...' },
  { name: 'timeline', label: 'Timeline for Implementation', type: 'select', placeholder: 'Select timeline', options: ['ASAP (Within 1 week)', 'Within 1 month', '2-3 months', '3-6 months', 'Flexible timeline'], span: 2 },
]

const SHOWCASE = [
  {
    name: 'Afd (Google AdSense for Domains)',
    icon: Search,
    description: 'Transform parked domains into high-converting revenue streams',
    features: ['AI-driven feed integration with real-time quality scoring', 'Advanced page-level A/B testing for maximum revenue', 'Enterprise-grade throttling and fraud protection', 'Machine learning algorithms for predictive optimization', 'Global scale with localized ad experiences'],
    benefits: ['Up to 300% RPM increase', '99.9% uptime guarantee', 'Real-time analytics'],
  },
  {
    name: 'Rsoc',
    icon: Megaphone,
    description: 'Revolutionary search arbitrage platform for premium publishers',
    features: ['Next-gen multi-feed demand orchestration', 'AI-powered compliance filtering and brand safety', 'Dynamic bid shading and floor optimization', 'Predictive analytics for traffic quality scoring', 'Seamless API connectivity and custom reporting'],
    benefits: ['40% higher conversion rates', 'Advanced fraud protection', 'Custom integrations'],
  },
  {
    name: 'Afs (AdSense for Search)',
    icon: FileText,
    description: "Monetize internal search with Google's cutting-edge technology",
    features: ['Advanced custom search UX with personalized placements', 'AI-driven query-level blocking and brand safety', 'Server-side metrics and comprehensive analytics', 'Privacy-compliant tracking and cookieless attribution', 'Multi-language support with localized experiences'],
    benefits: ['Privacy-first approach', 'Real-time content analysis', 'Global reach'],
  },
  {
    name: 'Yahoo Search Partners',
    icon: Mail,
    description: "Leverage Yahoo's premium search ecosystem",
    features: ['Direct Yahoo feed integration with real-time optimization', 'Advanced marketplace routing with intelligent distribution', 'Enterprise-grade fallback rules and sub-100ms latency', 'Privacy-focused advertising platform', 'Multi-region support with localized experiences'],
    benefits: ['Sub-100ms latency', 'Privacy-focused platform', 'Global monetization'],
  },
  {
    name: 'Microsoft Bing Ads',
    icon: Mail,
    description: "Maximize revenue through Microsoft's sophisticated platform",
    features: ['Direct Microsoft feed integration with advanced bid management', 'AI-driven marketplace performance routing', 'Enterprise fallback rules with intelligent allocation', 'Privacy-first advertising solutions', 'Worldwide reach with localized targeting'],
    benefits: ['AI-powered optimization', 'Enterprise-grade solutions', 'Global scale'],
  },
].map((p) => ({ ...p, featuresLabel: 'Key Features:', benefitsLabel: 'Benefits:' }))

export default function SearchArbitrageQuote() {
  return (
    <ServiceQuotePage
      hero={{
        badge: 'Search Arbitrage Quote',
        title: (
          <>
            Get Your Custom <span className="hl">Search Arbitrage</span> Plan
          </>
        ),
        intro: 'Unlock the full potential of your traffic with our premium partner network. Get a tailored strategy for Afd, Rsoc, Afs, Yahoo, and Bing integration.',
        crumbs: [{ label: 'Services', to: '/service' }, { label: 'Search Arbitrage', to: '/service/search-arbitrage' }, { label: 'Quote' }],
        stats: [
          { icon: TrendingUp, value: '300%', label: 'Average RPM Increase' },
          { icon: Users, value: '500+', label: 'Active Publishers' },
          { icon: Globe, value: '50+', label: 'Countries Served' },
          { icon: Award, value: '99.9%', label: 'Uptime Guarantee' },
        ],
      }}
      showcase={{
        title: 'Our Premium Partner Network',
        intro: "We work with the industry's leading search arbitrage partners to maximize your revenue potential",
        items: SHOWCASE,
      }}
      form={{
        title: 'Get Your Custom Quote',
        intro: "Tell us about your traffic and goals, and we'll create a personalized arbitrage strategy",
        fields: FIELDS,
        submitLabel: 'Get My Custom Quote',
        note: "We'll respond within 24 hours with your personalized arbitrage strategy",
        eventName: 'arbitrage_quote_submit',
        mailSubject: 'Search arbitrage quote request',
      }}
      why={{
        title: 'Why Choose Adarbiq?',
        intro: "We're not just another arbitrage company. We're your strategic partner in maximizing search revenue.",
        items: [
          { icon: Target, title: 'Precision Targeting', description: 'AI-powered traffic routing to maximize yield across all partners' },
          { icon: Shield, title: 'Enterprise Security', description: 'Bank-level security and compliance with all major platforms' },
          { icon: BarChart3, title: 'Real-time Analytics', description: 'Comprehensive dashboards with actionable insights and optimization recommendations' },
          { icon: Clock, title: '24/7 Support', description: 'Round-the-clock technical support and account management' },
        ],
      }}
      cta={{
        title: 'Ready to Maximize Your Search Revenue?',
        text: "Join hundreds of publishers who've increased their revenue by 300%+ with our premium arbitrage network.",
        primaryLabel: 'Get Started Now',
        secondaryLabel: 'Schedule a Call',
      }}
    />
  )
}
