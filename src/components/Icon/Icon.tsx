import React from "react";

/**
 * The template shipped two full icon webfonts — Themify (~446 KB across
 * woff/ttf/eot/svg) and Flaticon (~202 KB) — to render six glyphs. Inline SVG
 * costs a few hundred bytes, needs no font load, and can't flash unstyled.
 *
 * Paths are drawn on a 24×24 box and stroked with `currentColor`, so they
 * inherit whatever colour the surrounding text already has.
 */
export type IconName =
  | "close"
  | "arrow-up"
  | "facebook"
  | "instagram"
  | "pinterest"
  | "twitter";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/* Brand marks are solid fills; UI marks are strokes. Keeping them in one map
   means a caller never has to know which kind it is asking for. */
const paths: Record<IconName, { d: string; filled?: boolean }> = {
  close: { d: "M18 6 6 18M6 6l12 12" },
  "arrow-up": { d: "M12 19V5M5 12l7-7 7 7" },
  facebook: {
    filled: true,
    d: "M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.9h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z",
  },
  instagram: {
    d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm5.5-1.2h.01",
  },
  pinterest: {
    filled: true,
    d: "M12 2a10 10 0 0 0-3.65 19.31c-.09-.78-.17-1.98.03-2.83.19-.78 1.2-4.97 1.2-4.97s-.31-.61-.31-1.52c0-1.42.83-2.48 1.85-2.48.87 0 1.3.66 1.3 1.44 0 .88-.56 2.19-.85 3.41-.24 1.02.51 1.85 1.52 1.85 1.83 0 3.23-1.93 3.23-4.71 0-2.46-1.77-4.18-4.3-4.18-2.93 0-4.65 2.2-4.65 4.47 0 .89.34 1.84.77 2.36.08.1.09.19.07.29-.08.33-.26 1.02-.29 1.16-.05.19-.15.23-.35.14-1.3-.6-2.11-2.5-2.11-4.02 0-3.27 2.38-6.28 6.86-6.28 3.6 0 6.4 2.57 6.4 6 0 3.58-2.26 6.46-5.39 6.46-1.05 0-2.04-.55-2.38-1.2l-.65 2.47c-.23.9-.86 2.03-1.29 2.72A10 10 0 1 0 12 2Z",
  },
  twitter: {
    filled: true,
    d: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z",
  },
};

const Icon: React.FC<IconProps> = ({ name, size = 18, className }) => {
  const { d, filled } = paths[name];

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={filled ? undefined : 1.8}
      strokeLinecap={filled ? undefined : "round"}
      strokeLinejoin={filled ? undefined : "round"}
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
};

export default Icon;
