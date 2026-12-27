import {
  BadgeCheck,
  Building2,
  Calculator,
  ClipboardList,
  Clock3,
  Factory,
  Fan,
  GraduationCap,
  HardHat,
  Headphones,
  Home,
  Hotel,
  Layers,
  Leaf,
  ReceiptText,
  Ruler,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  Store,
  ThermometerSnowflake,
  UtensilsCrossed,
  Warehouse,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  BadgeCheck,
  Building2,
  Calculator,
  ClipboardList,
  Clock3,
  Factory,
  Fan,
  GraduationCap,
  HardHat,
  Headphones,
  Home,
  Hotel,
  Layers,
  Leaf,
  ReceiptText,
  Ruler,
  ShieldCheck,
  Snowflake,
  Stethoscope,
  Store,
  ThermometerSnowflake,
  UtensilsCrossed,
  Warehouse,
  Wind,
  Wrench,
  Zap,
};

export function DynamicIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Snowflake;
  return <Icon className={className} aria-hidden="true" />;
}
