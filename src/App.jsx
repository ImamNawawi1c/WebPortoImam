import React, { useState } from "react";
import { portfolioData } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Resume from "./components/Resume";
import EthicalHackingLabs from "./components/EthicalHackingLabs";
import Features from "./components/Features";
import Skills from "./components/Skills";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";

const Divider = () => (
  <div className="max-w-6xl mx-auto px-5 sm:px-8">
    <div className="section-divider w-full" />
  </div>
);

function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("");

  const handleOpenContact = (subject = "") => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  const { sections } = portfolioData;

  return (
    <div className="min-h-screen bg-[#060a13] text-[#e2e8f0]">
      <Navbar data={portfolioData} onOpenContact={handleOpenContact} />

      <main>
        <Hero
          profile={portfolioData.profile}
          onOpenContact={handleOpenContact}
        />

        {/* Priority 1: Proyek Pilihan */}
        {sections.portfolio && (
          <>
            <Divider />
            <Portfolio portfolio={portfolioData.portfolio} />
          </>
        )}

        {/* Priority 2: Pengalaman, Pendidikan & Prestasi */}
        {sections.resume && (
          <>
            <Divider />
            <Resume resume={portfolioData.resume} />
          </>
        )}

        {/* Priority 3: Ethical Hacking Labs (19 Materi) */}
        {sections.ethicalHacking && (
          <>
            <Divider />
            <EthicalHackingLabs data={portfolioData.ethicalHacking} />
          </>
        )}

        {/* Priority 4: Tentang & Bidang Keahlian */}
        {sections.features && (
          <>
            <Divider />
            <Features
              features={portfolioData.features}
              profile={portfolioData.profile}
            />
          </>
        )}

        {/* Priority 5: Keahlian & Teknologi (GitHub Stack) */}
        {sections.skills && (
          <>
            <Divider />
            <Skills skills={portfolioData.skills} />
          </>
        )}

        <Divider />
      </main>

      <Footer data={portfolioData} onOpenContact={handleOpenContact} />

      <ContactModal
        isOpen={contactOpen}
        initialSubject={contactSubject}
        profile={portfolioData.profile}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
