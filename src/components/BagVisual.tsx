import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface BagVisualProps {
  title: string;
  imagePath?: string;
  svgVariant?: 'gym' | 'sling';
  className?: string;
}

export function BagVisual({ title, imagePath, svgVariant, className = '' }: BagVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (imagePath && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#EAE6DE] ${className}`}>
        <img
          src={imagePath}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (svgVariant === 'gym') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#ECE9E2] p-6 ${className}`}
        aria-label={title}
      >
        <svg
          viewBox="0 0 280 200"
          className="h-full w-full max-w-[240px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Gym duffle bag studio illustration"
        >
          <ellipse cx="140" cy="170" rx="92" ry="10" fill="#14171A" fillOpacity="0.09" />
          <path
            d="M52 100C40 62 72 34 140 34C208 34 240 62 228 100"
            stroke="#9E712B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect
            x="48"
            y="74"
            width="184"
            height="88"
            rx="24"
            fill="#181C20"
            stroke="#14171A"
            strokeWidth="2.5"
          />
          <path
            d="M188 74H208C221.255 74 232 84.7452 232 98V138C232 151.255 221.255 162 208 162H188V74Z"
            fill="#0F5132"
          />
          <line x1="188" y1="74" x2="188" y2="162" stroke="#14171A" strokeWidth="2.5" />
          <path
            d="M104 74V54C104 47.3726 109.373 42 116 42H164C170.627 42 176 47.3726 176 54V74"
            stroke="#14171A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <rect
            x="76"
            y="96"
            width="92"
            height="46"
            rx="8"
            fill="#23282E"
            stroke="#D4A857"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <line
            x1="86"
            y1="108"
            x2="158"
            y2="108"
            stroke="#D4A857"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx="210" cy="110" r="3" fill="#F3F1EC" />
          <circle cx="210" cy="124" r="3" fill="#F3F1EC" />
        </svg>
      </div>
    );
  }

  if (svgVariant === 'sling') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#ECE9E2] p-6 ${className}`}
        aria-label={title}
      >
        <svg
          viewBox="0 0 280 200"
          className="h-full w-full max-w-[240px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Sling bags for gents and ladies studio illustration"
        >
          <ellipse cx="102" cy="172" rx="44" ry="8" fill="#14171A" fillOpacity="0.09" />
          <ellipse cx="186" cy="172" rx="40" ry="8" fill="#14171A" fillOpacity="0.09" />

          <path
            d="M72 64C72 42 132 42 132 64"
            stroke="#14171A"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x="64"
            y="62"
            width="76"
            height="102"
            rx="16"
            fill="#181C20"
            stroke="#14171A"
            strokeWidth="2.5"
          />
          <rect
            x="76"
            y="84"
            width="52"
            height="58"
            rx="8"
            fill="#23282E"
            stroke="#D4A857"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <line x1="82" y1="96" x2="122" y2="96" stroke="#D4A857" strokeWidth="2" strokeLinecap="round" />

          <path
            d="M158 76C158 46 214 46 214 76"
            stroke="#7C4D34"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect
            x="150"
            y="74"
            width="72"
            height="88"
            rx="14"
            fill="#8D5B3E"
            stroke="#5E3A25"
            strokeWidth="2.5"
          />
          <path
            d="M150 88C150 80.268 156.268 74 164 74H208C215.732 74 222 80.268 222 88V114C222 121.732 215.732 128 208 128H164C156.268 128 150 121.732 150 114V88Z"
            fill="#A16B4B"
            stroke="#5E3A25"
            strokeWidth="2"
          />
          <rect x="181" y="114" width="10" height="12" rx="3" fill="#E8C27A" stroke="#5E3A25" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 bg-[#ECE9E2] p-6 text-[#575D64] ${className}`}
    >
      <ShoppingBag className="h-9 w-9 text-[#9E712B]" strokeWidth={1.5} />
      <span className="text-center text-sm font-medium text-[#14171A]">{title}</span>
    </div>
  );
}
