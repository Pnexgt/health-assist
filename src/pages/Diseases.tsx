import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Brain, Bone, Cigarette, Droplet, Stethoscope, Activity, Pill, LucideIcon, Home } from "lucide-react";
import { Link } from "react-router-dom";

interface DiseaseInfoProps {
    icon: LucideIcon;
    name: string;
    description: string;
    riskFactors: string[];
    color: string;
}

const DiseaseInfoCard = ({ icon: Icon, name, description, riskFactors, color }: DiseaseInfoProps) => (
    <motion.div
        whileHover={{ y: -4 }}
        className="glass-card p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 h-full"
    >
        <div className="relative mb-4">
            <div className={`absolute inset-0 bg-gradient-to-br ${color} rounded-2xl blur-lg opacity-20`} />
            <div className={`relative p-3 rounded-2xl bg-gradient-to-br ${color} text-white w-fit`}>
                <Icon className="w-6 h-6" />
            </div>
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">{description}</p>
        <div className="space-y-2">
            <p className="text-xs font-semibold text-foreground">Key Risk Factors:</p>
            <div className="flex flex-wrap gap-2">
                {riskFactors.map((factor, idx) => (
                    <span
                        key={idx}
                        className="text-xs px-2 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20"
                    >
                        {factor}
                    </span>
                ))}
            </div>
        </div>
    </motion.div>
);

const Diseases = () => {
    const diseases: DiseaseInfoProps[] = [
        {
            icon: Heart,
            name: "Cardiovascular Diseases",
            description: "Heart disease, stroke, and hypertension risk assessment based on blood pressure, cholesterol, and lifestyle factors.",
            riskFactors: ["High BP", "High Cholesterol", "Age > 45", "Smoking"],
            color: "from-red-500 to-pink-500"
        },
        {
            icon: Droplet,
            name: "Diabetes",
            description: "Type 2 diabetes risk evaluation considering glucose levels, BMI, family history, and metabolic indicators.",
            riskFactors: ["High Blood Sugar", "Obesity", "Family History", "Sedentary"],
            color: "from-blue-500 to-cyan-500"
        },
        {
            icon: Cigarette,
            name: "Respiratory Diseases",
            description: "Asthma, COPD, and chronic bronchitis prediction based on breathing difficulty and environmental factors.",
            riskFactors: ["Difficulty Breathing", "Smoking", "Chronic Cough"],
            color: "from-purple-500 to-indigo-500"
        },
        {
            icon: Brain,
            name: "Neurological Disorders",
            description: "Assessment for conditions like Alzheimer's, Parkinson's, and Multiple Sclerosis.",
            riskFactors: ["Age > 60", "Family History", "Fatigue"],
            color: "from-orange-500 to-amber-500"
        },
        {
            icon: Activity,
            name: "Infectious Diseases",
            description: "Risk evaluation for influenza, pneumonia, and other common infectious conditions.",
            riskFactors: ["Fever", "Cough", "Fatigue", "Weak Immunity"],
            color: "from-green-500 to-emerald-500"
        },
        {
            icon: Bone,
            name: "Musculoskeletal Disorders",
            description: "Arthritis, osteoporosis, and joint-related condition risk assessment.",
            riskFactors: ["Age > 50", "Joint Pain", "Low Bone Density"],
            color: "from-yellow-500 to-orange-500"
        },
        {
            icon: Stethoscope,
            name: "Gastrointestinal Diseases",
            description: "Digestive system disorders including gastroenteritis, ulcers, and inflammatory bowel disease.",
            riskFactors: ["Abdominal Pain", "Digestive Issues", "Poor Diet"],
            color: "from-teal-500 to-cyan-500"
        },
        {
            icon: Pill,
            name: "Endocrine Disorders",
            description: "Thyroid conditions, hormonal imbalances, and metabolic syndrome assessment.",
            riskFactors: ["Fatigue", "Weight Changes", "Thyroid Issues"],
            color: "from-pink-500 to-rose-500"
        }
    ];

    return (
        <div className="min-h-screen">
            <Header />

            <main className="pt-28 pb-20 px-6">
                <div className="container mx-auto max-w-7xl">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            Disease Risk <span className="text-primary">Assessment</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            Our AI platform can assess your risk for a wide range of diseases and health conditions.
                            Get personalized insights and early warning signs to take proactive steps for your health.
                        </p>
                    </motion.div>

                    {/* Disease Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {diseases.map((disease, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <DiseaseInfoCard {...disease} />
                            </motion.div>
                        ))}
                    </div>

                    {/* Info Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-16 glass-card p-8 rounded-2xl border border-border/50"
                    >
                        <h2 className="text-2xl font-bold text-foreground mb-4">
                            Comprehensive Health Coverage
                        </h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            Our machine learning model has been trained on extensive medical datasets containing information
                            about various diseases, symptoms, and patient profiles. The system analyzes multiple health
                            indicators to provide accurate risk assessments.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            <strong className="text-foreground">Note:</strong> This tool is designed for educational and
                            informational purposes. It should not replace professional medical advice, diagnosis, or treatment.
                            Always consult with qualified healthcare providers for medical concerns.
                        </p>
                    </motion.div>

                    {/* Return to Home Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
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

export default Diseases;
