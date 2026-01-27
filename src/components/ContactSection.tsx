import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Bell, 
  CheckCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+1 (555) 123-4567",
    action: "tel:+15551234567",
    color: "primary",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@smartclinichub.com",
    action: "mailto:hello@smartclinichub.com",
    color: "secondary",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "123 Healthcare Ave, Medical City, MC 12345",
    action: "#",
    color: "primary",
  },
];

export const ContactSection = () => {
  const { toast } = useToast();
  const [reminderEmail, setReminderEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleReminderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Subscribed Successfully!",
      description: "You'll now receive health reminders and tips.",
    });

    setReminderEmail("");
    setIsSubscribing(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24-48 hours.",
    });

    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in{" "}
            <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Have questions? Reach out to us through any of the channels below 
            or fill out the contact form.
          </p>
        </motion.div>

        {/* Health Reminders Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="bg-hero-gradient rounded-2xl p-6 md:p-8 text-primary-foreground">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-8 h-8" />
              <div>
                <h3 className="text-xl font-bold">Health Reminders</h3>
                <p className="text-primary-foreground/80 text-sm">
                  Get personalized health tips and reminders delivered to your inbox
                </p>
              </div>
            </div>

            <form onSubmit={handleReminderSubmit} className="flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={reminderEmail}
                onChange={(e) => setReminderEmail(e.target.value)}
                required
                className="flex-1 bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
              />
              <Button
                type="submit"
                variant="secondary"
                disabled={isSubscribing}
                className="shrink-0"
              >
                {isSubscribing ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>

            <div className="flex flex-wrap gap-4 mt-4">
              {["Weekly health tips", "Medication reminders", "Appointment alerts"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 space-y-4"
          >
            {contactInfo.map((info, index) => (
              <a
                key={info.title}
                href={info.action}
                className="flex items-start gap-4 p-5 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    info.color === "primary"
                      ? "bg-primary/10"
                      : "bg-secondary/10"
                  }`}
                >
                  <info.icon
                    className={`w-6 h-6 ${
                      info.color === "primary"
                        ? "text-primary"
                        : "text-secondary"
                    }`}
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {info.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{info.value}</p>
                </div>
              </a>
            ))}

            {/* Quick Actions */}
            <div className="flex gap-3 pt-4">
              <Button className="flex-1" asChild>
                <a href="tel:+15551234567">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
              <Button variant="outline" className="flex-1" asChild>
                <a href="mailto:hello@smartclinichub.com">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <form
              onSubmit={handleContactSubmit}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-card-hover"
            >
              <h3 className="text-xl font-bold text-foreground mb-6">
                Send us a Message
              </h3>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Your Name
                  </label>
                  <Input
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">
                    Subject
                  </label>
                  <Input
                    placeholder="How can we help you?"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        subject: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <Textarea
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    rows={5}
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full mt-6"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
