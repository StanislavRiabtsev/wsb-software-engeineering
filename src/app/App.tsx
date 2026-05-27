import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PopularTechnologies } from './components/PopularTechnologies';
import { LatestJobs } from './components/LatestJobs';
import { TechTrends } from './components/TechTrends';
import { Filters } from './components/Filters';
import { HowItWorks } from './components/HowItWorks';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PopularTechnologies />
        <LatestJobs />
        <TechTrends />
        <Filters />
        <HowItWorks />
        <AnalyticsDashboard />
      </main>
      <Footer />
    </div>
  );
}