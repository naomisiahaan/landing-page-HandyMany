
/**
 * Semua ikon SVG inline. Dekoratif: aria-hidden dan focusable="false".
 * @param {{ children: React.ReactNode, className?: string }} props
 */
function Icon({ children, className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}

export function AirConditionerIcon() {
  return (
    <Icon>
      <rect x="3" y="5" width="18" height="8" rx="2" />
      <path d="M7 9h10" />
      <path d="M8 16c0 1.6-1 2.6-1 4" />
      <path d="M12 16c0 1.6-1 2.6-1 4" />
      <path d="M16 16c0 1.6-1 2.6-1 4" />
    </Icon>
  );
}

export function BoltIcon() {
  return (
    <Icon>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </Icon>
  );
}

export function DropIcon() {
  return (
    <Icon>
      <path d="M12 3s6 6.6 6 10.5a6 6 0 0 1-12 0C6 9.6 12 3 12 3Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </Icon>
  );
}

export function SparkleIcon() {
  return (
    <Icon>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="m19 15 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
    </Icon>
  );
}

export function PaintRollerIcon() {
  return (
    <Icon>
      <rect x="3" y="4" width="13" height="6" rx="1.5" />
      <path d="M16 7h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-6a1 1 0 0 0-1 1v1" />
      <rect x="10" y="15" width="4" height="6" rx="1" />
    </Icon>
  );
}

export function PlugIcon() {
  return (
    <Icon>
      <path d="M9 3v4" />
      <path d="M15 3v4" />
      <path d="M7 7h10v4a5 5 0 0 1-10 0V7Z" />
      <path d="M12 16v5" />
    </Icon>
  );
}

export function HouseIcon() {
  return (
    <Icon>
      <path d="m3 11 9-7 9 7" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M10 20v-6h4v6" />
    </Icon>
  );
}

export function WrenchIcon() {
  return (
    <Icon>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </Icon>
  );
}

export function SearchIcon() {
  return (
    <Icon>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Icon>
  );
}

export function CalendarClockIcon() {
  return (
    <Icon>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M3 10h18" />
      <path d="M12 13v3l2 1.5" />
    </Icon>
  );
}

export function CashIcon() {
  return (
    <Icon>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 10v4" />
      <path d="M18 10v4" />
    </Icon>
  );
}

export function CheckIcon() {
  return (
    <Icon>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}

export function CheckCircleIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </Icon>
  );
}

export function MenuIcon() {
  return (
    <Icon>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Icon>
  );
}

export function CloseIcon() {
  return (
    <Icon>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Icon>
  );
}

export function ChevronDownIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

export function ChevronLeftIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="m15 18-6-6 6-6" />
    </Icon>
  );
}

export function ChevronRightIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="m9 18 6-6-6-6" />
    </Icon>
  );
}

export function UserFormIcon() {
  return (
    <Icon>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="M6.5 15a3 3 0 0 1 5 0" />
      <path d="M14 8h3" />
      <path d="M14 12h3" />
      <path d="M7 17h10" />
    </Icon>
  );
}

export function ChecklistIcon() {
  return (
    <Icon>
      <path d="m4 7 1.5 1.5L8 6" />
      <path d="M11 7h9" />
      <path d="m4 12 1.5 1.5L8 11" />
      <path d="M11 12h9" />
      <path d="m4 17 1.5 1.5L8 16" />
      <path d="M11 17h9" />
    </Icon>
  );
}

export function ShieldCheckIcon() {
  return (
    <Icon>
      <path d="M12 3 5 6v5c0 4.4 2.9 8 7 10 4.1-2 7-5.6 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  );
}

export function MessageIcon() {
  return (
    <Icon>
      <path d="M4 5h16v11H9l-5 4V5Z" />
      <path d="M8 9h8" />
      <path d="M8 12h5" />
    </Icon>
  );
}

export function MapPinIcon() {
  return (
    <Icon>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Icon>
  );
}

export function PhoneIcon() {
  return (
    <Icon>
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </Icon>
  );
}

export function ReceiptIcon() {
  return (
    <Icon>
      <path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5-2 1.5V3Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h3" />
    </Icon>
  );
}

export function DownloadIcon() {
  return (
    <Icon>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 18v3h16v-3" />
    </Icon>
  );
}

/** @type {Record<string, () => React.ReactElement>} */
export const SERVICE_ICONS = {
  ac: AirConditionerIcon,
  listrik: BoltIcon,
  ledeng: DropIcon,
  kebersihan: SparkleIcon,
  pengecatan: PaintRollerIcon,
  elektronik: PlugIcon,
  atap: HouseIcon,
  serbaguna: WrenchIcon,
};

/** @type {Array<() => React.ReactElement>} */
export const STEP_ICONS = [SearchIcon, CalendarClockIcon, CashIcon];

/** @type {Array<() => React.ReactElement>} */
export const TECHNICIAN_FLOW_ICONS = [
  UserFormIcon,
  ChecklistIcon,
  ShieldCheckIcon,
  MessageIcon,
  MapPinIcon,
  CashIcon,
];

/** @type {Array<() => React.ReactElement>} */
export const FAQ_ICONS = [
  PhoneIcon,
  CashIcon,
  MapPinIcon,
  ReceiptIcon,
  DownloadIcon,
  WrenchIcon,
];

