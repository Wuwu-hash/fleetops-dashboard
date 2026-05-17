import { icons, type IconName } from "../lib/icons";

type AppIconProps = {
  name: IconName;
  size?: number;
  alt?: string;
  className?: string;
};

export function AppIcon({
  name,
  size = 16,
  alt = "",
  className
}: AppIconProps) {
  return (
    <img
      src={icons[name]}
      alt={alt}
      width={size}
      height={size}
      className={`app-icon${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size }}
    />
  );
}
