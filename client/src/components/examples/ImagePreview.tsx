import { useState } from "react";
import ImagePreview from "../ImagePreview";

export default function ImagePreviewExample() {
  const [size, setSize] = useState<"1500x500" | "512x512">("1500x500");
  const [image, setImage] = useState<string>();

  const handleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-8 space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => setSize("1500x500")}
          className="px-3 py-1 text-sm border rounded"
        >
          Banner
        </button>
        <button
          onClick={() => setSize("512x512")}
          className="px-3 py-1 text-sm border rounded"
        >
          Square
        </button>
      </div>
      <ImagePreview size={size} imageUrl={image} onImageUpload={handleUpload} />
    </div>
  );
}
