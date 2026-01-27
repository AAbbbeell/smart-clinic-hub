import { motion } from "framer-motion";
import { ArrowRight, Calendar, Users, Shield, Heart, Stethoscope, Pill } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export const HeroSection = () => {
  const sliderCards = [
    {
      icon: Users,
      title: "Healthcare Made Simple",
      description: "Access quality care anytime, anywhere"
    },
    {
      icon: Heart,
      title: "Preventive Care",
      description: "Regular health checkups and wellness plans tailored for you"
    },
    {
      icon: Stethoscope,
      title: "Expert Consultation",
      description: "Connect with certified doctors for expert medical advice"
    },
    {
      icon: Pill,
      title: "Prescription Management",
      description: "Easy access to your prescriptions and medication reminders"
    },
    {
      icon: Users,
      title: "Community Health",
      description: "Join outreach programs and health awareness events"
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderCards.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient opacity-5" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full mb-6">
              <Shield className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium text-accent-foreground">
                Trusted Healthcare Partner
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Your Health,{" "}
              <span className="text-gradient">Our Priority</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Smart Clinic Hub connects you with quality healthcare services. 
              Book appointments, join medical outreach programs, and get answers 
              to your health questions—all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="gap-2 text-base" asChild>
                <a href="#appointment">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </a>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-base" asChild>
                <a href="#services">
                  Explore Services
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>

            {/* Stats */}
          </motion.div>

          {/* Hero Image / Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Slider Card - Full Width */}
              <div className="h-full bg-card rounded-3xl shadow-card-hover overflow-hidden relative">
                <div className="absolute inset-0 bg-hero-gradient opacity-10" />
                <div className="p-8 h-full flex flex-col justify-between relative z-10">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="flex-1 flex flex-col justify-center items-center text-center"
                  >
                    {(() => {
                      const card = sliderCards[currentSlide];
                      const Icon = card.icon;
                      return (
                        <>
                          <div className="w-20 h-20 rounded-full bg-hero-gradient/20 flex items-center justify-center mb-4">
                            <Icon className="w-10 h-10 text-hero-gradient" />
                          </div>
                          <h4 className="text-2xl font-bold text-foreground mb-3">
                            {card.title}
                          </h4>
                          <p className="text-muted-foreground">
                            {card.description}
                          </p>
                        </>
                      );
                    })()}
                  </motion.div>

                  {/* Slider Indicators */}
                  <div className="flex gap-2 justify-center mt-6">
                    {sliderCards.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === currentSlide
                            ? "w-6 bg-hero-gradient"
                            : "w-2 bg-border"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
