import { useEffect, useState } from "react";
import LeftRail from "./components/LeftRail.jsx";
import HeroSplit from "./components/HeroSplit.jsx";
import ServicesDual from "./components/ServicesDual.jsx";
import HoursTimeline from "./components/HoursTimeline.jsx";
import LocationStripe from "./components/LocationStripe.jsx";
import ContactCard from "./components/ContactCard.jsx";
import Policies from "./components/Policies.jsx";
import Footer from "./components/Footer.jsx";
import { Analytics } from "@vercel/analytics/react";

const LINKS = [
  { href: "#hero", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#mayoreo", label: "Mayoreo" },
  { href: "#horarios", label: "Horarios" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

function MobileTopBar() {
  const wa = "524521260307";
  return (
    <div className="lg:hidden sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-base">Reparaciones Cachorro</span>
          <a
            href={`https://wa.me/${wa}?text=${encodeURIComponent("Hola, quiero cotizar una reparación.")}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary btn-sm"
          >
            WhatsApp
          </a>
        </div>
        <nav className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
          {LINKS.map(l => (
            <a key={l.href} href={l.href}
              className="whitespace-nowrap px-3 py-1.5 rounded-full bg-tech-100 text-tech-700 text-xs font-medium hover:bg-tech-200 transition">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 rounded-full border border-ink-200 bg-white shadow-sm hover:shadow-md px-4 py-2 text-sm"
      aria-label="Volver arriba"
    >
      ↑ Arriba
    </button>
  );
}

export default function App() {
  return (
    <>
      {/* Skip to content (accesibilidad) */}
      <a href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] bg-white border px-3 py-2 rounded-lg shadow-sm">
        Saltar al contenido
      </a>

      <MobileTopBar />

      {/* Grid con barra lateral fija en desktop */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:grid lg:grid-cols-[280px_1fr] gap-8">
        <aside className="hidden lg:block sticky top-6 self-start" aria-label="Barra lateral">
          <LeftRail />
        </aside>

        <main id="content" role="main" className="space-y-10 pb-16">
          <HeroSplit />
          <ServicesDual />
          <HoursTimeline />
          <LocationStripe />
          <ContactCard />
          <Policies />
        </main>
      </div>

      <Footer />
      <BackToTop />
      <Analytics />
    </>
  );
}