interface IconProps {
  name: string;
  className?: string;
}

/**
 * Thin wrapper around the Material Symbols Outlined ligature font.
 * Usage: <Icon name="code" className="text-primary" />
 */
export default function Icon({ name, className = "" }: IconProps) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}
