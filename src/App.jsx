import React, { useState } from "react";
import { portfolioData } from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Skills from "./components/Skills";
import EthicalHackingLabs from "./components/EthicalHackingLabs";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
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

        {sections.features && (
          <>
            <Divider />
            <Features
              features={portfolioData.features}
              profile={portfolioData.profile}
            />
          </>
        )}

        {sections.skills && (
          <>
            <Divider />
            <Skills skills={portfolioData.skills} />
          </>
        )}

        {sections.ethicalHacking && (
          <>
            <Divider />
            <EthicalHackingLabs data={portfolioData.ethicalHacking} />
          </>
        )}

        {sections.resume && (
          <>
            <Divider />
            <Resume resume={portfolioData.resume} />
          </>
        )}

        {sections.portfolio && (
          <>
            <Divider />
            <Portfolio portfolio={portfolioData.portfolio} />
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
