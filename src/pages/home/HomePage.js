import AboutSection from '../../components/home/AboutSection';
import HeroSection from '../../components/home/HeroSection';

function HomePage() {
  return (
    <div className="page-stack">
      <HeroSection />
      <AboutSection />
    </div>
  );
}

export default HomePage;
