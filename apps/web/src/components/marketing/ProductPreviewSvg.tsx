import type { ProductSlug } from "@zolvo/payroll-types";

interface ProductPreviewSvgProps {
  slug: ProductSlug;
}

/**
 * Clean minimalist vector UI previews for the Navbar Products dropdown.
 * Uses only #FFFFFF, #F8FAF9, #0A0A0A, #52525B, and #3ECF8E.
 */
export default function ProductPreviewSvg({ slug }: ProductPreviewSvgProps) {
  if (slug === "billing") {
    return (
      <svg
        viewBox="0 0 280 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="264" height="164" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
        <rect x="24" y="24" width="68" height="10" rx="5" fill="#0A0A0A" />
        <rect x="24" y="40" width="44" height="6" rx="3" fill="#A1A1AA" />
        <rect x="206" y="24" width="50" height="22" rx="6" fill="#3ECF8E" fillOpacity="0.16" />
        <rect x="216" y="32" width="30" height="6" rx="3" fill="#158053" />
        <line x1="24" y1="62" x2="256" y2="62" stroke="#E4E4E7" />
        {[78, 98, 118].map((y, i) => (
          <g key={y}>
            <rect x="24" y={y} width={i === 1 ? 84 : 104} height="7" rx="3.5" fill="#52525B" />
            <rect x="160" y={y} width="26" height="7" rx="3.5" fill="#D4D4D8" />
            <rect x="212" y={y} width="44" height="7" rx="3.5" fill="#0A0A0A" />
          </g>
        ))}
        <line x1="24" y1="136" x2="256" y2="136" stroke="#E4E4E7" />
        <rect x="24" y="147" width="56" height="12" rx="6" fill="#3ECF8E" />
        <rect x="190" y="148" width="66" height="10" rx="5" fill="#0A0A0A" />
      </svg>
    );
  }

  if (slug === "gst") {
    return (
      <svg
        viewBox="0 0 280 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="264" height="164" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
        <rect x="24" y="24" width="84" height="10" rx="5" fill="#0A0A0A" />
        <rect x="24" y="46" width="108" height="44" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
        <rect x="36" y="58" width="46" height="6" rx="3" fill="#71717A" />
        <rect x="36" y="70" width="70" height="9" rx="4.5" fill="#0A0A0A" />
        <rect x="148" y="46" width="108" height="44" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
        <rect x="160" y="58" width="46" height="6" rx="3" fill="#71717A" />
        <rect x="160" y="70" width="70" height="9" rx="4.5" fill="#158053" />
        {[106, 126, 146].map((y, i) => (
          <g key={y}>
            <circle cx="32" cy={y + 3.5} r="5" fill={i === 2 ? "#E4E4E7" : "#3ECF8E"} />
            <rect x="46" y={y} width="96" height="7" rx="3.5" fill="#52525B" />
            <rect x="162" y={y} width="52" height="7" rx="3.5" fill="#D4D4D8" />
            <rect
              x="228"
              y={y}
              width="28"
              height="7"
              rx="3.5"
              fill={i === 2 ? "#52525B" : "#158053"}
            />
          </g>
        ))}
      </svg>
    );
  }

  if (slug === "inventory") {
    return (
      <svg
        viewBox="0 0 280 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        aria-hidden="true"
      >
        <rect x="8" y="8" width="264" height="164" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
        <rect x="24" y="24" width="90" height="10" rx="5" fill="#0A0A0A" />
        <g transform="translate(24,48)">
          <rect width="70" height="58" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
          <rect x="12" y="14" width="28" height="22" rx="4" fill="#3ECF8E" />
          <rect x="12" y="42" width="46" height="6" rx="3" fill="#52525B" />
        </g>
        <g transform="translate(105,48)">
          <rect width="70" height="58" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
          <rect x="12" y="14" width="28" height="22" rx="4" fill="#0A0A0A" fillOpacity="0.82" />
          <rect x="12" y="42" width="42" height="6" rx="3" fill="#52525B" />
        </g>
        <g transform="translate(186,48)">
          <rect width="70" height="58" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
          <rect x="12" y="14" width="28" height="22" rx="4" fill="#3ECF8E" fillOpacity="0.55" />
          <rect x="12" y="42" width="38" height="6" rx="3" fill="#52525B" />
        </g>
        <rect x="24" y="122" width="232" height="32" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
        {[38, 44, 52, 56, 62, 70, 74, 82].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y="130"
            width={idx % 2 === 0 ? 3 : 2}
            height="16"
            rx="1"
            fill="#0A0A0A"
          />
        ))}
        <rect x="108" y="134" width="132" height="8" rx="4" fill="#E4E4E7" />
        <rect x="108" y="134" width="94" height="8" rx="4" fill="#3ECF8E" />
      </svg>
    );
  }

  // Default: payroll
  return (
    <svg
      viewBox="0 0 280 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="264" height="164" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
      <rect x="24" y="24" width="76" height="10" rx="5" fill="#0A0A0A" />
      <rect x="210" y="22" width="46" height="16" rx="8" fill="#3ECF8E" />
      <g transform="translate(24,48)">
        <rect x="0" y="34" width="18" height="44" rx="4" fill="#3ECF8E" fillOpacity="0.6" />
        <rect x="22" y="44" width="18" height="34" rx="4" fill="#0A0A0A" fillOpacity="0.25" />
        <rect x="52" y="24" width="18" height="54" rx="4" fill="#3ECF8E" fillOpacity="0.75" />
        <rect x="74" y="36" width="18" height="42" rx="4" fill="#0A0A0A" fillOpacity="0.32" />
        <rect x="104" y="14" width="18" height="64" rx="4" fill="#3ECF8E" />
        <rect x="126" y="28" width="18" height="50" rx="4" fill="#0A0A0A" fillOpacity="0.82" />
      </g>
      <rect x="186" y="48" width="70" height="78" rx="8" fill="#F8FAF9" stroke="#E4E4E7" />
      <rect x="198" y="62" width="38" height="6" rx="3" fill="#71717A" />
      <rect x="198" y="74" width="46" height="9" rx="4.5" fill="#0A0A0A" />
      <rect x="198" y="94" width="32" height="6" rx="3" fill="#71717A" />
      <rect x="198" y="106" width="42" height="9" rx="4.5" fill="#158053" />
      <line x1="24" y1="140" x2="256" y2="140" stroke="#E4E4E7" />
      <rect x="24" y="150" width="90" height="7" rx="3.5" fill="#52525B" />
      <rect x="206" y="150" width="50" height="7" rx="3.5" fill="#0A0A0A" />
    </svg>
  );
}
