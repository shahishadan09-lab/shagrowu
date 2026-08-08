export type CardVariant = "project" | "service" | "testimonial";

export interface CardMedia {
  src: string;
  alt: string; // required, not optional — accessibility baseline, not a nice-to-have
  width: number;
  height: number;
}

export interface CardProps {
  variant: CardVariant;
  title: string;
  description?: string;
  href: string;
  media?: CardMedia;
  tags?: string[];
  metric?: { label: string; value: string };
}

export interface FilterState {
  industry?: string[];
  capability?: string[];
}

import type { HTMLMotionProps } from "framer-motion";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}
