import React from "react";

export function ShimmerButton({
  children,
  className = "",
  shimmerColor = "#10b981",
  shimmerSize = "0.1em",
  borderRadius = "100px",
  shimmerDuration = "2.5s",
  background = "#123324",
  onClick,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        "--shimmer-color": shimmerColor,
        "--radius": borderRadius,
        "--speed": shimmerDuration,
        "--cut": shimmerSize,
        "--bg": background,
      }}
      className={`group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden font-black text-white transition-all duration-300 active:scale-95 hover:scale-105 border border-white/20 shadow-xl ${className}`}
      {...props}
    >
      {/* Shimmering beam effect */}
      <div className="absolute inset-0 -z-10 animate-shimmer bg-[linear-gradient(110deg,transparent,45%,var(--shimmer-color),55%,transparent)] bg-[length:200%_100%]"></div>
      
      {/* Content Container */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}

export default ShimmerButton;
