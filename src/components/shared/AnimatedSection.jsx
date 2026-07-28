import React from "react";
import { useScrollObserver } from "@/hooks/useScrollObserver";
import { cn } from "@/lib/utils";

/**
 * AnimatedSection wrapper that triggers smooth entrance animations
 * when entering the viewport using IntersectionObserver.
 * 
 * Variants: "slide-up", "slide-left", "slide-right", "fade-in", "zoom-in"
 */
export function AnimatedSection({
  children,
  className = "",
  variant = "slide-up",
  delay = 0,
  threshold = 0.1,
  once = true,
  as: Component = "div",
  ...props
}) {
  const { containerRef, isVisible } = useScrollObserver({ threshold, once });

  const getVariantStyles = () => {
    switch (variant) {
      case "slide-up":
        return isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-10 scale-[0.98]";
      case "slide-left":
        return isVisible
          ? "opacity-100 translate-x-0"
          : "opacity-0 translate-x-12";
      case "slide-right":
        return isVisible
          ? "opacity-100 translate-x-0"
          : "opacity-0 -translate-x-12";
      case "zoom-in":
        return isVisible
          ? "opacity-100 scale-100"
          : "opacity-0 scale-90";
      case "fade-in":
      default:
        return isVisible ? "opacity-100" : "opacity-0";
    }
  };

  return (
    <Component
      ref={containerRef}
      className={cn(
        "transition-all duration-700 ease-out will-change-transform",
        getVariantStyles(),
        className
      )}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
