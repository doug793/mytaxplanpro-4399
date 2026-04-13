/**
 * HeroMotionBackground - Animated background graphics for hero sections
 * Features arrows, graphs, circular elements, and brainstorming-style graphics
 * Moving left-to-right and upward to convey growth and strategic thinking
 */

interface HeroMotionBackgroundProps {
  variant?: 'default' | 'rose' | 'amber' | 'emerald' | 'blue' | 'violet';
}

export const HeroMotionBackground = ({ variant = 'default' }: HeroMotionBackgroundProps) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base layer - deep navy */}
      <div className="absolute inset-0 bg-[#0a1628]" />
      
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d1a2d]/40 via-transparent to-[#0d1625]/30" />
      
      {/* Lighter accent areas */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#1e3a5f]/25 to-[#1e4a6a]/30" />
      
      {/* SVG Graphics Layer */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradient for arrows and lines */}
          <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4a90c2" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#6ab0e2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#4a90c2" stopOpacity="0.1" />
          </linearGradient>
          
          {/* Gold accent gradient */}
          <linearGradient id="goldGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c9a227" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#d4b43f" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#c9a227" stopOpacity="0.1" />
          </linearGradient>

          {/* Circular gradient */}
          <radialGradient id="circleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6ab0e2" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#4a90c2" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#4a90c2" stopOpacity="0" />
          </radialGradient>

          {/* Graph bar gradient */}
          <linearGradient id="barGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#4a90c2" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#6ab0e2" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* ARROWS - Moving left to right and upward */}
        
        {/* Large directional arrows */}
        <g className="animate-arrow-drift-1" style={{ opacity: 0.5 }}>
          {/* Arrow 1 - pointing up-right */}
          <path d="M100,600 L250,450 L220,450 L250,450 L250,480" fill="none" stroke="url(#arrowGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Arrow 2 */}
          <path d="M300,700 L500,500 L470,500 L500,500 L500,530" fill="none" stroke="url(#arrowGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Arrow 3 */}
          <path d="M600,650 L800,450 L770,450 L800,450 L800,480" fill="none" stroke="url(#goldGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </g>

        <g className="animate-arrow-drift-2" style={{ opacity: 0.45 }}>
          {/* Chevron arrows pointing up */}
          <path d="M150,500 L200,450 L250,500" fill="none" stroke="#6ab0e2" strokeWidth="3" strokeLinecap="round"/>
          <path d="M150,530 L200,480 L250,530" fill="none" stroke="#6ab0e2" strokeWidth="2" strokeLinecap="round"/>
          
          <path d="M450,400 L500,350 L550,400" fill="none" stroke="#6ab0e2" strokeWidth="3" strokeLinecap="round"/>
          <path d="M450,430 L500,380 L550,430" fill="none" stroke="#6ab0e2" strokeWidth="2" strokeLinecap="round"/>
          
          <path d="M750,300 L800,250 L850,300" fill="none" stroke="#d4b43f" strokeWidth="3" strokeLinecap="round"/>
          <path d="M750,330 L800,280 L850,330" fill="none" stroke="#d4b43f" strokeWidth="2" strokeLinecap="round"/>
        </g>

        {/* Horizontal trend arrows */}
        <g className="animate-slide-right" style={{ opacity: 0.4 }}>
          <line x1="50" y1="400" x2="200" y2="400" stroke="#5aa0d2" strokeWidth="2"/>
          <path d="M190,390 L210,400 L190,410" fill="none" stroke="#5aa0d2" strokeWidth="2"/>
          
          <line x1="250" y1="350" x2="450" y2="350" stroke="#5aa0d2" strokeWidth="2"/>
          <path d="M440,340 L460,350 L440,360" fill="none" stroke="#5aa0d2" strokeWidth="2"/>
          
          <line x1="500" y1="280" x2="750" y2="280" stroke="#d4b43f" strokeWidth="2"/>
          <path d="M740,270 L760,280 L740,290" fill="none" stroke="#d4b43f" strokeWidth="2"/>
        </g>

        {/* BAR GRAPH elements */}
        <g className="animate-graph-rise" style={{ opacity: 0.35 }}>
          {/* Graph 1 - bottom left */}
          <rect x="80" y="650" width="25" height="80" fill="url(#barGradient)" rx="3"/>
          <rect x="115" y="620" width="25" height="110" fill="url(#barGradient)" rx="3"/>
          <rect x="150" y="580" width="25" height="150" fill="url(#barGradient)" rx="3"/>
          <rect x="185" y="550" width="25" height="180" fill="url(#barGradient)" rx="3"/>
          {/* Trend line over bars */}
          <path d="M92,650 L127,620 L162,580 L197,550" fill="none" stroke="#d4b43f" strokeWidth="2" strokeDasharray="4,4"/>
        </g>

        <g className="animate-graph-rise-delayed" style={{ opacity: 0.3 }}>
          {/* Graph 2 - center */}
          <rect x="550" y="500" width="20" height="60" fill="url(#barGradient)" rx="2"/>
          <rect x="580" y="470" width="20" height="90" fill="url(#barGradient)" rx="2"/>
          <rect x="610" y="430" width="20" height="130" fill="url(#barGradient)" rx="2"/>
          <rect x="640" y="400" width="20" height="160" fill="url(#barGradient)" rx="2"/>
          <rect x="670" y="360" width="20" height="200" fill="url(#barGradient)" rx="2"/>
        </g>

        {/* LINE GRAPH / Trend lines */}
        <g className="animate-trend-draw" style={{ opacity: 0.45 }}>
          <path 
            d="M100,550 Q200,520 300,480 T500,400 T700,320 T900,250" 
            fill="none" 
            stroke="#6ab0e2" 
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path 
            d="M150,600 Q250,560 350,510 T550,420 T750,330 T950,260" 
            fill="none" 
            stroke="#5aa0d2" 
            strokeWidth="2"
            strokeDasharray="8,4"
            strokeLinecap="round"
          />
        </g>

        {/* CIRCULAR elements - brainstorming/connection nodes */}
        <g className="animate-pulse-slow">
          {/* Large circles */}
          <circle cx="200" cy="300" r="60" fill="url(#circleGlow)" />
          <circle cx="200" cy="300" r="40" fill="none" stroke="#5aa0d2" strokeWidth="1.5" strokeOpacity="0.4"/>
          
          <circle cx="600" cy="200" r="80" fill="url(#circleGlow)" />
          <circle cx="600" cy="200" r="55" fill="none" stroke="#5aa0d2" strokeWidth="1.5" strokeOpacity="0.4"/>
          
          <circle cx="900" cy="350" r="50" fill="url(#circleGlow)" />
          <circle cx="900" cy="350" r="35" fill="none" stroke="#d4b43f" strokeWidth="1.5" strokeOpacity="0.4"/>
        </g>

        {/* Connection lines between circles - brainstorming web */}
        <g className="animate-connections" style={{ opacity: 0.3 }}>
          <line x1="260" y1="300" x2="520" y2="200" stroke="#5aa0d2" strokeWidth="1.5" strokeDasharray="5,5"/>
          <line x1="680" y1="200" x2="850" y2="350" stroke="#5aa0d2" strokeWidth="1.5" strokeDasharray="5,5"/>
          <line x1="200" y1="360" x2="550" y2="450" stroke="#6ab0e2" strokeWidth="1" strokeDasharray="3,3"/>
          <line x1="600" y1="280" x2="600" y2="400" stroke="#6ab0e2" strokeWidth="1" strokeDasharray="3,3"/>
        </g>

        {/* Small node dots */}
        <g className="animate-nodes-pulse" style={{ opacity: 0.5 }}>
          <circle cx="200" cy="300" r="8" fill="#6ab0e2"/>
          <circle cx="600" cy="200" r="10" fill="#6ab0e2"/>
          <circle cx="900" cy="350" r="7" fill="#d4b43f"/>
          <circle cx="400" cy="380" r="5" fill="#5aa0d2"/>
          <circle cx="750" cy="280" r="6" fill="#5aa0d2"/>
          <circle cx="300" cy="450" r="5" fill="#6ab0e2"/>
        </g>

        {/* PIE/DONUT chart elements */}
        <g className="animate-rotate-slow" style={{ opacity: 0.25, transformOrigin: '1000px 500px' }}>
          <circle cx="1000" cy="500" r="70" fill="none" stroke="#4a90c2" strokeWidth="15" strokeDasharray="110 330" strokeLinecap="round"/>
          <circle cx="1000" cy="500" r="70" fill="none" stroke="#6ab0e2" strokeWidth="15" strokeDasharray="80 360" strokeDashoffset="-110" strokeLinecap="round"/>
          <circle cx="1000" cy="500" r="70" fill="none" stroke="#d4b43f" strokeWidth="15" strokeDasharray="60 380" strokeDashoffset="-190" strokeLinecap="round"/>
        </g>

        {/* Plus signs - brainstorming/ideas */}
        <g className="animate-ideas-float" style={{ opacity: 0.35 }}>
          <path d="M350,250 L350,280 M335,265 L365,265" stroke="#6ab0e2" strokeWidth="3" strokeLinecap="round"/>
          <path d="M700,450 L700,480 M685,465 L715,465" stroke="#6ab0e2" strokeWidth="3" strokeLinecap="round"/>
          <path d="M850,150 L850,180 M835,165 L865,165" stroke="#d4b43f" strokeWidth="3" strokeLinecap="round"/>
          <path d="M150,180 L150,210 M135,195 L165,195" stroke="#5aa0d2" strokeWidth="2" strokeLinecap="round"/>
        </g>

        {/* Lightbulb outlines - ideas */}
        <g className="animate-bulb-glow" style={{ opacity: 0.3 }}>
          <path d="M480,150 Q460,130 480,110 Q500,90 520,110 Q540,130 520,150 Q510,165 510,175 L490,175 Q490,165 480,150 Z" fill="none" stroke="#d4b43f" strokeWidth="2"/>
          <line x1="490" y1="180" x2="510" y2="180" stroke="#d4b43f" strokeWidth="2"/>
          <line x1="492" y1="185" x2="508" y2="185" stroke="#d4b43f" strokeWidth="2"/>
        </g>

        {/* Target/bullseye */}
        <g className="animate-target-pulse" style={{ opacity: 0.25 }}>
          <circle cx="1100" cy="250" r="50" fill="none" stroke="#5aa0d2" strokeWidth="2"/>
          <circle cx="1100" cy="250" r="35" fill="none" stroke="#5aa0d2" strokeWidth="2"/>
          <circle cx="1100" cy="250" r="20" fill="none" stroke="#6ab0e2" strokeWidth="2"/>
          <circle cx="1100" cy="250" r="6" fill="#d4b43f"/>
        </g>

        {/* Gear/cog outline - process */}
        <g className="animate-gear-rotate" style={{ opacity: 0.2, transformOrigin: '120px 150px' }}>
          <circle cx="120" cy="150" r="25" fill="none" stroke="#5aa0d2" strokeWidth="2"/>
          <path d="M120,120 L120,110 M120,180 L120,190 M90,150 L80,150 M150,150 L160,150 M99,129 L92,122 M141,171 L148,178 M99,171 L92,178 M141,129 L148,122" stroke="#5aa0d2" strokeWidth="3" strokeLinecap="round"/>
        </g>

      </svg>
    </div>
  );
};

export default HeroMotionBackground;
