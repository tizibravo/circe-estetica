import React from 'react';

export default function CirceLogo({
  variant = 'light',
  showWordmark = true,
  className = '',
  butterflyClassName = 'w-14 h-12',
  wordmarkClassName = 'text-2xl tracking-[0.22em]',
}) {
  const colorMap = {
    light: '#FBF9FA',
    crimson: '#A82428',
    dark: '#1B090C',
  };

  const fill = colorMap[variant] || colorMap.light;

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="Circe Estética"
    >
      {/* Mariposa vectorial fiel a la identidad de Circe */}
      <svg
        viewBox="0 0 160 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={butterflyClassName}
        role="img"
        aria-hidden="true"
      >
        <g transform="rotate(-18 80 68)">
          {/* Antenas */}
          <path
            d="M78 46C75 34 69 27 63 25"
            stroke={fill}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M82 46C85 34 91 27 97 25"
            stroke={fill}
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Cuerpo central */}
          <ellipse cx="80" cy="68" rx="2.6" ry="21" fill={fill} />

          {/* Ala superior izquierda */}
          <path
            d="M77 56C63 32 30 16 18 28C9 37 22 62 46 69C59 73 70 70 77 66Z"
            stroke={fill}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Nervaduras ala superior izquierda */}
          <path
            d="M75 60C57 47 36 36 22 33M74 63C55 56 37 51 24 49M75 65C60 64 46 63 35 63"
            stroke={fill}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Detalles borde exterior superior izquierdo */}
          <circle cx="24" cy="30" r="1.6" fill={fill} />
          <circle cx="20" cy="37" r="1.5" fill={fill} />
          <circle cx="23" cy="45" r="1.5" fill={fill} />
          <circle cx="29" cy="53" r="1.5" fill={fill} />

          {/* Ala superior derecha */}
          <path
            d="M83 56C97 32 130 16 142 28C151 37 138 62 114 69C101 73 90 70 83 66Z"
            stroke={fill}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Nervaduras ala superior derecha */}
          <path
            d="M85 60C103 47 124 36 138 33M86 63C105 56 123 51 136 49M85 65C100 64 114 63 125 63"
            stroke={fill}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Detalles borde exterior superior derecho */}
          <circle cx="136" cy="30" r="1.6" fill={fill} />
          <circle cx="140" cy="37" r="1.5" fill={fill} />
          <circle cx="137" cy="45" r="1.5" fill={fill} />
          <circle cx="131" cy="53" r="1.5" fill={fill} />

          {/* Ala inferior izquierda */}
          <path
            d="M77 69C60 71 34 78 36 96C38 110 58 114 70 101C75 95 77 84 78 75Z"
            stroke={fill}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Nervaduras ala inferior izquierda */}
          <path
            d="M75 73C60 80 47 88 41 96M76 76C65 87 57 97 53 105"
            stroke={fill}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="40" cy="91" r="1.4" fill={fill} />
          <circle cx="44" cy="100" r="1.4" fill={fill} />
          <circle cx="53" cy="106" r="1.4" fill={fill} />

          {/* Ala inferior derecha */}
          <path
            d="M83 69C100 71 126 78 124 96C122 110 102 114 90 101C85 95 83 84 82 75Z"
            stroke={fill}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Nervaduras ala inferior derecha */}
          <path
            d="M85 73C100 80 113 88 119 96M84 76C95 87 103 97 107 105"
            stroke={fill}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="120" cy="91" r="1.4" fill={fill} />
          <circle cx="116" cy="100" r="1.4" fill={fill} />
          <circle cx="107" cy="106" r="1.4" fill={fill} />
        </g>
      </svg>

      {showWordmark && (
        <span
          style={{ color: fill }}
          className={`font-editorial font-medium uppercase leading-none mt-0.5 ${wordmarkClassName}`}
        >
          CIRCE
        </span>
      )}
    </div>
  );
}