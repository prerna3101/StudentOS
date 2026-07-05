import "./Badge.css";

type BadgeVariant = "success" | "warning" | "danger" | "primary" | "neutral";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const Badge = ({ children, variant = "neutral" }: BadgeProps) => {
  return <span className={`badge badge--${variant}`}>{children}</span>;
};

export default Badge;
