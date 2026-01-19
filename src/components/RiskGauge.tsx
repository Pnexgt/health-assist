import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RiskGaugeProps {
  value: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export const RiskGauge = ({ value, size = "md", showLabel = true, className }: RiskGaugeProps) => {
  const getRiskLevel = (val: number) => {
    if (val < 35) return { level: "Low", color: "risk-low", emoji: "😊" };
    if (val < 65) return { level: "Moderate", color: "risk-medium", emoji: "😐" };
    return { level: "High", color: "risk-high", emoji: "😟" };
  };

  const risk = getRiskLevel(value);

  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-32 h-32",
    lg: "w-40 h-40",
  };

  const strokeWidth = size === "sm" ? 8 : size === "md" ? 10 : 12;
  const radius = size === "sm" ? 36 : size === "md" ? 50 : 62;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      <div className={cn("relative", sizeClasses[size])}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
          {/* Background circle */}
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            className="stroke-muted"
          />
          {/* Progress circle */}
          <motion.circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className={cn(
              risk.color === "risk-low" && "stroke-risk-low",
              risk.color === "risk-medium" && "stroke-risk-medium",
              risk.color === "risk-high" && "stroke-risk-high"
            )}
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: dashOffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-3xl mb-1"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
          >
            {risk.emoji}
          </motion.span>
          <motion.span
            className="text-2xl font-bold text-foreground"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            {value}%
          </motion.span>
        </div>
      </div>
      {showLabel && (
        <motion.span
          className={cn(
            "mt-3 px-4 py-1.5 rounded-full text-sm font-bold",
            risk.color === "risk-low" && "bg-risk-low-bg text-risk-low",
            risk.color === "risk-medium" && "bg-risk-medium-bg text-risk-medium",
            risk.color === "risk-high" && "bg-risk-high-bg text-risk-high"
          )}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {risk.level} Risk
        </motion.span>
      )}
    </div>
  );
};
