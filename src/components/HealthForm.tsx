import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Activity,
  Heart,
  Droplets,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HealthFormProps {
  onSubmit: (data: HealthData) => void;
}

export interface HealthData {
  age: number;
  bmi: number;
  bloodPressure: string;
  familyHistory: boolean;
  physicalActivity: number;
  smoking: boolean;
  cholesterol: string;
  stressLevel: number;
  waterIntake: number;
  diabetesHistory: boolean;
}

const steps = [
  { id: 1, title: "Basic Info", icon: Activity },
  { id: 2, title: "Heart Health", icon: Heart },
  { id: 3, title: "Lifestyle", icon: Droplets },
];

export const HealthForm = ({ onSubmit }: HealthFormProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<HealthData>({
    age: 30,
    bmi: 22,
    bloodPressure: "normal",
    familyHistory: false,
    physicalActivity: 3,
    smoking: false,
    cholesterol: "normal",
    stressLevel: 5,
    waterIntake: 6,
    diabetesHistory: false,
  });

  const updateField = <K extends keyof HealthData>(field: K, value: HealthData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Progress Steps */}
      <div className="flex justify-between mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          return (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <motion.div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : isCompleted
                      ? "bg-risk-low text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                  animate={{ scale: isActive ? 1.1 : 1 }}
                >
                  <Icon className="w-6 h-6" />
                </motion.div>
                <span
                  className={cn(
                    "mt-2 text-sm font-medium",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-16 md:w-24 h-1 mx-2 rounded-full transition-colors",
                    isCompleted ? "bg-risk-low" : "bg-muted"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Form Content */}
      <div className="glass-card rounded-3xl p-8">
        <AnimatePresence mode="wait">
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Tell us about yourself
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age" className="text-foreground font-medium">
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => updateField("age", parseInt(e.target.value) || 0)}
                    className="h-12 rounded-xl border-2 border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bmi" className="text-foreground font-medium">
                    BMI
                  </Label>
                  <Input
                    id="bmi"
                    type="number"
                    step="0.1"
                    value={formData.bmi}
                    onChange={(e) => updateField("bmi", parseFloat(e.target.value) || 0)}
                    className="h-12 rounded-xl border-2 border-border focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-foreground font-medium">Blood Pressure</Label>
                <RadioGroup
                  value={formData.bloodPressure}
                  onValueChange={(value) => updateField("bloodPressure", value)}
                  className="flex flex-wrap gap-3"
                >
                  {["low", "normal", "high"].map((option) => (
                    <Label
                      key={option}
                      className={cn(
                        "flex items-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all",
                        formData.bloodPressure === option
                          ? "border-primary bg-primary-muted"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value={option} />
                      <span className="capitalize font-medium">{option}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-foreground font-medium">
                  Family History of Diabetes/Heart Disease?
                </Label>
                <RadioGroup
                  value={formData.familyHistory ? "yes" : "no"}
                  onValueChange={(value) => updateField("familyHistory", value === "yes")}
                  className="flex gap-3"
                >
                  {["yes", "no"].map((option) => (
                    <Label
                      key={option}
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-xl border-2 cursor-pointer transition-all",
                        (formData.familyHistory ? "yes" : "no") === option
                          ? "border-primary bg-primary-muted"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value={option} />
                      <span className="capitalize font-medium">{option}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Heart & Lifestyle Factors
              </h3>

              <div className="space-y-3">
                <Label className="text-foreground font-medium">Cholesterol Level</Label>
                <RadioGroup
                  value={formData.cholesterol}
                  onValueChange={(value) => updateField("cholesterol", value)}
                  className="flex flex-wrap gap-3"
                >
                  {["low", "normal", "high"].map((option) => (
                    <Label
                      key={option}
                      className={cn(
                        "flex items-center gap-2 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all",
                        formData.cholesterol === option
                          ? "border-primary bg-primary-muted"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value={option} />
                      <span className="capitalize font-medium">{option}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-foreground font-medium">Do you smoke?</Label>
                <RadioGroup
                  value={formData.smoking ? "yes" : "no"}
                  onValueChange={(value) => updateField("smoking", value === "yes")}
                  className="flex gap-3"
                >
                  {["yes", "no"].map((option) => (
                    <Label
                      key={option}
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-xl border-2 cursor-pointer transition-all",
                        (formData.smoking ? "yes" : "no") === option
                          ? "border-primary bg-primary-muted"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value={option} />
                      <span className="capitalize font-medium">{option}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <Label className="text-foreground font-medium">
                  Stress Level: {formData.stressLevel}/10
                </Label>
                <Slider
                  value={[formData.stressLevel]}
                  onValueChange={([value]) => updateField("stressLevel", value)}
                  max={10}
                  min={1}
                  step={1}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Low stress</span>
                  <span>High stress</span>
                </div>
              </div>
            </motion.div>
          )}

          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Daily Habits
              </h3>

              <div className="space-y-4">
                <Label className="text-foreground font-medium">
                  Physical Activity: {formData.physicalActivity} days/week
                </Label>
                <Slider
                  value={[formData.physicalActivity]}
                  onValueChange={([value]) => updateField("physicalActivity", value)}
                  max={7}
                  min={0}
                  step={1}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Sedentary</span>
                  <span>Very Active</span>
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-foreground font-medium">
                  Water Intake: {formData.waterIntake} glasses/day
                </Label>
                <Slider
                  value={[formData.waterIntake]}
                  onValueChange={([value]) => updateField("waterIntake", value)}
                  max={12}
                  min={0}
                  step={1}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Low</span>
                  <span>Excellent</span>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-foreground font-medium">
                  History of Diabetes?
                </Label>
                <RadioGroup
                  value={formData.diabetesHistory ? "yes" : "no"}
                  onValueChange={(value) => updateField("diabetesHistory", value === "yes")}
                  className="flex gap-3"
                >
                  {["yes", "no"].map((option) => (
                    <Label
                      key={option}
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-xl border-2 cursor-pointer transition-all",
                        (formData.diabetesHistory ? "yes" : "no") === option
                          ? "border-primary bg-primary-muted"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value={option} />
                      <span className="capitalize font-medium">{option}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentStep < 3 ? (
            <Button onClick={nextStep} variant="hero" className="gap-2">
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} variant="hero" size="lg" className="gap-2">
              <Sparkles className="w-5 h-5" />
              Analyze My Risk
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
