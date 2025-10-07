import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function PromptInput({
  value,
  onChange,
  placeholder = "Describe the image you want to generate...",
}: PromptInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="prompt" className="text-sm font-medium">
        Prompt
      </Label>
      <Textarea
        id="prompt"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-24 resize-none"
        data-testid="input-prompt"
      />
      <div className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">
          Be specific for better results
        </p>
        <p className="text-xs text-muted-foreground" data-testid="text-char-count">
          {value.length} characters
        </p>
      </div>
    </div>
  );
}
