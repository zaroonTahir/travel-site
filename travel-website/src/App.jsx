import Hero from './components/Hero';
import TopDestinations from './components/TopDestinations';
import WhyTravel from './components/WhyTravel';
import AboutUs from './components/AboutUs';
import Partners from './components/Partners';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full">
      {/* Hero contains: Space scene → Globe zoom → China temple (all scroll-driven) */}
      <Hero />
      <TopDestinations />
      <WhyTravel />
      <AboutUs />
      <Partners />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;