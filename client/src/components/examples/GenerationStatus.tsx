import { useState, useEffect } from "react";
import GenerationStatus from "../GenerationStatus";
import { Button } from "@/components/ui/button";

export default function GenerationStatusExample() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isGenerating) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsGenerating(false);
            return 0;
          }
          return prev + 10;
        });
      }, 300);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

  return (
    <div className="p-8 space-y-4">
      <Button onClick={() => setIsGenerating(true)}>Start Generation</Button>
      <GenerationStatus
        isGenerating={isGenerating}
        provider="Google Gemini"
        progress={progress}
      />
    </div>
  );
}
