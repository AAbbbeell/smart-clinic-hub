import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Basic access to healthcare resources",
    features: [
      "Browse health tips & articles",
      "Submit questions to Q&A",
      "Email health reminders",
      "Community forum access",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Basic",
    price: "$19",
    period: "per month",
    description: "Essential healthcare services",
    features: [
      "Everything in Free",
      "2 appointments per month",
      "Priority Q&A responses",
      "Personalized health tips",
      "SMS reminders",
    ],
    cta: "Start Basic",
    popular: true,
  },
  {
    name: "Premium",
    price: "$49",
    period: "per month",
    description: "Complete healthcare experience",
    features: [
      "Everything in Basic",
      "Unlimited appointments",
      "24/7 priority support",
      "Video consultations",
      "Family member access",
      "Health report downloads",
    ],
    cta: "Go Premium",
    popular: false,
  },
];

export const PricingSection = () => {
  const navigate = useNavigate();

  const handlePayment = (planName: string) => {
    navigate("/payment", { state: { plan: planName } });
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-muted/30">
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
            Pricing Plans
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your{" "}
            <span className="text-gradient">Healthcare Plan</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Flexible pricing options to fit your healthcare needs and budget.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-card rounded-2xl p-6 lg:p-8 shadow-card ${
                plan.popular
                  ? "ring-2 ring-primary shadow-card-hover scale-105"
                  : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-hero-gradient text-primary-foreground text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="text-4xl font-extrabold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-secondary" />
                    </div>
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular ? "" : "bg-muted text-foreground hover:bg-muted/80"
                }`}
                variant={plan.popular ? "default" : "secondary"}
                onClick={() => handlePayment(plan.name)}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
