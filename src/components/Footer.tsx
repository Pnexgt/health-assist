import { Activity, Heart, Sparkles } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12 mt-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-foreground">
              Health<span className="text-primary">Risk</span>
            </span>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-primary" /> AI-Powered
            </span>
            <span className="flex items-center gap-1">
              🔒 Private & Secure
            </span>
            <span className="flex items-center gap-1">
              🌍 For Everyone
            </span>
          </div>

          {/* Made with love */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-risk-high fill-risk-high" /> for better health
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto">
            This tool provides health risk assessments only, not medical diagnoses. 
            The information is for educational purposes only. Always consult a qualified 
            healthcare professional for medical advice and treatment.
          </p>
        </div>
      </div>
    </footer>
  );
};
