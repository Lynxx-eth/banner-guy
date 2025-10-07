import { useState } from "react";
import ImageThumbnailStrip from "../ImageThumbnailStrip";

export default function ImageThumbnailStripExample() {
  const [active, setActive] = useState(0);
  const images = [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200",
    "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=200",
    "https://images.unsplash.com/photo-1635405074683-96d6921a2a68?w=200",
  ];

  return (
    <div className="p-8">
      <ImageThumbnailStrip images={images} activeIndex={active} onSelect={setActive} />
    </div>
  );
}
