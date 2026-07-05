import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  padding?: "sm" | "md" | "lg";
}

const Card = ({
  children,
  hover = false,
  padding = "md",
  className = "",
  ...props
}: CardProps) => {
  return (
    <div
      className={`card card--${padding} ${hover ? "card--hover" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
