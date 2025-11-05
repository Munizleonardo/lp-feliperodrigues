"use client"
import Header from "@/app/_components/Header";
import AboutSection from "@/app/_components/home/AboutSection";
import SaleProperties from "@/app/_components/home/SaleProperties";
import RentProperties from "@/app/_components/home/RentProperties";
import ContactForm from "@/app/_components/home/ContactForm";
import Footer from "@/app/_components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="h-16"></div>
        <main>
          <AboutSection />
          <SaleProperties />
          <RentProperties />
          <ContactForm />
        </main>
      <Footer />
    </div>
  );
};