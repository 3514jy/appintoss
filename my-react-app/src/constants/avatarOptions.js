// 아바타 커스터마이징 옵션 상수

export const FACE_COLORS = [
  '#FFD9B3',
  '#E8B896',
  '#C68642',
  '#8D5524',
  '#F5CBA7',
  '#FFE4C4'
]

export const FACE_SHAPES = ['round', 'oval', 'square']

export const FACE_SHAPE_LABELS = {
  round: '둥근형',
  oval: '계란형',
  square: '사각형'
}

export const HAIR_STYLES = [
  'short',
  'long',
  'bun',
  'curly',
  'bangs',
  'ponytail',
  'twintail',
  'bob',
  'slick',
  'wavy',
  'mohawk'
]

export const HAIR_STYLE_LABELS = {
  short: '짧은머리',
  long: '긴머리',
  bun: '묶음머리',
  curly: '곱슬머리',
  bangs: '앞머리',
  ponytail: '포니테일',
  twintail: '트윈테일',
  bob: '단발머리',
  slick: '올백',
  wavy: '웨이브',
  mohawk: '모히칸'
}

export const HAIR_COLORS = [
  '#000000',
  '#2C1810',
  '#8B4513',
  '#DEB887',
  '#FFD700',
  '#FF69B4',
  '#9370DB',
  '#4169E1'
]

export const EYE_STYLES = ['dot', 'happy', 'sparkle', 'star']

export const EYE_STYLE_LABELS = {
  dot: '점눈',
  happy: '웃는눈',
  sparkle: '반짝눈',
  star: '별눈'
}

export const MOUTH_STYLES = ['smile', 'bigsmile', 'cute']

export const MOUTH_STYLE_LABELS = {
  smile: '미소',
  bigsmile: '활짝',
  cute: '작은입'
}

export const BODY_TYPES = ['slim', 'normal', 'chubby']

export const BODY_TYPE_LABELS = {
  slim: '슬림',
  normal: '보통',
  chubby: '통통'
}

export const SHIRT_COLORS = [
  '#FF6B9D',
  '#6B9BD1',
  '#9370DB',
  '#FFB347',
  '#77DD77',
  '#F49AC2',
  '#AEC6CF'
]

export const DOG_TYPES = ['🐕', '🐶', '🐩', '🦮', '🐕‍🦺']

// 기본 설정값
export const DEFAULT_CONFIG = {
  faceColor: FACE_COLORS[0],
  faceShape: 'round',
  hairStyle: 'short',
  hairColor: HAIR_COLORS[1],
  eyeStyle: 'dot',
  mouthStyle: 'smile',
  hasBlush: false,
  bodyType: 'normal',
  shirtColor: SHIRT_COLORS[1]
}

// 성별에 따른 기본 설정
export const getDefaultConfigByGender = (isMale) => ({
  ...DEFAULT_CONFIG,
  hairStyle: isMale ? 'short' : 'long',
  hairColor: isMale ? HAIR_COLORS[1] : HAIR_COLORS[2],
  hasBlush: !isMale,
  shirtColor: isMale ? SHIRT_COLORS[1] : SHIRT_COLORS[0]
})

// 엄마 기본 설정
export const getMomDefaultConfig = () => ({
  ...DEFAULT_CONFIG,
  faceShape: 'oval',
  hairStyle: 'long',
  hairColor: HAIR_COLORS[2],
  eyeStyle: 'sparkle',
  hasBlush: true,
  shirtColor: SHIRT_COLORS[0]
})
