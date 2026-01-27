import { motion } from "framer-motion";
import { Heart, Clock, Users, Award } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description: "Your health and comfort are at the heart of everything we do.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Access healthcare guidance and support around the clock.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our team of certified professionals is here to help you.",
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description: "We maintain the highest standards in healthcare delivery.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Empowering Communities Through{" "}
              <span className="text-gradient">Better Healthcare</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Smart Clinic Hub is dedicated to making healthcare accessible, 
              affordable, and convenient for everyone. Whether you need to book 
              an appointment, join a community health outreach, or simply get 
              answers to your health questions, we're here for you.
            </p>
            <p className="text-muted-foreground mb-8">
              Our mission is to bridge the gap between patients and quality 
              healthcare services, ensuring that no one is left behind when it 
              comes to their health and wellbeing.
            </p>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-3 p-4 bg-card rounded-xl shadow-card"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Background Circles */}
              <div className="absolute inset-0 rounded-full bg-primary/5" />
              <div className="absolute inset-8 rounded-full bg-primary/10" />
              <div className="absolute inset-16 rounded-full bg-hero-gradient flex items-center justify-center">
                <div className="text-center text-primary-foreground p-8">
                  <div className="text-5xl font-bold mb-2">5+</div>
                  <div className="text-lg font-medium">Years of Excellence</div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-secondary/20" />
              <div className="absolute bottom-8 left-4 w-12 h-12 rounded-full bg-primary/20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
