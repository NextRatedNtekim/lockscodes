"use client";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

/** Image that shows a shimmer skeleton until it has loaded, then fades in. */
export function SafeImage({
  src, alt, sizes, className, priority,
}: { src: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="absolute inset-0">
      {!loaded && <div aria-hidden className="skeleton absolute inset-0" />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={cn("object-cover object-top transition-[opacity,transform] duration-700", loaded ? "opacity-100" : "opacity-0", className)}
      />
    </div>
  );
}
