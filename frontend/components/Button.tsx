"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

const variantClasses = {
  primary:
    "bg-gradient-to-r from-accent-primary to-accent-secondary text-background font-semibold hover:shadow-lg",
  secondary:
    "bg-background-secondary text-foreground border border-accent-primary hover:bg-background-tertiary",
  outline:
    "border border-accent-primary text-accent-primary hover:bg-surface-glass",
};

const sizeClasses = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-8 py-3.5 text-lg",
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`rounded-lg font-medium transition-all duration-300 ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
    >
      {children}
    </button>
  );
}
