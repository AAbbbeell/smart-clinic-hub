import { motion } from "framer-motion";
import { 
  Stethoscope, 
  Calendar, 
  Users, 
  Bell, 
  MessageCircle, 
  Heart,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Calendar,
    title: "Appointment Booking",
    description: "Schedule your medical appointments online with ease. Choose your preferred date, time, and healthcare provider.",
    href: "#appointment",
    color: "primary",
  },
  {
    icon: Users,
    title: "Medical Outreach",
    description: "Join our community health programs. We bring quality healthcare services to communities and groups.",
    href: "#outreach",
    color: "secondary",
  },
  {
    icon: Bell,
    title: "Health Reminders",
    description: "Never miss a checkup or medication. Subscribe to personalized health reminders via email.",
    href: "#contact",
    color: "primary",
  },
  {
    icon: MessageCircle,
    title: "Free Q&A",
    description: "Have health questions? Get free answers from our community and healthcare professionals.",
    href: "#qa",
    color: "secondary",
  },
  {
    icon: Stethoscope,
    title: "General Consultation",
    description: "Access general medical consultations for common health concerns and preventive care.",
    href: "#appointment",
    color: "primary",
  },
  {
    icon: Heart,
    title: "Health Tips",
    description: "Stay informed with our curated health tips and articles on physical and mental wellness.",
    href: "#health-tips",
    color: "secondary",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Healthcare{" "}
            <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From appointment booking to health education, we provide a wide range 
            of services to support your healthcare journey.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
                  service.color === "primary"
                    ? "bg-primary/10"
                    : "bg-secondary/10"
                }`}
              >
                <service.icon
                  className={`w-7 h-7 ${
                    service.color === "primary"
                      ? "text-primary"
                      : "text-secondary"
                  }`}
                />
              </div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>

              <p className="text-muted-foreground mb-5">
                {service.description}
              </p>

              <Button
                variant="ghost"
                className="p-0 h-auto text-primary hover:text-primary/80 group/btn"
                asChild
              >
                <a href={service.href} className="flex items-center gap-2">
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
