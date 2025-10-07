import { useState } from "react";
import SizeSelector from "../SizeSelector";

export default function SizeSelectorExample() {
  const [size, setSize] = useState<"1500x500" | "512x512">("1500x500");

  return (
    <div className="p-8">
      <SizeSelector selectedSize={size} onSizeChange={setSize} />
      <p className="mt-4 text-sm text-muted-foreground">Selected: {size}</p>
    </div>
  );
}
