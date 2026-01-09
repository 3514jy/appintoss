import React from 'react'

/**
 * 귀여운 SVG 아바타 컴포넌트 (산리오/피크루 스타일)
 * @param {Object} config - 아바타 설정
 * @param {number} size - 아바타 크기
 */
const CuteAvatar = ({ config, size = 140 }) => {
  const {
    faceColor = '#FFD9B3',
    faceShape = 'round',
    hairStyle = 'short',
    hairColor = '#8B4513',
    eyeStyle = 'dot',
    mouthStyle = 'smile',
    hasBlush = true,
    bodyType = 'normal',
    shirtColor = '#6B9BD1'
  } = config

  const faceWidth = bodyType === 'slim' ? 80 : bodyType === 'chubby' ? 100 : 90
  const faceHeight = bodyType === 'slim' ? 90 : bodyType === 'chubby' ? 95 : 92

  return (
    <svg width={size} height={size * 1.14} viewBox="0 0 140 160" xmlns="http://www.w3.org/2000/svg">
      {/* 몸통 */}
      <ellipse cx="70" cy="140" rx={bodyType === 'slim' ? 35 : bodyType === 'chubby' ? 50 : 42} ry="25" fill={shirtColor} />

      {/* 목 */}
      <rect x="62" y="110" width="16" height="15" fill={faceColor} rx="3" />

      {/* 얼굴 */}
      {faceShape === 'round' && <circle cx="70" cy="70" r={faceWidth / 2} fill={faceColor} />}
      {faceShape === 'oval' && <ellipse cx="70" cy="70" rx={faceWidth / 2} ry={faceHeight / 2} fill={faceColor} />}
      {faceShape === 'square' && <rect x={70 - faceWidth / 2} y={70 - faceHeight / 2} width={faceWidth} height={faceHeight} fill={faceColor} rx="15" />}

      {/* 헤어 */}
      {hairStyle === 'short' && (
        <path d={`M 70 ${70 - faceWidth / 2} Q 40 30, 40 60 Q 40 40, 70 ${70 - faceWidth / 2} Q 100 40, 100 60 Q 100 30, 70 ${70 - faceWidth / 2}`} fill={hairColor} />
      )}
      {hairStyle === 'long' && (
        <>
          <ellipse cx="70" cy="40" rx="48" ry="35" fill={hairColor} />
          <rect x="25" y="60" width="20" height="60" fill={hairColor} rx="10" />
          <rect x="95" y="60" width="20" height="60" fill={hairColor} rx="10" />
        </>
      )}
      {hairStyle === 'bun' && (
        <>
          <ellipse cx="70" cy="40" rx="45" ry="30" fill={hairColor} />
          <circle cx="70" cy="20" r="15" fill={hairColor} />
        </>
      )}
      {hairStyle === 'curly' && (
        <>
          <circle cx="45" cy="45" r="20" fill={hairColor} />
          <circle cx="70" cy="35" r="22" fill={hairColor} />
          <circle cx="95" cy="45" r="20" fill={hairColor} />
        </>
      )}
      {hairStyle === 'bangs' && (
        <>
          <ellipse cx="70" cy="35" rx="48" ry="30" fill={hairColor} />
          <rect x="50" y="50" width="8" height="15" fill={hairColor} rx="4" />
          <rect x="68" y="50" width="8" height="15" fill={hairColor} rx="4" />
          <rect x="86" y="50" width="8" height="15" fill={hairColor} rx="4" />
        </>
      )}
      {hairStyle === 'ponytail' && (
        <>
          <ellipse cx="70" cy="40" rx="46" ry="32" fill={hairColor} />
          <ellipse cx="70" cy="60" rx="12" ry="30" fill={hairColor} />
        </>
      )}
      {hairStyle === 'twintail' && (
        <>
          <ellipse cx="70" cy="40" rx="44" ry="28" fill={hairColor} />
          <ellipse cx="40" cy="55" rx="10" ry="25" fill={hairColor} />
          <ellipse cx="100" cy="55" rx="10" ry="25" fill={hairColor} />
        </>
      )}
      {hairStyle === 'bob' && (
        <>
          <ellipse cx="70" cy="42" rx="47" ry="33" fill={hairColor} />
          <rect x="28" y="55" width="16" height="25" fill={hairColor} rx="8" />
          <rect x="96" y="55" width="16" height="25" fill={hairColor} rx="8" />
        </>
      )}
      {hairStyle === 'slick' && (
        <path d="M 30 50 Q 35 25, 70 20 Q 105 25, 110 50 Q 100 45, 70 40 Q 40 45, 30 50" fill={hairColor} />
      )}
      {hairStyle === 'wavy' && (
        <>
          <path d="M 25 45 Q 35 30, 45 45 Q 55 30, 70 45 Q 85 30, 95 45 Q 105 30, 115 45" fill={hairColor} />
          <ellipse cx="70" cy="40" rx="48" ry="25" fill={hairColor} />
        </>
      )}
      {hairStyle === 'mohawk' && (
        <>
          <ellipse cx="70" cy="45" rx="42" ry="20" fill={hairColor} />
          <path d="M 60 25 Q 70 10, 80 25" fill={hairColor} />
        </>
      )}

      {/* 눈 - 산리오처럼 낮은 위치 */}
      {eyeStyle === 'dot' && (
        <>
          <circle cx="55" cy="75" r="4" fill="#000" />
          <circle cx="85" cy="75" r="4" fill="#000" />
        </>
      )}
      {eyeStyle === 'happy' && (
        <>
          <path d="M 50 75 Q 55 80, 60 75" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 80 75 Q 85 80, 90 75" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
        </>
      )}
      {eyeStyle === 'sparkle' && (
        <>
          <circle cx="55" cy="75" r="5" fill="#000" />
          <circle cx="85" cy="75" r="5" fill="#000" />
          <circle cx="53" cy="72" r="2" fill="#FFF" />
          <circle cx="83" cy="72" r="2" fill="#FFF" />
        </>
      )}
      {eyeStyle === 'star' && (
        <>
          <text x="48" y="80" fontSize="14" fill="#000">★</text>
          <text x="78" y="80" fontSize="14" fill="#000">★</text>
        </>
      )}

      {/* 볼터치 */}
      {hasBlush && (
        <>
          <ellipse cx="45" cy="82" rx="8" ry="6" fill="#FFB6C1" opacity="0.6" />
          <ellipse cx="95" cy="82" rx="8" ry="6" fill="#FFB6C1" opacity="0.6" />
        </>
      )}

      {/* 입 */}
      {mouthStyle === 'smile' && (
        <path d="M 60 90 Q 70 95, 80 90" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
      {mouthStyle === 'bigsmile' && (
        <path d="M 55 88 Q 70 98, 85 88" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {mouthStyle === 'cute' && (
        <circle cx="70" cy="92" r="3" fill="#000" />
      )}
    </svg>
  )
}

export default CuteAvatar