import { useState } from "react";
import { FILTERS, type FilterId } from "./data";
import {
  BottomBar,
  Compare,
  Footer,
  Hero,
  Location,
  Packages,
  Problem,
  Reviews,
  Services,
  TopBar,
} from "./sections";

export default function App() {
  const [active, setActive] = useState<FilterId | null>(null);
  const [servicesOpen, setServicesOpen] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);

  function choose(id: FilterId) {
    const filter = FILTERS.find((item) => item.id === id);
    if (!filter) return;
    setActive(id);
    const needsOpen = Boolean(filter.openServices) && !servicesOpen;
    if (needsOpen) setServicesOpen(true);
    setPicked(filter.target);
    window.setTimeout(() => {
      document.getElementById(filter.target)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, needsOpen ? 420 : 50);
  }

  return (
    <div dir="rtl" className="min-h-screen text-[#2C2218]">
      <TopBar />
      <main className="mx-auto max-w-6xl px-3 pt-6 sm:px-5 md:px-6 md:pt-8">
        <Hero active={active} onChoose={choose} />
        <Packages picked={picked} />
        <Services open={servicesOpen} onToggle={() => setServicesOpen((value) => !value)} picked={picked} />
        <Problem />
        <Compare />
        <Reviews />
        <Location />
      </main>
      <Footer />
      <BottomBar />
    </div>
  );
}
