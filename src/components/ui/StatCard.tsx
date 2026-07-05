import type { ReactNode } from "react";
import Card from "./Card";
import "./StatCard.css";

interface StatCardProps {
  icon: ReactNode;
  value: string | number;
  label: string;
  subtitle: string;
  accent?: "primary" | "accent" | "success" | "warning";
}

const StatCard = ({
  icon,
  value,
  label,
  subtitle,
  accent = "primary",
}: StatCardProps) => {
  return (
    <Card hover className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__icon">{icon}</div>
      <div className="stat-card__content">
        <p className="stat-card__label">{label}</p>
        <p className="stat-card__value">{value}</p>
        <p className="stat-card__subtitle">{subtitle}</p>
      </div>
    </Card>
  );
};

export default StatCard;
