interface ImageThumbnailStripProps {
  images: string[];
  activeIndex?: number;
  onSelect?: (index: number) => void;
}

export default function ImageThumbnailStrip({
  images,
  activeIndex = 0,
  onSelect,
}: ImageThumbnailStripProps) {
  if (images.length === 0) return null;

  return (
    <div className="flex gap-2 overflow-x-auto pb-2" data-testid="container-thumbnail-strip">
      {images.map((img, idx) => (
        <button
          key={idx}
          onClick={() => onSelect?.(idx)}
          className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all hover-elevate ${
            activeIndex === idx ? "border-primary ring-2 ring-primary" : "border-border"
          }`}
          data-testid={`button-thumbnail-${idx}`}
        >
          <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
        </button>
      ))}
    </div>
  );
}
