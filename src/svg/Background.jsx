import Image from "next/image";
export function BackgroundSvg() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <defs>
        <linearGradient id="premiumDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0A0F14" />
            <stop offset="50%" stopColor="#0F1720" />
            <stop offset="100%" stopColor="#070A0E" />
        </linearGradient>

        <linearGradient id="luxuryGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFF3CD" stopOpacity="1" />
            <stop offset="100%" stopColor="#AA7C11" stopOpacity="0.2" />
        </linearGradient>

        <filter id="ambientGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="80" result="blur" />
        </filter>

        <filter id="vectorGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
    </defs>

    <rect width="1440" height="900" fill="url(#premiumDark)" />

    <g filter="url(#ambientGlow)">
        <circle cx="1100" cy="250" r="280" fill="#D4AF37" opacity="0.07">
            <animate attributeName="cx" values="1100;1150;1100" dur="15s" repeatCount="indefinite" />
            <animate attributeName="cy" values="250;200;250" dur="15s" repeatCount="indefinite" />
        </circle>
        <circle cx="800" cy="650" r="350" fill="#00E5FF" opacity="0.03">
            <animate attributeName="cy" values="650;700;650" dur="20s" repeatCount="indefinite" />
        </circle>
    </g>

    <g filter="url(#vectorGlow)" fill="none">
        <path d="M 600,900 L 1050,250 L 1440,500" stroke="url(#luxuryGold)" strokeWidth="2" opacity="0.8">
            <animate attributeName="d" 
                     values="M 600,900 L 1050,250 L 1440,500;
                             M 580,900 L 1070,230 L 1440,480;
                             M 600,900 L 1050,250 L 1440,500" 
                     dur="12s" repeatCount="indefinite" />
        </path>

        <path d="M 700,900 L 1120,300 L 1440,400" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.15">
            <animate attributeName="d" 
                     values="M 700,900 L 1120,300 L 1440,400;
                             M 690,900 L 1135,285 L 1440,390;
                             M 700,900 L 1120,300 L 1440,400" 
                     dur="12s" repeatCount="indefinite" />
        </path>

        <path d="M 900,0 L 1250,450 L 1100,900" stroke="url(#luxuryGold)" strokeWidth="1.2" opacity="0.4">
            <animate attributeName="d" 
                     values="M 900,0 L 1250,450 L 1100,900;
                             M 920,0 L 1230,470 L 1120,900;
                             M 900,0 L 1250,450 L 1100,900" 
                     dur="16s" repeatCount="indefinite" />
        </path>
    </g>

    <g fill="#FFF3CD" filter="url(#vectorGlow)">
        <circle cx="1050" cy="250" r="4.5">
            <animate attributeName="cx" values="1050;1070;1050" dur="12s" repeatCount="indefinite" />
            <animate attributeName="cy" values="250;230;250" dur="12s" repeatCount="indefinite" />
        </circle>
        <circle cx="1050" cy="250" r="12" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.5">
            <animate attributeName="r" values="6;22;6" dur="4s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="4s" repeatCount="indefinite" />
            <animate attributeName="cx" values="1050;1070;1050" dur="12s" repeatCount="indefinite" />
            <animate attributeName="cy" values="250;230;250" dur="12s" repeatCount="indefinite" />
        </circle>

        <circle cx="1250" cy="450" r="3" fill="#00E5FF" opacity="0.7">
            <animate attributeName="cx" values="1250;1230;1250" dur="16s" repeatCount="indefinite" />
            <animate attributeName="cy" values="450;470;450" dur="16s" repeatCount="indefinite" />
        </circle>
    </g>

    <path d="M1200,0 L1440,0 L1440,900 L1350,900 Z" fill="#ffffff" opacity="0.01" />

    <linearGradient id="heroTextShield" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0A0F14" stopOpacity="0.95" />
        <stop offset="40%" stopColor="#0A0F14" stopOpacity="0.75" />
        <stop offset="70%" stopColor="#0F1720" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#070A0E" stopOpacity="0" />
    </linearGradient>
    <rect width="1440" height="900" fill="url(#heroTextShield)" pointerEvents="none" />
</svg>

  );
}
