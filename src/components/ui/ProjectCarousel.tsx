import { useState } from "react";

interface ProjectCarousel {
  images: string[];
  title: string;
}

export default function ProjectCarousel({ images, title }: ProjectCarousel) {
  const [index, setIndex] = useState(0);


  return (
    <div className="flex mx-auto relative w-full h-auto overflow-hidden rounded-xl justify-center border border-blue-800">
      {/* IMAGE TRACK */}

      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${title} screenshot ${i + 1}`}
            loading="lazy"
            className="w-full flex-shrink-0 object-cover aspect-video max-h-[300px]"
          />
        ))}
      </div>

      {/* DOT INDICATORS */}

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show screenshot ${i + 1}`}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className={`h-3 w-3 rounded-full transition
            ${index === i ? "bg-blue-500" : "bg-white/80"}`}
          />
        ))}
      </div>
    </div>
  );
}
