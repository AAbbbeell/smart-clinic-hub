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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Empowering Communities Through Better{" "}
            <span className="text-gradient"> Healthcare</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            Smart Clinic Hub is dedicated to making healthcare accessible, 
            affordable, and convenient for everyone. Whether you need to book 
            an appointment, join a community health outreach, or simply get 
            answers to your health questions, we're here for you.
          </p>
          <p className="text-muted-foreground">
            Our mission is to bridge the gap between patients and quality 
            healthcare services, ensuring that no one is left behind when it 
            comes to their health and wellbeing.
          </p>
        </motion.div>

        {/* Feature Grid - Full Width */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-shadow"
            >
              <h4 className="font-semibold text-foreground mb-2 text-lg">
                {feature.title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
