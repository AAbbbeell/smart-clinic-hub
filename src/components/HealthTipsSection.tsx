import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const healthTips = [
  {
    category: "Physical Health",
    title: "5 Simple Exercises for a Healthier Heart",
    excerpt: "Discover easy-to-follow exercises that can improve your cardiovascular health in just 15 minutes a day.",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
  },
  {
    category: "Mental Wellness",
    title: "Managing Stress: A Beginner's Guide",
    excerpt: "Learn effective techniques to manage daily stress and improve your mental wellbeing.",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop",
  },
  {
    category: "Nutrition",
    title: "Building a Balanced Diet on a Budget",
    excerpt: "Eating healthy doesn't have to be expensive. Here are practical tips for nutritious meals.",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop",
  },
  {
    category: "Sleep Health",
    title: "The Science of Better Sleep",
    excerpt: "Understand how quality sleep affects your health and learn habits for restful nights.",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=250&fit=crop",
  },
];

export const HealthTipsSection = () => {
  return (
    <section id="health-tips" className="py-20 md:py-28">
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
            Health Tips
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Stay Informed,{" "}
            <span className="text-gradient">Stay Healthy</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our collection of health articles and tips to help you live 
            a healthier, happier life.
          </p>
        </motion.div>

        {/* Tips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {healthTips.map((tip, index) => (
            <motion.article
              key={tip.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={tip.image}
                  alt={tip.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full">
                    {tip.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Clock className="w-3 h-3" />
                  {tip.readTime}
                </div>

                <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {tip.title}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                  {tip.excerpt}
                </p>

                <Button
                  variant="ghost"
                  size="sm"
                  className="p-0 h-auto text-primary hover:text-primary/80"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <Button variant="outline" size="lg">
            View All Health Tips
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
