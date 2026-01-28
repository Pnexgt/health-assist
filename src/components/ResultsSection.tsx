import { motion } from "framer-motion";
import { Droplets, Heart, Activity, AlertTriangle, RefreshCw, Volume2, Download } from "lucide-react";
import { DiseaseCard } from "./DiseaseCard";
import { Button } from "@/components/ui/button";
import { HealthData } from "./HealthForm";
import { useVoiceAssistant } from "@/hooks/useVoiceAssistant";
import peopleImage from "@/assets/people-all-ages.jpg";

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
    return `Great news! Your ${disease} risk is low. Keep up your healthy habits and maintain regular check-ups.`;
  }
  if (risk < 65) {
    return `Your ${disease} risk is moderate. Consider improving your lifestyle and consult a healthcare provider for advice.`;
  }
  return `Your ${disease} risk is higher than average. Please consult a doctor for a proper medical evaluation soon.`;
};

export const ResultsSection = ({ data, onReset }: ResultsSectionProps) => {
  const risks = calculateRisks(data);
  const { speak, isSpeaking, isSupported } = useVoiceAssistant();

  const handleSpeakAll = () => {
    const summary = `Here are your health risk assessment results. 
      Your diabetes risk is ${risks.diabetes} percent, which is ${risks.diabetes < 35 ? 'low' : risks.diabetes < 65 ? 'moderate' : 'high'}. 
      Your heart disease risk is ${risks.heart} percent, which is ${risks.heart < 35 ? 'low' : risks.heart < 65 ? 'moderate' : 'high'}. 
      Your kidney disease risk is ${risks.kidney} percent, which is ${risks.kidney < 35 ? 'low' : risks.kidney < 65 ? 'moderate' : 'high'}. 
      Remember, this is a risk assessment only, not a medical diagnosis. Please consult a healthcare provider for professional advice.`;
    speak(summary);
  };

  const handleSaveReport = () => {
    const reportDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const reportContent = `
═══════════════════════════════════════════════════════════
           HEALTH RISK ASSESSMENT REPORT
═══════════════════════════════════════════════════════════

Report Date: ${reportDate}

-----------------------------------------------------------
                  ASSESSMENT RESULTS
-----------------------------------------------------------

🩺 DIABETES RISK: ${risks.diabetes}%
   Status: ${risks.diabetes < 35 ? 'LOW RISK ✓' : risks.diabetes < 65 ? 'MODERATE RISK ⚠' : 'HIGH RISK ⚠⚠'}
   ${getRecommendation(risks.diabetes, "diabetes")}

❤️  HEART DISEASE RISK: ${risks.heart}%
   Status: ${risks.heart < 35 ? 'LOW RISK ✓' : risks.heart < 65 ? 'MODERATE RISK ⚠' : 'HIGH RISK ⚠⚠'}
   ${getRecommendation(risks.heart, "heart disease")}

💧 KIDNEY HEALTH RISK: ${risks.kidney}%
   Status: ${risks.kidney < 35 ? 'LOW RISK ✓' : risks.kidney < 65 ? 'MODERATE RISK ⚠' : 'HIGH RISK ⚠⚠'}
   ${getRecommendation(risks.kidney, "kidney disease")}

-----------------------------------------------------------
                YOUR HEALTH PROFILE
-----------------------------------------------------------

Age: ${data.age} years
Gender: ${data.gender || 'Not specified'}
BMI: ${data.bmi}
Blood Pressure: ${data.bloodPressure}
Cholesterol: ${data.cholesterol}
Smoking Status: ${data.smoking ? 'Yes' : 'No'}
Physical Activity: ${data.physicalActivity} days/week
Water Intake: ${data.waterIntake} glasses/day
Sleep Quality: ${data.sleepQuality || 'N/A'} hours/night
Stress Level: ${data.stressLevel}/10

Family History: ${data.familyHistory ? 'Yes' : 'No'}
Diabetes History: ${data.diabetesHistory ? 'Yes' : 'No'}

Current Symptoms:
- Fever: ${data.fever ? 'Yes' : 'No'}
- Cough: ${data.cough ? 'Yes' : 'No'}
- Difficulty Breathing: ${data.difficultyBreathing ? 'Yes' : 'No'}
- Fatigue: ${data.fatigue ? 'Yes' : 'No'}
- Headaches: ${data.frequentHeadaches ? 'Yes' : 'No'}
- Memory Issues: ${data.memoryIssues ? 'Yes' : 'No'}
- Anxiety/Depression: ${data.anxietyDepression ? 'Yes' : 'No'}
- Dizziness: ${data.dizziness ? 'Yes' : 'No'}
- Digestive Issues: ${data.digestiveIssues ? 'Yes' : 'No'}
- Joint Pain: ${data.jointPain ? 'Yes' : 'No'}
- Skin Problems: ${data.skinProblems ? 'Yes' : 'No'}
- Thyroid Issues: ${data.thyroidIssues ? 'Yes' : 'No'}

═══════════════════════════════════════════════════════════
                   IMPORTANT DISCLAIMER
═══════════════════════════════════════════════════════════

⚠️  This assessment predicts risk levels only and is NOT a 
    medical diagnosis. 

The results are based on general health indicators and 
should not replace professional medical advice. 

Please consult a certified healthcare provider for proper 
diagnosis and treatment.

═══════════════════════════════════════════════════════════
              Generated by HealthRisk AI Predictor
                    https://healthrisk.ai
═══════════════════════════════════════════════════════════
`;

    // Create blob and download
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HealthRisk-Report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="flex justify-center mb-4">
          <img
            src={peopleImage}
            alt="People of all ages"
            className="w-20 h-20 rounded-full object-cover border-4 border-card shadow-lg"
          />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Your Health Risk Assessment
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          Based on the information you provided, here's your personalized risk analysis
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          {isSupported && (
            <Button
              onClick={handleSpeakAll}
              variant="outline"
              className="gap-2"
              disabled={isSpeaking}
            >
              <Volume2 className="w-4 h-4" />
              {isSpeaking ? "Speaking..." : "Read Results Aloud"}
            </Button>
          )}
          <Button variant="secondary" className="gap-2" onClick={handleSaveReport}>
            <Download className="w-4 h-4" />
            Save Report
          </Button>
        </div>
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
        className="glass-card rounded-3xl p-6 mb-8 border-2 border-risk-medium/30"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-risk-medium-bg shrink-0">
            <AlertTriangle className="w-6 h-6 text-risk-medium" />
          </div>
          <div>
            <h4 className="font-bold text-foreground text-lg mb-2">⚠️ Important Disclaimer</h4>
            <p className="text-muted-foreground leading-relaxed">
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
        <Button onClick={onReset} variant="hero" size="lg" className="gap-2">
          <RefreshCw className="w-5 h-5" />
          Start New Assessment
        </Button>
      </motion.div>
    </motion.div>
  );
};
