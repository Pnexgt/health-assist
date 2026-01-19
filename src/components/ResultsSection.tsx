import { motion } from "framer-motion";
import { Droplets, Heart, Activity, AlertTriangle, RefreshCw } from "lucide-react";
import { DiseaseCard } from "./DiseaseCard";
import { Button } from "@/components/ui/button";
import { HealthData } from "./HealthForm";

interface ResultsSectionProps {
  data: HealthData;
  onReset: () => void;
}

// Simple risk calculation based on inputs (simulated ML prediction)
const calculateRisks = (data: HealthData) => {
  // Diabetes risk calculation
  let diabetesRisk = 20;
  if (data.bmi > 25) diabetesRisk += 15;
  if (data.bmi > 30) diabetesRisk += 15;
  if (data.bloodPressure === "high") diabetesRisk += 10;
  if (data.familyHistory) diabetesRisk += 20;
  if (data.physicalActivity < 2) diabetesRisk += 10;
  if (data.age > 45) diabetesRisk += 10;
  if (data.diabetesHistory) diabetesRisk += 25;

  // Heart disease risk calculation
  let heartRisk = 15;
  if (data.smoking) heartRisk += 25;
  if (data.cholesterol === "high") heartRisk += 20;
  if (data.bloodPressure === "high") heartRisk += 15;
  if (data.stressLevel > 7) heartRisk += 10;
  if (data.familyHistory) heartRisk += 15;
  if (data.physicalActivity < 2) heartRisk += 10;
  if (data.age > 50) heartRisk += 10;

  // Kidney disease risk calculation
  let kidneyRisk = 10;
  if (data.waterIntake < 4) kidneyRisk += 20;
  if (data.bloodPressure === "high") kidneyRisk += 15;
  if (data.diabetesHistory) kidneyRisk += 20;
  if (data.age > 55) kidneyRisk += 10;

  return {
    diabetes: Math.min(Math.round(diabetesRisk), 95),
    heart: Math.min(Math.round(heartRisk), 95),
    kidney: Math.min(Math.round(kidneyRisk), 95),
  };
};

const getRecommendation = (risk: number, disease: string) => {
  if (risk < 35) {
    return `Your ${disease} risk is low. Maintain your healthy lifestyle and regular check-ups.`;
  }
  if (risk < 65) {
    return `Moderate ${disease} risk detected. Consider lifestyle improvements and consult a healthcare provider.`;
  }
  return `Higher ${disease} risk detected. Please consult a doctor for a proper medical evaluation soon.`;
};

export const ResultsSection = ({ data, onReset }: ResultsSectionProps) => {
  const risks = calculateRisks(data);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-5xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Your Health Risk Assessment
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Based on the information you provided, here's your personalized risk analysis
        </p>
      </motion.div>

      {/* Disease Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <DiseaseCard
          title="Diabetes Risk"
          icon={Activity}
          riskValue={risks.diabetes}
          recommendation={getRecommendation(risks.diabetes, "diabetes")}
          variant="diabetes"
          delay={0.1}
        />
        <DiseaseCard
          title="Heart Disease"
          icon={Heart}
          riskValue={risks.heart}
          recommendation={getRecommendation(risks.heart, "heart disease")}
          variant="heart"
          delay={0.2}
        />
        <DiseaseCard
          title="Kidney Health"
          icon={Droplets}
          riskValue={risks.kidney}
          recommendation={getRecommendation(risks.kidney, "kidney disease")}
          variant="kidney"
          delay={0.3}
        />
      </div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card rounded-2xl p-6 mb-8 border border-risk-medium/30"
      >
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-xl bg-risk-medium-bg">
            <AlertTriangle className="w-6 h-6 text-risk-medium" />
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-2">Important Disclaimer</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              This system predicts risk levels only and is <strong>not a medical diagnosis</strong>. 
              The results are based on general health indicators and should not replace professional 
              medical advice. Please consult a certified healthcare provider for proper diagnosis and treatment.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Reset Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center"
      >
        <Button onClick={onReset} variant="outline" size="lg" className="gap-2">
          <RefreshCw className="w-5 h-5" />
          Start New Assessment
        </Button>
      </motion.div>
    </motion.div>
  );
};
