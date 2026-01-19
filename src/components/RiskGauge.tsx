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
    if (val < 35) return { level: "Low", color: "risk-low" };
    if (val < 65) return { level: "Medium", color: "risk-medium" };
    return { level: "High", color: "risk-high" };
  };

  const risk = getRiskLevel(value);

  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-28 h-28",
    lg: "w-36 h-36",
  };

  const strokeWidth = size === "sm" ? 6 : size === "md" ? 8 : 10;
  const radius = size === "sm" ? 32 : size === "md" ? 46 : 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      <div className={cn("relative", sizeClasses[size])}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          {/* Background circle */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            strokeWidth={strokeWidth}
            className="stroke-muted"
          />
          {/* Progress circle */}
          <motion.circle
            cx="64"
            cy="64"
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
            "mt-2 px-3 py-1 rounded-full text-sm font-semibold",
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
