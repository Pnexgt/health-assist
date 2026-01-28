import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Globe, Shield, Database, Sparkles, Users, Home } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
    const features = [
        {
            icon: Sparkles,
            title: "AI-Powered",
            description: "Advanced machine learning algorithms for accurate predictions"
        },
        {
            icon: Shield,
            title: "Privacy First",
            description: "Your health data is secure and never shared with third parties"
        },
        {
            icon: Database,
            title: "Evidence-Based",
            description: "Trained on comprehensive medical datasets and research"
        },
        {
            icon: Users,
            title: "User-Friendly",
            description: "Simple interface designed for everyone to use easily"
        }
    ];

    return (
        <div className="min-h-screen">
            <Header />

            <main className="pt-28 pb-20 px-6">
                <div className="container mx-auto max-w-4xl">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                            About <span className="text-primary">HealthRisk</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Empowering individuals with AI-driven health insights for better preventive care
                            and early disease detection.
                        </p>
                    </motion.div>

                    {/* Mission Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-8 rounded-2xl border border-border/50 mb-8"
                    >
                        <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            At HealthRisk, we believe that everyone deserves access to advanced health assessment
                            tools. Our mission is to democratize healthcare by providing AI-powered risk assessments
                            that help people make informed decisions about their health.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            We leverage cutting-edge machine learning technology to analyze health indicators and
                            provide personalized risk assessments for various diseases, enabling early detection
                            and proactive health management.
                        </p>
                    </motion.div>

                    {/* Features Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
                    >
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="glass-card p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300"
                            >
                                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4">
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Technology Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-8 rounded-2xl border border-border/50 mb-8"
                    >
                        <h2 className="text-2xl font-bold text-foreground mb-4">The Technology</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            Our platform is built using state-of-the-art technologies:
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                <span className="text-muted-foreground">
                                    <strong className="text-foreground">Machine Learning:</strong> Random Forest, XGBoost,
                                    and Neural Networks for accurate disease prediction
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                <span className="text-muted-foreground">
                                    <strong className="text-foreground">Data Science:</strong> Trained on comprehensive
                                    medical datasets with thousands of patient records
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                <span className="text-muted-foreground">
                                    <strong className="text-foreground">Modern Web Stack:</strong> React, TypeScript,
                                    and Python Flask for a seamless user experience
                                </span>
                            </li>
                        </ul>
                    </motion.div>

                    {/* Disclaimer */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card p-6 rounded-2xl border border-amber-500/50 bg-amber-500/5 mb-8"
                    >
                        <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-amber-500" />
                            Important Disclaimer
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            HealthRisk is an educational and informational tool designed to provide health insights
                            based on AI analysis. It is not a substitute for professional medical advice, diagnosis,
                            or treatment. Always seek the advice of your physician or other qualified health provider
                            with any questions you may have regarding a medical condition.
                        </p>
                    </motion.div>

                    {/* Contact Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-8 rounded-2xl border border-border/50 text-center"
                    >
                        <h2 className="text-2xl font-bold text-foreground mb-4">Get In Touch</h2>
                        <p className="text-muted-foreground mb-6">
                            Have questions or feedback? We'd love to hear from you!
                        </p>
                        <div className="flex items-center justify-center gap-4 flex-wrap">
                            <a
                                href="mailto:contact@healthrisk.ai"
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                                <span className="text-sm font-medium">Email Us</span>
                            </a>
                            <a
                                href="#"
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                                <Github className="w-4 h-4" />
                                <span className="text-sm font-medium">GitHub</span>
                            </a>
                            <a
                                href="#"
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                                <Linkedin className="w-4 h-4" />
                                <span className="text-sm font-medium">LinkedIn</span>
                            </a>
                        </div>
                    </motion.div>

                    {/* Return to Home Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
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

export default About;
