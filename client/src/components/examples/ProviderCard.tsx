import ProviderCard from "../ProviderCard";
import { Sparkles, Image, Key } from "lucide-react";

export default function ProviderCardExample() {
  return (
    <div className="space-y-4 p-8">
      <ProviderCard
        name="Google Gemini"
        provider="gemini"
        icon={<Sparkles className="w-6 h-6 text-chart-1" />}
        keyStatus="server"
        isActive={true}
        onSelect={() => console.log("Gemini selected")}
      />
      <ProviderCard
        name="OpenAI"
        provider="openai"
        icon={<Image className="w-6 h-6 text-chart-3" />}
        keyStatus="missing"
        isActive={false}
        onSelect={() => console.log("OpenAI selected")}
      />
      <ProviderCard
        name="Use My Own API Key"
        provider="custom"
        icon={<Key className="w-6 h-6 text-chart-4" />}
        keyStatus="user"
        isActive={false}
        onSelect={() => console.log("Custom selected")}
      />
    </div>
  );
}
