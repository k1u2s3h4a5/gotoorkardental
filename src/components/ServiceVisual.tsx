import React, { useState } from 'react';
import { DentalService, ServiceVisualKey } from '../data/clinicData';

interface ServiceVisualProps {
  service: DentalService;
  className?: string;
}

const renderClinicalVector = (visualKey: ServiceVisualKey) => {
  switch (visualKey) {
    case 'svg-bonding':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-bond" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="100%" stopColor="#CCFBF1" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-bond)" />
          <circle cx="320" cy="70" r="65" fill="#DBEAFE" opacity="0.7" />
          <path
            d="M145 78C122 78 106 98 106 130C106 170 125 205 138 242C143 256 154 256 160 242L177 200C184 185 196 185 203 200L220 242C226 256 237 256 242 242C255 205 274 170 274 130C274 98 258 78 235 78C216 78 202 89 190 89C178 89 164 78 145 78Z"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          <path
            d="M235 78C258 78 274 98 274 130C274 143 271 155 266 167L228 145C223 125 227 98 235 78Z"
            fill="#99F6E4"
            stroke="#0D9488"
            strokeWidth="2.5"
          />
          <line x1="274" y1="92" x2="318" y2="62" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
          <circle cx="318" cy="62" r="8" fill="#0D9488" />
          <path d="M126 125C142 135 162 138 184 135" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'svg-implants':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-imp" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1F3A" />
              <stop offset="100%" stopColor="#132E52" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-imp)" />
          <g opacity="0.16" stroke="#93C5FD" strokeWidth="1">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="120" x2="400" y2="120" />
            <line x1="0" y1="180" x2="400" y2="180" />
            <line x1="0" y1="240" x2="400" y2="240" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          {/* Gingiva contour */}
          <path d="M60 155Q200 132 340 155L340 300L60 300Z" fill="#1E4273" opacity="0.65" />
          {/* Crown */}
          <path
            d="M156 54C144 54 136 68 139 92C142 115 154 128 168 130H232C246 128 258 115 261 92C264 68 256 54 244 54C228 54 216 62 200 62C184 62 172 54 156 54Z"
            fill="#FFFFFF"
            stroke="#5EEAD4"
            strokeWidth="2.5"
          />
          {/* Abutment */}
          <path d="M174 130H226L218 156H182L174 130Z" fill="#99F6E4" />
          {/* Titanium Fixture Screw */}
          <rect x="180" y="158" width="40" height="92" rx="14" fill="#CBD5E1" stroke="#F8FAFC" strokeWidth="2" />
          <path d="M175 174H225M175 190H225M175 206H225M175 222H225M179 238H221" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'svg-dentures':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F4F9FD" />
          <circle cx="200" cy="150" r="110" fill="#E6F2FB" />
          {/* Bridge Arch */}
          <path d="M88 180C88 108 136 66 200 66C264 66 312 108 312 180" fill="none" stroke="#0D9488" strokeWidth="16" strokeLinecap="round" opacity="0.25" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (-65 + i * 26) * (Math.PI / 180);
            const x = 200 + Math.sin(angle) * 84;
            const y = 175 - Math.cos(angle) * 84;
            return (
              <g key={i} transform={`translate(${x - 16}, ${y - 20})`}>
                <rect
                  width="32"
                  height="38"
                  rx="11"
                  fill={i === 2 || i === 3 ? '#CCFBF1' : '#FFFFFF'}
                  stroke="#0B1F3A"
                  strokeWidth="2.5"
                />
              </g>
            );
          })}
          <path d="M130 220H270" stroke="#0B1F3A" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />
          <circle cx="130" cy="220" r="5" fill="#0D9488" />
          <circle cx="270" cy="220" r="5" fill="#0D9488" />
        </svg>
      );

    case 'svg-emergency':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF6FF" />
          <circle cx="200" cy="150" r="96" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="2" />
          <circle cx="200" cy="150" r="74" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2" strokeDasharray="6 6" />
          <path
            d="M168 92C149 92 138 108 138 132C138 160 152 186 162 214C166 225 174 225 179 214L191 182C196 170 204 170 209 182L221 214C226 225 234 225 238 214C248 186 262 160 262 132C262 108 251 92 232 92C218 92 208 100 200 100C192 100 182 92 168 92Z"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          <rect x="193" y="118" width="14" height="36" rx="3" fill="#0D9488" />
          <rect x="182" y="129" width="36" height="14" rx="3" fill="#0D9488" />
        </svg>
      );

    case 'svg-extractions':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F8FAFC" />
          <path d="M50 205Q200 185 350 205L350 300L50 300Z" fill="#DBEAFE" />
          {/* Gentle upward lift arrows */}
          <path d="M200 50V82M186 64L200 50L214 64" stroke="#0D9488" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Molar with dual roots */}
          <path
            d="M160 98C144 98 132 114 134 138C136 162 148 180 156 218C160 232 170 232 176 218L190 182C195 170 205 170 210 182L224 218C230 232 240 232 244 218C252 180 264 162 266 138C268 114 256 98 240 98C225 98 214 106 200 106C186 106 175 98 160 98Z"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          <circle cx="200" cy="138" r="24" fill="#CCFBF1" opacity="0.6" />
        </svg>
      );

    case 'svg-fillings':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF6FF" />
          <path
            d="M135 90C115 90 102 112 104 145C107 186 125 215 138 250C143 264 156 264 162 250L184 202C191 188 209 188 216 202L238 250C244 264 257 264 262 250C275 215 293 186 296 145C298 112 285 90 265 90C246 90 231 102 200 102C169 102 154 90 135 90Z"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          {/* Composite Sealant Layer */}
          <path
            d="M158 98C176 104 189 107 200 107C211 107 224 104 242 98C236 124 222 138 200 138C178 138 164 124 158 98Z"
            fill="#5EEAD4"
            stroke="#0D9488"
            strokeWidth="2.5"
          />
          {/* Curing Light Cone */}
          <polygon points="200,32 162,92 238,92" fill="#38BDF8" opacity="0.22" />
          <rect x="184" y="20" width="32" height="16" rx="6" fill="#0B1F3A" />
        </svg>
      );

    case 'svg-mouthguards':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F0FDFA" />
          <ellipse cx="200" cy="155" rx="124" ry="86" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <path
            d="M108 178C108 112 146 78 200 78C254 78 292 112 292 178C292 195 276 206 260 198C244 190 226 172 200 172C174 172 156 190 140 198C124 206 108 195 108 178Z"
            fill="#99F6E4"
            fillOpacity="0.65"
            stroke="#0D9488"
            strokeWidth="3.5"
          />
          <path
            d="M132 165C138 126 164 102 200 102C236 102 262 126 268 165"
            fill="none"
            stroke="#0B1F3A"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
        </svg>
      );

    case 'svg-surgery':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#0B1F3A" />
          <circle cx="200" cy="150" r="95" fill="#132E52" stroke="#1E4273" strokeWidth="2" />
          <circle cx="200" cy="150" r="64" fill="none" stroke="#5EEAD4" strokeWidth="2" strokeDasharray="8 6" />
          <line x1="200" y1="45" x2="200" y2="255" stroke="#38BDF8" strokeWidth="1.5" opacity="0.4" />
          <line x1="95" y1="150" x2="305" y2="150" stroke="#38BDF8" strokeWidth="1.5" opacity="0.4" />
          <path
            d="M174 106C159 106 150 119 150 138C150 162 162 182 170 202C174 212 180 212 184 202L193 176C197 166 203 166 207 176L216 202C220 212 226 212 230 202C238 182 250 162 250 138C250 119 241 106 226 106C214 106 207 113 200 113C193 113 186 106 174 106Z"
            fill="#FFFFFF"
          />
          <circle cx="200" cy="144" r="10" fill="#0D9488" />
        </svg>
      );

    case 'svg-paediatric':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#E6F2FB" />
          <circle cx="110" cy="70" r="40" fill="#FFFFFF" opacity="0.7" />
          <circle cx="310" cy="230" r="55" fill="#CCFBF1" opacity="0.8" />
          {/* Friendly young tooth */}
          <path
            d="M158 84C137 84 123 102 123 130C123 162 140 190 150 222C155 236 165 236 171 222L187 186C193 172 207 172 213 186L229 222C235 236 245 236 250 222C260 190 277 162 277 130C277 102 263 84 242 84C224 84 213 94 200 94C187 94 176 84 158 84Z"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          {/* Gentle smiling expression */}
          <circle cx="178" cy="134" r="5" fill="#0B1F3A" />
          <circle cx="222" cy="134" r="5" fill="#0B1F3A" />
          <path d="M180 152C189 164 211 164 220 152" fill="none" stroke="#0D9488" strokeWidth="3.5" strokeLinecap="round" />
          {/* Protective star */}
          <path d="M295 80L301 94L316 96L305 106L308 121L295 114L282 121L285 106L274 96L289 94Z" fill="#0D9488" />
        </svg>
      );

    case 'svg-rootcanal':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F4F9FD" />
          <path
            d="M148 76C124 76 110 98 112 132C115 170 132 204 144 246C149 262 162 262 168 246L187 195C194 179 206 179 213 195L232 246C238 262 251 262 256 246C268 204 285 170 288 132C290 98 276 76 252 76C232 76 218 88 200 88C182 88 168 76 148 76Z"
            fill="#FFFFFF"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          {/* Pulp chamber & clean sealed canals */}
          <path
            d="M174 128C174 114 226 114 226 128C226 146 216 154 222 178L240 236C242 242 237 242 234 236L208 166C203 155 197 155 192 166L166 236C163 242 158 242 160 236L178 178C184 154 174 146 174 128Z"
            fill="#99F6E4"
            stroke="#0D9488"
            strokeWidth="2.5"
          />
          <line x1="200" y1="42" x2="200" y2="132" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
          <circle cx="200" cy="42" r="7" fill="#0B1F3A" />
        </svg>
      );

    case 'svg-cleaning':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF6FF" />
          <circle cx="200" cy="150" r="102" fill="#FFFFFF" />
          <path
            d="M158 84C137 84 123 102 123 130C123 162 140 190 150 222C155 236 165 236 171 222L187 186C193 172 207 172 213 186L229 222C235 236 245 236 250 222C260 190 277 162 277 130C277 102 263 84 242 84C224 84 213 94 200 94C187 94 176 84 158 84Z"
            fill="#F0FDFA"
            stroke="#0D9488"
            strokeWidth="3"
          />
          {/* Ultrasonic water waves */}
          <path d="M98 118Q114 102 130 118" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <path d="M270 118Q286 102 302 118" fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
          <circle cx="152" cy="126" r="5" fill="#0D9488" />
          <circle cx="248" cy="108" r="4" fill="#38BDF8" />
          <circle cx="268" cy="150" r="6" fill="#0D9488" opacity="0.5" />
        </svg>
      );

    case 'svg-reshaping':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F8FAFC" />
          <rect x="85" y="75" width="66" height="118" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="167" y="65" width="66" height="128" rx="18" fill="#FFFFFF" stroke="#0B1F3A" strokeWidth="3" />
          <rect x="249" y="75" width="66" height="118" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Precision contour guide line */}
          <line x1="60" y1="193" x2="340" y2="193" stroke="#0D9488" strokeWidth="3" strokeDasharray="7 5" />
          <path d="M167 180C178 193 222 193 233 180" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
        </svg>
      );

    case 'svg-whitening':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="bg-white" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#DBEAFE" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bg-white)" />
          {/* 4-step shade bar */}
          {[0, 1, 2, 3].map((idx) => (
            <rect
              key={idx}
              x={84 + idx * 62}
              y="92"
              width="48"
              height="116"
              rx="14"
              fill={['#FDE68A', '#FEF3C7', '#F8FAFC', '#FFFFFF'][idx]}
              stroke={idx === 3 ? '#0D9488' : '#0B1F3A'}
              strokeWidth={idx === 3 ? '3.5' : '2'}
            />
          ))}
          <path d="M294 60L299 73L312 78L299 83L294 96L289 83L276 78L289 73Z" fill="#0D9488" />
        </svg>
      );

    case 'svg-veneers':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFF6FF" />
          {/* Base prepared tooth */}
          <path d="M128 96H226L216 236H138L128 96Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" />
          {/* Translucent ceramic veneer shell sliding onto front */}
          <path
            d="M214 82C258 82 282 106 282 150C282 190 264 222 246 234H208C218 190 222 128 214 82Z"
            fill="#FFFFFF"
            stroke="#0D9488"
            strokeWidth="3.5"
          />
          <path d="M248 112V196" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
          <path d="M202 155H174M186 143L174 155L186 167" stroke="#0B1F3A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'svg-prosthesis':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F4F9FD" />
          <circle cx="200" cy="150" r="98" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
          <circle cx="200" cy="150" r="68" fill="none" stroke="#0D9488" strokeWidth="2" strokeDasharray="5 5" />
          {/* Precision custom medical silhouette & palatal geometry */}
          <path
            d="M148 168C148 122 170 96 200 96C230 96 252 122 252 168C252 192 232 212 200 212C168 212 148 192 148 168Z"
            fill="#CCFBF1"
            stroke="#0B1F3A"
            strokeWidth="3"
          />
          <path d="M168 148Q200 124 232 148" fill="none" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
          <path d="M174 176H226" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'svg-smiledesign':
    default:
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#0B1F3A" />
          {/* Golden-proportion smile grid */}
          <g stroke="#38BDF8" strokeWidth="1" opacity="0.35">
            <line x1="200" y1="30" x2="200" y2="270" />
            <line x1="60" y1="150" x2="340" y2="150" />
            <rect x="96" y="88" width="208" height="124" rx="62" fill="none" />
          </g>
          {/* Balanced tooth arch inside smile curve */}
          <path d="M104 166C136 206 264 206 296 166" fill="none" stroke="#5EEAD4" strokeWidth="3.5" strokeLinecap="round" />
          {[126, 158, 184, 216, 242, 274].map((cx, i) => {
            const w = i === 2 || i === 3 ? 28 : 22;
            const h = i === 2 || i === 3 ? 42 : 36;
            return (
              <rect
                key={cx}
                x={cx - w / 2}
                y={132}
                width={w}
                height={h}
                rx="8"
                fill="#FFFFFF"
                stroke="#0D9488"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      );
  }
};

export const ServiceVisual: React.FC<ServiceVisualProps> = ({ service, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (service.imageSrc && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-ice-100 ${className}`}>
        <img
          src={service.imageSrc}
          alt={service.imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-ice-50 ${className}`}>
      {renderClinicalVector(service.visualKey)}
    </div>
  );
};
