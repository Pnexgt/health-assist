import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { BookOpen, CheckCircle2, Brain, LineChart, Shield, Clock, Home } from "lucide-react";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  const steps = [
    {
      icon: BookOpen,
      title: "Fill Health Assessment",
      description: "Answer a quick questionnaire about your lifestyle, symptoms, and health metrics.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Our AI model analyzes your data using advanced machine learning algorithms trained on medical datasets.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: LineChart,
      title: "Risk Calculation",
      description: "The system calculates your health risk score based on multiple factors and predictive indicators.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Shield,
      title: "Get Results",
      description: "Receive personalized health insights, risk assessments, and recommendations for preventive care.",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const features = [
    { icon: CheckCircle2, text: "Evidence-based predictions" },
    { icon: Clock, text: "Instant results" },
    { icon: Shield, text: "Privacy protected" },
    { icon: Brain, text: "Continuous learning AI" }
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-28 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How <span className="text-primary">HealthRisk</span> Works
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered platform analyzes your health data to provide accurate risk assessments
              and personalized recommendations in just a few simple steps.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="glass-card p-6 rounded-2xl border border-border/50 h-full hover:border-primary/50 transition-all duration-300">
                  <div className="relative mb-4">
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity`} />
                    <div className={`relative p-3 rounded-2xl bg-gradient-to-br ${step.color} text-white w-fit`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 text-4xl font-bold text-primary/10">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 rounded-2xl border border-border/50 mb-12"
          >
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              Why Choose HealthRisk?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <span className="text-foreground font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Technology Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-8 rounded-2xl border border-border/50"
          >
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Powered by Advanced AI
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Our platform uses state-of-the-art machine learning algorithms including Random Forest,
              XGBoost, and Neural Networks, trained on extensive medical datasets to provide accurate
              health risk predictions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The system considers multiple factors including symptoms, age, lifestyle choices, and
              medical history to generate comprehensive risk assessments for various diseases and
              health conditions.
            </p>
          </motion.div>

          {/* Return to Home Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12 flex justify-center"
          >
            <Link to="/">
              <Button variant="hero" size="lg" className="gap-2">
                <Home className="w-5 h-5" />
                Return to Home
              </Button>
            </Link>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HowItWorks;
