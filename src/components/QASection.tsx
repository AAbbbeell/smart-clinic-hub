import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const faqs = [
  {
    question: "How do I book an appointment?",
    answer: "You can book an appointment by filling out our online appointment form. Simply provide your details, choose a preferred date and time, and we'll confirm within 24 hours.",
  },
  {
    question: "Is the Q&A service really free?",
    answer: "Yes! Our Q&A service is completely free. You can submit health-related questions and our community or healthcare professionals will respond.",
  },
  {
    question: "What services are included in the medical outreach?",
    answer: "Our medical outreach programs include free health screenings, health education sessions, basic consultations, and referrals for further care if needed.",
  },
  {
    question: "How do health reminders work?",
    answer: "Subscribe with your email in the contact section, and we'll send you personalized health tips, medication reminders, and appointment notifications.",
  },
];

export const QASection = () => {
  const { toast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [question, setQuestion] = useState({ name: "", email: "", question: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Question Submitted!",
      description: "We'll get back to you with an answer soon.",
    });

    setQuestion({ name: "", email: "", question: "" });
    setIsSubmitting(false);
  };

  return (
    <section id="qa" className="py-20 md:py-28 bg-muted/30">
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
            Free Q&A
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Got Health{" "}
            <span className="text-gradient">Questions?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Browse frequently asked questions or submit your own health-related 
            questions for free.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h3>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl overflow-hidden shadow-card"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-semibold text-foreground pr-4">
                      {faq.question}
                    </span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-primary shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                    )}
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? "auto" : 0,
                      opacity: openFaq === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-muted-foreground">
                      {faq.answer}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Submit Question Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Ask a Question</h3>
                  <p className="text-sm text-muted-foreground">
                    Submit your health question for free
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Your Name
                    </label>
                    <Input
                      placeholder="John Doe"
                      value={question.name}
                      onChange={(e) =>
                        setQuestion((prev) => ({ ...prev, name: e.target.value }))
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
                      value={question.email}
                      onChange={(e) =>
                        setQuestion((prev) => ({ ...prev, email: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Your Question
                  </label>
                  <Textarea
                    placeholder="Type your health-related question here..."
                    value={question.question}
                    onChange={(e) =>
                      setQuestion((prev) => ({ ...prev, question: e.target.value }))
                    }
                    rows={5}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Question
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
