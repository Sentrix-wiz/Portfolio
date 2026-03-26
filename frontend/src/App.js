import React from "react";
import "@/App.css";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import SentrixSection from "@/components/SentrixSection";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <SentrixSection />
        <Skills />
        <Research />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
