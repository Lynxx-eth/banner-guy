import { Button } from "@/components/ui/button";
import { RectangleHorizontal, Square } from "lucide-react";

interface SizeSelectorProps {
  selectedSize: "1500x500" | "512x512";
  onSizeChange: (size: "1500x500" | "512x512") => void;
}

export default function SizeSelector({ selectedSize, onSizeChange }: SizeSelectorProps) {
  return (
    <div className="flex gap-2" data-testid="container-size-selector">
      <Button
        variant={selectedSize === "1500x500" ? "default" : "outline"}
        className="flex-1"
        onClick={() => onSizeChange("1500x500")}
        data-testid="button-size-banner"
      >
        <RectangleHorizontal className="w-4 h-4 mr-2" />
        1500×500 Banner
      </Button>
      <Button
        variant={selectedSize === "512x512" ? "default" : "outline"}
        className="flex-1"
        onClick={() => onSizeChange("512x512")}
        data-testid="button-size-square"
      >
        <Square className="w-4 h-4 mr-2" />
        512×512 Square
      </Button>
    </div>
  );
}
