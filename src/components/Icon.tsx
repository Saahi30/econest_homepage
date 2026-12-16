import type { CSSProperties } from "react";

const paths = {
  pause: <path d="M9 5v14m6-14v14" />,
  play: <path d="m9 5 10 7-10 7z" />,

  cotton: (
    <>
      <path d="M8.7 16.5C3 17.3 1.2 9.5 6.8 8.4 6.3 2.2 15 1.1 16.7 7c5.9-.7 7.1 7.2 1.5 9.1" />
      <path d="M12.1 20.2c-3.6-.4-6.1-2.4-7.6-5.8 3.6.3 5.5 1.3 7.1 3.5-.2-2.5.2-4.5 1.5-6.5 1.1 2.1 1.2 4.1.8 6.1 2-2.1 4.3-3.1 7.3-3.3-2.1 3.5-4.9 5.5-8.1 6.1l-.2 2" />
    </>
  ),
  thread: (
    <>
      <path d="m3 8 5-5m-5 11L14 3M3 20 20 3M8 21 21 8m-7 13 7-7m-1 7 1-1M3 4l17 17M3 10l11 11M9 3l12 12m-6-12 6 6" />
    </>
  ),
  wind: (
    <>
      <path d="M2 8h12c5 0 5-6 1-6-2 0-3 1-3 2M1 12h18c4 0 4-5 1-5M4 16h10c5 0 5 6 1 6-2 0-3-1-3-3" />
    </>
  ),
  arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
  external: <path d="M6 18 18 6M6 6h12v12" />,
  person: (
    <>
      <circle cx="12" cy="7" r="3.5" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),
  bag: (
    <>
      <path d="M4 8h16l1 13H3L4 8Z" />
      <path d="M8 9V6a4 4 0 0 1 8 0v3" />
    </>
  ),
  menu: <path d="M3 7h18M3 16h18" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
};
export default function Icon({
  name,
  size = 20,
  style,
}: {
  name: keyof typeof paths;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {paths[name]}
    </svg>
  );
}
