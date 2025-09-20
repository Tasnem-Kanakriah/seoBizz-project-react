import './App.css'
import CaseStudySection from './components/CaseStudySection/CaseStudySection'
import ContactUsSection from './components/ContactUsSection/ContactUsSection'
import FooterSection from './components/FooterSection/FooterSection'
import GetAQuoteSection from './components/GetAQuoteSection/GetAQuoteSection'
import HeroSection from './components/HeroSection/HeroSection'
import Navbar from './components/Navbar/Navbar'
import PricingPlansSection from './components/PricingPlansSection/PricingPlansSection'
import SearchSection from './components/SearchSection/SearchSection'
import ServicesSection from './components/ServicesSection/ServicesSection'
import SliderSection from './components/SliderSection/SliderSection'
import Teamwork from './components/TeamWork/Teamwork'
import TestimonialSection from './components/TestimonialSection/TestimonialSection'

function App() {

  return (
    <>
      <Navbar />

      <HeroSection />

      <ServicesSection />

      <SearchSection />

      <CaseStudySection />

      <PricingPlansSection />

      <Teamwork />

      <SliderSection />

      <TestimonialSection />

      <GetAQuoteSection />

      <ContactUsSection />

      <FooterSection />

      <div className="back_to_top">
        <a href="#home"><i className="fa-solid fa-arrow-up"></i></a>
      </div>
    </>
  )
}

export default App
