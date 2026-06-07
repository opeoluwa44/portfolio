"use client";

import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Project from "@/components/Project";
import Sidebar from "@/components/Sidebar";
import Toolkit from "@/components/Toolkit";
import { useState } from "react";

export default function Home() {
  const [sidebar, setSidebar] = useState(false);

  const toggleSidebar = () => {
    setSidebar(!sidebar);
  };

  return (
    <>
      <Navbar handleToggle={toggleSidebar} sidebar={sidebar} />
      {sidebar && <Sidebar sidebar={sidebar} handleToggle={toggleSidebar} />}
      <Hero />
      <About />
      <Toolkit />
      <Project />
      <Contact />
    </>
  );
}
