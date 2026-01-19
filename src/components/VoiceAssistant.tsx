import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Volume2, VolumeX, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoiceAssistant } from "@/hooks/useVoiceAssistant";
import { cn } from "@/lib/utils";

interface VoiceAssistantProps {
  onTranscript?: (text: string) => void;
  welcomeMessage?: string;
  className?: string;
}

export const VoiceAssistant = ({ 
  onTranscript, 
  welcomeMessage,
  className 
}: VoiceAssistantProps) => {
  const {
    isListening,
    isSpeaking,
    transcript,
    isSupported,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  } = useVoiceAssistant();

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
      if (transcript && onTranscript) {
        onTranscript(transcript);
      }
    } else {
      startListening();
    }
  };

  const handleSpeakWelcome = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else if (welcomeMessage) {
      speak(welcomeMessage);
    }
  };

  if (!isSupported) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn("flex items-center gap-3", className)}
    >
      {/* Voice Input Button */}
      <motion.div className="relative">
        {isListening && (
          <>
            <motion.div
              className="absolute inset-0 rounded-full bg-voice/30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 rounded-full bg-voice/20"
              animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            />
          </>
        )}
        <Button
          onClick={handleMicClick}
          size="icon"
          className={cn(
            "relative z-10 h-14 w-14 rounded-full transition-all duration-300",
            isListening 
              ? "bg-voice text-voice-foreground voice-listening shadow-lg" 
              : "bg-voice-bg text-voice hover:bg-voice hover:text-primary-foreground"
          )}
        >
          {isListening ? (
            <MicOff className="h-6 w-6" />
          ) : (
            <Mic className="h-6 w-6" />
          )}
        </Button>
      </motion.div>

      {/* Speaker Button */}
      {welcomeMessage && (
        <Button
          onClick={handleSpeakWelcome}
          size="icon"
          className={cn(
            "h-12 w-12 rounded-full transition-all duration-300",
            isSpeaking
              ? "bg-accent text-accent-foreground voice-pulse"
              : "bg-accent-muted text-accent hover:bg-accent hover:text-accent-foreground"
          )}
        >
          {isSpeaking ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </Button>
      )}

      {/* Transcript Display */}
      <AnimatePresence>
        {(isListening || transcript) && (
          <motion.div
            initial={{ opacity: 0, x: -10, width: 0 }}
            animate={{ opacity: 1, x: 0, width: "auto" }}
            exit={{ opacity: 0, x: -10, width: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-card border border-border shadow-sm">
              <Sparkles className="h-4 w-4 text-voice shrink-0" />
              <span className="text-sm font-medium text-foreground truncate max-w-[200px]">
                {isListening && !transcript ? "Listening..." : transcript || ""}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
