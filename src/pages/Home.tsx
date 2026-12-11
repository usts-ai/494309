import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import LiveSpotlight from "../components/LiveSpotlight";
import Catalog from "../components/Catalog";
import Features from "../components/Features";
import Speakers from "../components/Speakers";
import Stats from "../components/Stats";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-[Outfit] antialiased">
      <Header />
      <main>
        <Hero />
        <LiveSpotlight />
        <Catalog />
        <Features />
        <Speakers />
        <Stats />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
