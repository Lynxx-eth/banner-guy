import { Upload } from "lucide-react";

interface ImagePreviewProps {
  size: "1500x500" | "512x512";
  imageUrl?: string;
  onImageUpload?: (file: File) => void;
}

export default function ImagePreview({ size, imageUrl, onImageUpload }: ImagePreviewProps) {
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onImageUpload?.(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload?.(file);
    }
  };

  const aspectRatio = size === "1500x500" ? "aspect-[3/1]" : "aspect-square";

  return (
    <div
      className={`${aspectRatio} ${
        size === "512x512" ? "max-w-md mx-auto" : "max-w-full"
      } border-2 border-dashed border-border rounded-md overflow-hidden bg-card relative group hover-elevate`}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      data-testid="container-image-preview"
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt="Preview"
          className="w-full h-full object-cover"
          data-testid="img-preview"
        />
      ) : (
        <label className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileInput}
            data-testid="input-file-upload"
          />
          <Upload className="w-12 h-12 text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">
            Drop image here or click to upload
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Selected size: {size}
          </p>
        </label>
      )}
    </div>
  );
}
