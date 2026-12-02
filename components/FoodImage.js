"use client";

import { useState } from "react";

const fallbackImage = "/function-feast.jpg";

export default function FoodImage({ src, alt, ...props }) {
  const [failedSrc, setFailedSrc] = useState("");
  const imageSrc = failedSrc === src ? fallbackImage : src;

  return (
    <img
      {...props}
      src={imageSrc}
      alt={alt}
      loading={props.loading || "lazy"}
      decoding="async"
      onError={() => {
        if (imageSrc !== fallbackImage) setFailedSrc(src);
      }}
    />
  );
}
