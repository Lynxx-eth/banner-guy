import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

interface GenerationStatusProps {
  isGenerating: boolean;
  provider?: string;
  progress?: number;
}

export default function GenerationStatus({
  isGenerating,
  provider = "AI",
  progress = 0,
}: GenerationStatusProps) {
  if (!isGenerating) return null;

  return (
    <div className="space-y-3 p-4 bg-card rounded-md border" data-testid="container-generation-status">
      <div className="flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-primary" />
        <p className="text-sm font-medium" data-testid="text-status-message">
          Generating with {provider}...
        </p>
      </div>
      <Progress value={progress} className="h-2" data-testid="progress-generation" />
      <p className="text-xs text-muted-foreground">
        This may take a few moments
      </p>
    </div>
  );
}
