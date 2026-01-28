import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { VoiceAssistant } from "./VoiceAssistant";
import {
  Shield,
  Activity,
  Heart,
  Sparkles,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  const features = [
    { icon: Shield, text: "100% Private", desc: "Your data stays with you" },
    { icon: Activity, text: "AI-Powered", desc: "Smart risk analysis" },
    { icon: Heart, text: "20+ Conditions", desc: "Multi-disease screening" },
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Users Assessed" },
    { icon: Clock, value: "2 min", label: "Quick Assessment" },
    { icon: CheckCircle2, value: "95%", label: "Accuracy Rate" },
  ];

  const welcomeMessage = "Welcome to Health Risk Predictor! I can help you assess your risk across 20+ health conditions including cardiovascular, respiratory, neurological, metabolic, and digestive diseases. Click the microphone button to speak, or use the form below. Let's get started with your comprehensive health assessment!";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Healthcare background"
          className="w-full h-full object-cover opacity-15 dark:opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Animated Decorative Elements */}
      <motion.div
        className="absolute top-32 left-[10%] w-24 h-24 rounded-3xl bg-primary/10 blur-2xl"
        animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 right-[15%] w-32 h-32 rounded-full bg-accent/15 blur-2xl"
        animate={{ y: [0, 25, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-[5%] w-16 h-16 rounded-2xl bg-voice/10 blur-xl"
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          {/* Voice Assistant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-8"
          >
            <VoiceAssistant welcomeMessage={welcomeMessage} />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-muted to-accent-muted border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">AI-Powered Health Assessment</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              <span className="text-foreground">Know Your Health</span>
              <br />
              <span className="gradient-text">Risk Early</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed px-4"
          >
            Simple health questions, instant AI analysis. Comprehensive screening for{" "}
            <span className="text-disease-diabetes font-semibold">diabetes</span>,{" "}
            <span className="text-disease-heart font-semibold">cardiovascular</span>,{" "}
            <span className="text-disease-kidney font-semibold">respiratory</span>,{" "}
            <span className="text-primary font-semibold">neurological</span>, and many more.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center mb-12"
          >
            <Button
              onClick={onGetStarted}
              variant="hero"
              size="xl"
              className="gap-3 text-lg group"
            >
              <Activity className="w-6 h-6" />
              Start Free Assessment
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl glass-card cursor-default"
                >
                  <div className="p-2 rounded-xl bg-primary-muted">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">{feature.text}</p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-3 gap-4 md:gap-8 max-w-lg mx-auto"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-2">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-2xl md:text-3xl font-bold gradient-accent-text">{stat.value}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-7 h-12 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2.5"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5], height: [8, 16, 8] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};
