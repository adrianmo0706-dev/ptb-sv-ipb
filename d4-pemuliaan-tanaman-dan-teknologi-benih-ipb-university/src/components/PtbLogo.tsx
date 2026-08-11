import React from 'react';

interface PtbLogoProps {
  className?: string;
  isDarkBackground?: boolean;
}

export default function PtbLogo({ className = "w-12 h-12", isDarkBackground = false }: PtbLogoProps) {
  // Use professional corporate brand colors from the image
  const darkGreen = isDarkBackground ? "#4ade80" : "#0c5132"; // Light emerald in dark mode, deep forest green in light mode
  const midGreen = isDarkBackground ? "#22c55e" : "#1b5e20";   // Forest green helper
  const accentLightGreen = isDarkBackground ? "#86efac" : "#7cb342"; // Olive light green helper
  const textPurple = isDarkBackground ? "#d8b4fe" : "#7b1fa2";   // Purple bud
  const lightPurple = isDarkBackground ? "#e9d5ff" : "#ab47bc";
  const lineGreen = isDarkBackground ? "#4ade80" : "#0c5132";
  const subTextGreen = isDarkBackground ? "#a3e635" : "#5c8d24";

  return (
    <svg 
      viewBox="0 0 500 480" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      aria-label="PTB Brand Logo"
    >
      {/* ==========================================
          LEFT HAND CRESCENT LEAF SWEEPS (Symmetric)
         ========================================== */}
      {/* Outer-most Left Leaf Sweep */}
      <path 
        d="M 250 282 C 160 282 85 235 60 180 C 56 170 59 164 66 174 C 95 220 160 258 250 262 Z" 
        fill={darkGreen} 
      />
      
      {/* Middle Left Leaf Sweep */}
      <path 
        d="M 250 282 C 180 282 115 240 92 190 C 89 180 92 175 98 184 C 124 225 174 256 250 260 Z" 
        fill={midGreen} 
      />

      {/* Inner-most Left Leaf Sweep */}
      <path 
        d="M 250 282 C 195 282 145 245 125 198 C 122 188 125 183 131 192 C 151 228 191 254 250 258 Z" 
        fill={accentLightGreen} 
      />

      {/* ==========================================
          RIGHT HAND CRESCENT LEAF SWEEPS (Symmetric)
         ========================================== */}
      {/* Outer-most Right Leaf Sweep */}
      <path 
        d="M 250 282 C 340 282 415 235 440 180 C 444 170 441 164 434 174 C 405 220 340 258 250 262 Z" 
        fill={darkGreen} 
      />
      
      {/* Middle Right Leaf Sweep */}
      <path 
        d="M 250 282 C 320 282 385 240 408 190 C 411 180 408 175 402 184 C 376 225 326 256 250 260 Z" 
        fill={midGreen} 
      />

      {/* Inner-most Right Leaf Sweep */}
      <path 
        d="M 250 282 C 305 282 355 245 375 198 C 378 188 375 183 369 192 C 349 228 309 254 250 258 Z" 
        fill={accentLightGreen} 
      />

      {/* ==========================================
          CENTER FLAME ARCH LEAVES (Olive/Bright Green)
         ========================================== */}
      {/* Left Central Tear Leaf Arch */}
      <path 
        d="M 250 282 C 155 282 160 170 185 130 C 205 90 235 70 250 60 C 240 85 208 120 208 175 C 208 225 232 258 250 282 Z" 
        fill={accentLightGreen} 
      />
      
      {/* Right Central Tear Leaf Arch */}
      <path 
        d="M 250 282 C 345 282 340 170 315 130 C 295 90 265 70 250 60 C 260 85 292 120 292 175 C 292 225 268 258 250 282 Z" 
        fill={accentLightGreen} 
      />

      {/* Accent Teardrop highlights of light green */}
      <path 
        d="M 250 63 C 250 63 244 80 248 100 C 252 80 250 63 250 63 Z" 
        fill={isDarkBackground ? "#bef264" : "#8bc34a"} 
      />

      {/* ==========================================
          CENTRAL NESTED PURPLE FLOWER BUD / SEED
         ========================================== */}
      {/* Left Purple Petal */}
      <path 
        d="M 245 195 C 220 215 220 245 236 262 C 244 250 246 235 244 215 Z" 
        fill={lightPurple} 
      />

      {/* Right Purple Petal */}
      <path 
        d="M 255 195 C 280 215 280 245 264 262 C 256 250 254 235 256 215 Z" 
        fill={lightPurple} 
      />

      {/* Main Center Purple Tulip Petal */}
      <path 
        d="M 250 180 C 235 200 232 230 240 255 C 243 268 250 272 250 272 C 250 272 257 268 260 255 C 268 230 265 200 250 180 Z" 
        fill={textPurple} 
      />

      {/* Delicate white inner seed details */}
      <path 
        d="M 250 190 Q 244 212 248 245" 
        stroke={isDarkBackground ? "#111827" : "#ffffff"} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        fill="none" 
      />
      <path 
        d="M 241 228 Q 248 240 253 255" 
        stroke={isDarkBackground ? "#111827" : "#ffffff"} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        fill="none" 
      />

      {/* ==========================================
          HORIZONTAL SEPARATOR LINE
         ========================================== */}
      <path 
        d="M 70 292 C 150 292 350 292 430 292" 
        stroke={lineGreen} 
        strokeWidth="7" 
        strokeLinecap="round" 
      />

      {/* ==========================================
          BOLD BLOCK SERIF LETTERS "PTB"
         ========================================== */}
      <text 
        x="250" 
        y="384" 
        textAnchor="middle" 
        fill={darkGreen} 
        style={{ 
          fontFamily: "'Georgia', 'Playfair Display', 'Times New Roman', serif", 
          fontWeight: '900', 
          fontSize: '94px', 
          letterSpacing: '5px' 
        }}
      >
        PTB
      </text>

      {/* ==========================================
          SUBTITLE: "Superior Variety Seeds for Life"
         ========================================== */}
      <text 
        x="250" 
        y="424" 
        textAnchor="middle" 
        fill={subTextGreen} 
        style={{ 
          fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif", 
          fontStyle: 'italic',
          fontWeight: '600', 
          fontSize: '22px', 
          letterSpacing: '0.4px' 
        }}
      >
        Superior Variety Seeds for Life
      </text>
    </svg>
  );
}
