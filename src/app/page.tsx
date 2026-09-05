"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import About from "@/components/About";
import Toolkit from "@/components/Toolkit";
import Philosophy from "@/components/Philosophy";
import Project from "@/components/Project";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => {
    setSidebar(!sidebar);
  };

  return (
    <>
      <Navbar handleToggle={toggleSidebar} sidebar={sidebar} />
      {sidebar && <Sidebar sidebar={sidebar} handleToggle={toggleSidebar} />}
      <main>
        <Hero />
        <Metrics />
        <About />
        <Toolkit />
        <Philosophy />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
