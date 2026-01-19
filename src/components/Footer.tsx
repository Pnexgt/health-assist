import { Activity, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary text-primary-foreground">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-foreground">
              Health<span className="text-primary">Risk</span>
            </span>
          </div>

          {/* Disclaimer */}
          <p className="text-sm text-muted-foreground text-center max-w-md">
            This tool provides risk assessments only, not medical diagnoses. 
            Always consult a healthcare professional.
          </p>

          {/* Made with love */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-risk-high fill-risk-high" /> for better health
          </div>
        </div>
      </div>
    </footer>
  );
};
