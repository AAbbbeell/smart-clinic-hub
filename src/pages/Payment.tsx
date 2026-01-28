import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  CreditCard, 
  Smartphone, 
  Shield, 
  CheckCircle,
  Lock,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";
import { useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";

type PaymentMethod = "card" | "mobile";

const planPrices: Record<string, string> = {
  Free: "$0.00",
  Basic: "$19.00",
  Premium: "$49.00",
};

const Payment = () => {
  const { toast } = useToast();
  const location = useLocation();
  const selectedPlan = location.state?.plan || "Basic";
  const planPrice = planPrices[selectedPlan] || "$19.00";
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    mobileNumber: "",
    mobileProvider: "",
  });

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast({
      title: "Payment Successful!",
      description: "Your payment has been processed successfully.",
    });

    setFormData({
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
      mobileNumber: "",
      mobileProvider: "",
    });
    setIsProcessing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <main>
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-4">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Secure <span className="text-gradient">Payment</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Complete your payment securely. Your information is protected with
                industry-standard encryption.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Payment Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-2"
              >
                <Card className="p-6 md:p-8">
                  {/* Payment Method Selection */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Select Payment Method
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === "card"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            paymentMethod === "card" ? "bg-primary/20" : "bg-muted"
                          }`}>
                            <CreditCard className={`w-5 h-5 ${
                              paymentMethod === "card" ? "text-primary" : "text-muted-foreground"
                            }`} />
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-foreground">Credit/Debit Card</div>
                            <div className="text-xs text-muted-foreground">Visa, Mastercard, Verve</div>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("mobile")}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          paymentMethod === "mobile"
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            paymentMethod === "mobile" ? "bg-primary/20" : "bg-muted"
                          }`}>
                            <Smartphone className={`w-5 h-5 ${
                              paymentMethod === "mobile" ? "text-primary" : "text-muted-foreground"
                            }`} />
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-foreground">Mobile Money</div>
                            <div className="text-xs text-muted-foreground">MTN, Airtel, Vodafone</div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Payment Form */}
                  <form onSubmit={handleSubmit}>
                    {paymentMethod === "card" ? (
                      <div className="space-y-4">
                        {/* Card Number */}
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">
                            Card Number
                          </label>
                          <Input
                            name="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={handleChange}
                            maxLength={19}
                            required
                          />
                        </div>

                        {/* Card Name */}
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">
                            Cardholder Name
                          </label>
                          <Input
                            name="cardName"
                            placeholder="JOHN DOE"
                            value={formData.cardName}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        {/* Expiry and CVV */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              Expiry Date
                            </label>
                            <Input
                              name="expiryDate"
                              placeholder="MM/YY"
                              value={formData.expiryDate}
                              onChange={handleChange}
                              maxLength={5}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">
                              CVV
                            </label>
                            <Input
                              name="cvv"
                              type="password"
                              placeholder="123"
                              value={formData.cvv}
                              onChange={handleChange}
                              maxLength={4}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {/* Mobile Provider */}
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">
                            Mobile Money Provider
                          </label>
                          <select
                            name="mobileProvider"
                            value={formData.mobileProvider}
                            onChange={(e) => setFormData(prev => ({ ...prev, mobileProvider: e.target.value }))}
                            className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                            required
                          >
                            <option value="">Select provider</option>
                            <option value="mtn">MTN Mobile Money</option>
                            <option value="airtel">Airtel Money</option>
                            <option value="vodafone">Vodafone Cash</option>
                          </select>
                        </div>

                        {/* Mobile Number */}
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-foreground">
                            Mobile Number
                          </label>
                          <Input
                            name="mobileNumber"
                            type="tel"
                            placeholder="+233 XX XXX XXXX"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                    )}

                    {/* Security Notice */}
                    <div className="mt-6 p-4 bg-muted rounded-lg flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground mb-1">Secure Payment</p>
                        Your payment information is encrypted and secure. We never store
                        your card details on our servers.
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full mt-6"
                      size="lg"
                      disabled={isProcessing}
                    >
                      <Lock className="w-4 h-4" />
                      {isProcessing ? "Processing..." : "Pay Now"}
                    </Button>
                  </form>
                </Card>
              </motion.div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <Card className="p-6 sticky top-24">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Order Summary
                  </h3>

                  {/* Selected Plan */}
                  <div className="mb-4 p-3 bg-primary/5 rounded-lg">
                    <div className="text-sm text-muted-foreground mb-1">Selected Plan</div>
                    <div className="text-lg font-bold text-foreground">{selectedPlan}</div>
                  </div>

                  {/* Items */}
                  <div className="space-y-3 mb-4 pb-4 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{selectedPlan} Plan</span>
                      <span className="font-medium text-foreground">{planPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Service Charge</span>
                      <span className="font-medium text-foreground">$2.00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="font-medium text-foreground">
                        ${(parseFloat(planPrice.replace('$', '')) * 0.05 + 0.1).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">
                      ${(parseFloat(planPrice.replace('$', '')) + 2 + parseFloat(planPrice.replace('$', '')) * 0.05 + 0.1).toFixed(2)}
                    </span>
                  </div>

                  {/* Trust Badges */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                      <span className="text-muted-foreground">256-bit SSL encryption</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                      <span className="text-muted-foreground">PCI DSS compliant</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                      <span className="text-muted-foreground">Instant confirmation</span>
                    </div>
                  </div>

                  {/* Help */}
                  <div className="mt-6 p-4 bg-primary/5 rounded-lg flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground mb-1">Need help?</p>
                      <p className="text-muted-foreground text-xs">
                        Contact our support team at{" "}
                        <a href="mailto:support@smartclinichub.com" className="text-primary hover:underline">
                          support@smartclinichub.com
                        </a>
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Payment;
