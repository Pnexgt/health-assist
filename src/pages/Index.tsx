import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HealthForm, HealthData } from "@/components/HealthForm";
import { ResultsSection } from "@/components/ResultsSection";
import { Footer } from "@/components/Footer";

type AppState = "hero" | "form" | "results";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("hero");
  const [healthData, setHealthData] = useState<HealthData | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleGetStarted = () => {
    setAppState("form");
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleFormSubmit = (data: HealthData) => {
    setHealthData(data);
    setAppState("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setAppState("hero");
    setHealthData(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <Header />

      {appState === "hero" && <HeroSection onGetStarted={handleGetStarted} />}

      {appState === "form" && (
        <motion.main
          ref={formRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen pt-28 pb-20 px-6"
        >
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Health Assessment
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Answer a few questions about your lifestyle and health to get your personalized risk assessment.
              </p>
            </motion.div>
            <HealthForm onSubmit={handleFormSubmit} />
          </div>
        </motion.main>
      )}

      {appState === "results" && healthData && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen pt-28 pb-20 px-6"
        >
          <div className="container mx-auto">
            <ResultsSection data={healthData} onReset={handleReset} />
          </div>
        </motion.main>
      )}

      <Footer />
    </div>
  );
};

export default Index;
