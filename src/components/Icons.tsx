import type { CSSProperties, ReactNode } from "react";

export type IconName =
  | "arrow"
  | "download"
  | "chat"
  | "sparkle"
  | "close"
  | "send"
  | "menu"
  | "mail"
  | "phone"
  | "github"
  | "code"
  | "external"
  | "check"
  | "refresh"
  | "briefcase"
  | "linkedin"
  | "graduation"
  | "certificate"
  | "location";

export default function Icon({
  name,
  size = 20,
  className,
  style,
}: {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h15M13 6l6 6-6 6" />
      </>
    ),

    download: (
      <>
        <path d="M12 3v12M7 10l5 5 5-5M4 17v4h16v-4" />
      </>
    ),

    chat: (
      <path d="M20 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.8-4.2A8.5 8.5 0 1 1 20 11.5Z" />
    ),

    sparkle: (
      <>
        <path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2ZM20 2v4m-2-2h4" />
      </>
    ),

    close: <path d="m6 6 12 12M6 18 18 6" />,

    send: (
      <>
        <path d="m3 3 18 9-18 9 4-9-4-9Zm4 9h14" />
      </>
    ),

    menu: <path d="M3 6h18M3 12h18M3 18h18" />,

    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),

    phone: (
      <path d="M7 3H4c-1 0-1 1-1 2 0 8 8 16 16 16 1 0 2-1 2-2v-3l-5-2-2 3c-3-1-6-4-7-7l3-2-3-5Z" />
    ),

    github: (
      <>
        <path d="M9 19c-4 1-4-2-6-2m12 4v-3a3 3 0 0 0-.9-2.3c3-.3 6.2-1.5 6.2-6.7a5.3 5.3 0 0 0-1.4-3.7 5 5 0 0 0-.1-3.6s-1.1-.4-3.7 1.4a13 13 0 0 0-6.7 0C5.8 1.3 4.7 1.7 4.7 1.7a5 5 0 0 0-.1 3.6A5.3 5.3 0 0 0 3.2 9c0 5.2 3.2 6.4 6.2 6.7A3 3 0 0 0 8.5 18v3" />
      </>
    ),

    code: (
      <>
        <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3 10 21" />
      </>
    ),

    external: (
      <>
        <path d="M13 5h6v6M19 5 9 15M19 13v6H5V5h6" />
      </>
    ),

    check: <path d="m5 12 4 4L19 6" />,

    refresh: (
      <>
        <path d="M20 7v5h-5M4 17v-5h5" />
        <path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1" />
      </>
    ),

    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7m0-10h.01M12 17v-7m0 3a2.5 2.5 0 0 1 5 0v4" />
      </>
    ),

    graduation: (
      <>
        <path d="m2 9 10-5 10 5-10 5-10-5ZM6 11v6c3 3 9 3 12 0v-6M22 9v7" />
      </>
    ),

    certificate: (
      <>
        <rect x="4" y="3" width="16" height="13" rx="2" />
        <path d="M8 7h8m-8 4h3m4 5-2 5-2-2-2 2 1-5" />
        <circle cx="15" cy="13" r="2.5" />
      </>
    ),

    location: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),

    briefcase: (
      <>
        <rect x="3" y="6" width="18" height="15" rx="2" />
        <path d="M8 6V3h8v3M3 12h18M9 12v2h6v-2" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {paths[name]}
    </svg>
  );
}