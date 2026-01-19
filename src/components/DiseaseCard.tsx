import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { RiskGauge } from "./RiskGauge";

interface DiseaseCardProps {
  title: string;
  icon: LucideIcon;
  riskValue: number;
  recommendation: string;
  variant: "diabetes" | "heart" | "kidney";
  delay?: number;
}

export const DiseaseCard = ({
  title,
  icon: Icon,
  riskValue,
  recommendation,
  variant,
  delay = 0,
}: DiseaseCardProps) => {
  const variantClasses = {
    diabetes: {
      bg: "bg-disease-diabetes-bg",
      icon: "text-disease-diabetes",
      border: "border-disease-diabetes/20",
    },
    heart: {
      bg: "bg-disease-heart-bg",
      icon: "text-disease-heart",
      border: "border-disease-heart/20",
    },
    kidney: {
      bg: "bg-disease-kidney-bg",
      icon: "text-disease-kidney",
      border: "border-disease-kidney/20",
    },
  };

  const styles = variantClasses[variant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-card p-6 border-2",
        styles.border,
        "shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      )}
    >
      {/* Background accent */}
      <div
        className={cn(
          "absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2",
          styles.bg
        )}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={cn("p-3 rounded-2xl", styles.bg)}>
            <Icon className={cn("w-6 h-6", styles.icon)} />
          </div>
          <h3 className="text-xl font-bold text-foreground">{title}</h3>
        </div>

        {/* Risk Gauge */}
        <div className="flex justify-center my-6">
          <RiskGauge value={riskValue} size="lg" />
        </div>

        {/* Recommendation */}
        <div className="mt-4 p-4 rounded-2xl bg-muted/50">
          <p className="text-sm font-medium text-muted-foreground mb-1">Recommendation</p>
          <p className="text-foreground font-medium">{recommendation}</p>
        </div>
      </div>
    </motion.div>
  );
};
