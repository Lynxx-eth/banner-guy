import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

interface ProviderCardProps {
  name: string;
  provider: "gemini" | "openai" | "custom";
  icon: React.ReactNode;
  keyStatus: "server" | "user" | "missing";
  isActive: boolean;
  onSelect: () => void;
}

export default function ProviderCard({
  name,
  provider,
  icon,
  keyStatus,
  isActive,
  onSelect,
}: ProviderCardProps) {
  const getStatusColor = () => {
    if (keyStatus === "server") return "text-chart-3";
    if (keyStatus === "user") return "text-chart-4";
    return "text-muted-foreground";
  };

  const getStatusText = () => {
    if (keyStatus === "server") return "Server Key";
    if (keyStatus === "user") return "Your Key";
    return "No Key";
  };

  return (
    <Card
      className={`relative p-4 cursor-pointer transition-all hover-elevate ${
        isActive ? "ring-2 ring-primary shadow-lg" : ""
      }`}
      onClick={onSelect}
      data-testid={`card-provider-${provider}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{icon}</div>
          <div>
            <h3 className="font-semibold text-base" data-testid={`text-provider-${provider}`}>
              {name}
            </h3>
            <p className={`text-xs ${getStatusColor()}`} data-testid={`text-status-${provider}`}>
              {getStatusText()}
            </p>
          </div>
        </div>
        {isActive && (
          <CheckCircle2 className="w-5 h-5 text-primary" data-testid={`icon-active-${provider}`} />
        )}
      </div>
    </Card>
  );
}
