import { motion } from "framer-motion";
import { Activity, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: "How It Works", path: "/how-it-works" },
    { label: "Diseases", path: "/diseases" },
    { label: "About", path: "/about" }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50"
    >
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-lg" />
                <div className="relative p-2.5 rounded-2xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                  <Activity className="w-6 h-6" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground leading-none">
                  Health<span className="text-primary">Risk</span>
                </span>
                <span className="text-2xs text-muted-foreground">AI Predictor</span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200",
                  isActive(item.path)
                    ? "text-primary bg-primary-muted"
                    : "text-muted-foreground hover:text-primary hover:bg-primary-muted"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="w-px h-8 bg-border mx-2" />
            <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-11 w-11"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: mobileMenuOpen ? "auto" : 0, opacity: mobileMenuOpen ? 1 : 0 }}
          className={cn("overflow-hidden md:hidden", !mobileMenuOpen && "pointer-events-none")}
        >
          <nav className="flex flex-col gap-1 pt-4 pb-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 text-base font-medium rounded-xl transition-all",
                  isActive(item.path)
                    ? "text-primary bg-primary-muted"
                    : "text-muted-foreground hover:text-primary hover:bg-primary-muted"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </motion.div>
      </div>
    </motion.header>
  );
};
