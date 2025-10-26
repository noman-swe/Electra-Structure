import React from "react";
import Hero from "./Hero";
import ContactCards from "./ContactCards";
import ContactForm from "./ContactForm";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";

const Index = () => {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <ContactCards />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
};

export default Index;
