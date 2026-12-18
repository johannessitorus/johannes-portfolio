import { useState } from "react";

export default function PreviewImage({ src, alt, highPriority = false }) {
  const [status, setStatus] = useState("loading");

  return (
    <div className="relative aspect-[4/3] w-full bg-background">
      <p role="status" className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-accent">
        {status === "loading" && "Loading preview…"}
        {status === "error" && "This preview could not load."}
      </p>
      {status !== "error" && (
        <img
          src={src}
          alt={alt}
          fetchPriority={highPriority ? "high" : undefined}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
    </div>
  );
}
