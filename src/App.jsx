import LeftRail from "./components/LeftRail.jsx";
import HeroSplit from "./components/HeroSplit.jsx";
import ServicesDual from "./components/ServicesDual.jsx";
import HoursTimeline from "./components/HoursTimeline.jsx";
import LocationStripe from "./components/LocationStripe.jsx";
import ContactCard from "./components/ContactCard.jsx";
import Policies from "./components/Policies.jsx";
import Footer from "./components/Footer.jsx";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <>
      {/* Grid con barra lateral fija en desktop */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="hidden lg:block sticky top-6 right-6 self-start">
          <LeftRail />
        </aside>

        <main className="space-y-10 pb-16">
          <HeroSplit />
          <ServicesDual />
          <HoursTimeline />
          <LocationStripe />
          <ContactCard />
          <Policies />
        </main>
      </div>

      <Footer />
      <Analytics />
    </>
  );
}