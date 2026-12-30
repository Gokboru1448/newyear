import React from 'react';
import { getCardImageMeta, getCardThemeMeta } from '../../shared/quotes.js';
import type { CardImageId, CardThemeId } from '../../shared/types.js';

interface CardArtworkProps {
  themeId?: CardThemeId;
  imageId?: CardImageId;
  compact?: boolean;
}

export const CardArtwork: React.FC<CardArtworkProps> = ({
  themeId,
  imageId,
  compact = false,
}) => {
  const imageMeta = getCardImageMeta(imageId);
  const theme = getCardThemeMeta(themeId);
  const accentHex = imageMeta?.accentHex ?? theme.accentHex;
  const secondaryHex = imageMeta?.secondaryHex ?? theme.secondaryHex;
  const [c1, c2, c3] = theme.bgGradient;

  return (
    <div
      className="card-artwork-layer"
      style={
        imageMeta
          ? { backgroundColor: '#060918' }
          : {
              background: `radial-gradient(circle at 50% 18%, ${theme.accentHex}24 0%, transparent 56%), linear-gradient(145deg, ${c1} 0%, ${c2} 52%, ${c3} 100%)`,
            }
      }
      aria-hidden="true"
    >
      {imageMeta && (
        <>
          <img
            src={imageMeta.src}
            alt=""
            className="card-artwork-img"
            loading="eager"
            decoding="async"
          />
          <div className="card-artwork-scrim" />
        </>
      )}

      <svg
        className="card-ornament-svg"
        viewBox="0 0 800 500"
        preserveAspectRatio="none"
      >
        <rect
          x="16"
          y="16"
          width="768"
          height="468"
          rx="20"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.38"
          strokeWidth="1.4"
        />
        <rect
          x="26"
          y="26"
          width="748"
          height="448"
          rx="14"
          fill="none"
          stroke={secondaryHex}
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <path
          d="M26 70 L26 26 L70 26 M730 26 L774 26 L774 70 M26 430 L26 474 L70 474 M730 474 L774 474 L774 430"
          fill="none"
          stroke={accentHex}
          strokeOpacity="0.78"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {!compact && !imageMeta && (
          <g fill={accentHex} fillOpacity="0.45">
            <circle cx="92" cy="84" r="2.2" />
            <circle cx="712" cy="96" r="2.5" />
            <circle cx="130" cy="410" r="2" />
            <circle cx="676" cy="402" r="2.4" />
            <circle cx="400" cy="52" r="2.8" />
          </g>
        )}
      </svg>

      {!imageMeta && (
        <div
          className="card-watermark-year"
          style={{ color: `${accentHex}10` }}
        >
          2027
        </div>
      )}
    </div>
  );
};
