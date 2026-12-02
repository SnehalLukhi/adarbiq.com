import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import ScrollManager from './components/ScrollManager'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import Career from './pages/Career'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Offer from './pages/Offer'
import Quote from './pages/Quote'
import ServiceDetail from './pages/ServiceDetail'
import CareerApply from './pages/CareerApply'
import SearchArbitrageQuote from './pages/SearchArbitrageQuote'
import SocialMediaMarketingQuote from './pages/SocialMediaMarketingQuote'
import MonetisationQuote from './pages/MonetisationQuote'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Router>
      <ScrollManager />
      <div className="min-h-screen bg-white text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-royal focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Services />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/career/career-openings" element={<Career />} />
            <Route path="/career/apply" element={<CareerApply />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/searcharbitragesquote" element={<SearchArbitrageQuote />} />
            <Route path="/socialmediamarketingquote" element={<SocialMediaMarketingQuote />} />
            <Route path="/monetisationquote" element={<MonetisationQuote />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
