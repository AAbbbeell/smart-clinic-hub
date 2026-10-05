import { useState } from "react";
import { motion } from "framer-motion";
import { Users, MapPin, Calendar, Mail, Phone, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export const OutreachSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    organizationName: "",
    contactPerson: "",
    email: "",
    phone: "",
    location: "",
    preferredDate: "",
    groupSize: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Outreach Request Submitted!",
      description: "Our team will contact you within 48 hours to discuss details.",
    });

    setFormData({
      organizationName: "",
      contactPerson: "",
      email: "",
      phone: "",
      location: "",
      preferredDate: "",
      groupSize: "",
      description: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="outreach" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
            Medical Outreach
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bringing Healthcare to your{" "}
            <span className="text-gradient">Community</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Request a medical outreach for your community, school, workplace, 
            or organization. We provide free health screenings, education, and consultations.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-6 md:p-8 shadow-card-hover"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Request Outreach Program</h3>
                <p className="text-sm text-muted-foreground">
                  Fill out the form below to schedule a community health event
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Organization Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Organization/Community Name
                </label>
                <Input
                  name="organizationName"
                  placeholder="ABC Community Center"
                  value={formData.organizationName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Contact Person */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Contact Person
                </label>
                <Input
                  name="contactPerson"
                  placeholder="Jane Smith"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  Email
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="contact@organization.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  Phone Number
                </label>
                <Input
                  name="phone"
                  type="tel"
                  placeholder="+1npm run dev (555) 000-0000"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  Event Location
                </label>
                <Input
                  name="location"
                  placeholder="123 Main St, City, State"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Preferred Date */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Preferred Date
                </label>
                <Input
                  name="preferredDate"
                  type="date"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Group Size */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-foreground">
                  Estimated Group Size
                </label>
                <Input
                  name="groupSize"
                  placeholder="e.g., 50-100 people"
                  value={formData.groupSize}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Description */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  Additional Details
                </label>
                <Textarea
                  name="description"
                  placeholder="Tell us about your community, specific health needs, or any special requirements..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full mt-6 bg-secondary hover:bg-secondary/90"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Outreach Request"}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
122345