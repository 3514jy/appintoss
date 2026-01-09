import React from 'react'
import CuteAvatar from '../CuteAvatar/CuteAvatar'
import {
  FACE_COLORS,
  FACE_SHAPES,
  FACE_SHAPE_LABELS,
  HAIR_STYLES,
  HAIR_STYLE_LABELS,
  HAIR_COLORS,
  EYE_STYLES,
  EYE_STYLE_LABELS,
  MOUTH_STYLES,
  MOUTH_STYLE_LABELS,
  BODY_TYPES,
  BODY_TYPE_LABELS,
  SHIRT_COLORS,
  DOG_TYPES
} from '../../constants/avatarOptions'
import './CustomizePanel.css'

/**
 * 구성원 커스터마이징 패널
 * @param {Object} member - 현재 커스터마이징 중인 구성원
 * @param {Function} onUpdate - 구성원 업데이트 함수
 * @param {Function} onSave - 저장 함수
 * @param {Function} onCancel - 취소 함수
 */
const CustomizePanel = ({ member, onUpdate, onSave, onCancel }) => {
  if (!member) return null

  const isDog = member.type === '강아지'

  return (
    <div className="customize-panel" style={{ position: 'static', borderRadius: '16px', maxHeight: 'none' }}>
      <div className="customize-panel-content">
        <div className="panel-header">
          <h2 className="panel-title">
            {isDog ? '강아지' : member.label} 특징을 선택해주세요
          </h2>
        </div>

        {/* 미리보기 */}
        <div className="preview-container">
          {isDog ? (
            <div className="dog-preview">{member.emoji}</div>
          ) : (
            <CuteAvatar config={member.config} size={150} />
          )}
        </div>

        {isDog ? (
          <DogCustomization member={member} onUpdate={onUpdate} />
        ) : (
          <PersonCustomization member={member} onUpdate={onUpdate} />
        )}

        {/* 저장 및 취소 버튼 */}
        <div className="action-buttons">
          <button onClick={onCancel} className="btn-cancel">
            취소
          </button>
          <button onClick={onSave} className="btn-confirm">
            저장하고 다음 구성원 추가
          </button>
        </div>
      </div>
    </div>
  )
}

// 사람 커스터마이징
const PersonCustomization = ({ member, onUpdate }) => (
  <>
    {/* 이름 */}
    <div className="customize-section name-section">
      <h3 className="section-title">이름</h3>
      <input
        type="text"
        className="input-name"
        value={member.label || ''}
        onChange={(e) => onUpdate({ label: e.target.value })}
      />
    </div>

    {/* 피부색 */}
    <div className="customize-section">
      <h3 className="section-title">피부 색상</h3>
      <div className="color-buttons">
        {FACE_COLORS.map((color) => (
          <button
            key={color}
            className={`btn-color ${member.config.faceColor === color ? 'selected' : ''}`}
            style={{ background: color }}
            onClick={() => onUpdate({ config: { ...member.config, faceColor: color } })}
          />
        ))}
      </div>
    </div>

    {/* 얼굴형 */}
    <div className="customize-section">
      <h3 className="section-title">얼굴형</h3>
      <div className="option-buttons">
        {FACE_SHAPES.map((shape) => (
          <button
            key={shape}
            className={`btn-option ${member.config.faceShape === shape ? 'selected' : ''}`}
            onClick={() => onUpdate({ config: { ...member.config, faceShape: shape } })}
          >
            {FACE_SHAPE_LABELS[shape]}
          </button>
        ))}
      </div>
    </div>

    {/* 헤어 스타일 */}
    <div className="customize-section">
      <h3 className="section-title">헤어 스타일</h3>
      <div className="option-buttons">
        {HAIR_STYLES.map((style) => (
          <button
            key={style}
            className={`btn-option btn-option-small ${member.config.hairStyle === style ? 'selected' : ''}`}
            onClick={() => onUpdate({ config: { ...member.config, hairStyle: style } })}
          >
            {HAIR_STYLE_LABELS[style]}
          </button>
        ))}
      </div>
    </div>

    {/* 헤어 컬러 */}
    <div className="customize-section">
      <h3 className="section-title">헤어 컬러</h3>
      <div className="color-buttons">
        {HAIR_COLORS.map((color) => (
          <button
            key={color}
            className={`btn-color btn-color-small ${member.config.hairColor === color ? 'selected' : ''}`}
            style={{ background: color }}
            onClick={() => onUpdate({ config: { ...member.config, hairColor: color } })}
          />
        ))}
      </div>
    </div>

    {/* 눈 스타일 */}
    <div className="customize-section">
      <h3 className="section-title">눈 모양</h3>
      <div className="option-buttons">
        {EYE_STYLES.map((style) => (
          <button
            key={style}
            className={`btn-option ${member.config.eyeStyle === style ? 'selected' : ''}`}
            onClick={() => onUpdate({ config: { ...member.config, eyeStyle: style } })}
          >
            {EYE_STYLE_LABELS[style]}
          </button>
        ))}
      </div>
    </div>

    {/* 입 모양 */}
    <div className="customize-section">
      <h3 className="section-title">입 모양</h3>
      <div className="option-buttons">
        {MOUTH_STYLES.map((style) => (
          <button
            key={style}
            className={`btn-option ${member.config.mouthStyle === style ? 'selected' : ''}`}
            onClick={() => onUpdate({ config: { ...member.config, mouthStyle: style } })}
          >
            {MOUTH_STYLE_LABELS[style]}
          </button>
        ))}
      </div>
    </div>

    {/* 체형 */}
    <div className="customize-section">
      <h3 className="section-title">체형</h3>
      <div className="option-buttons">
        {BODY_TYPES.map((type) => (
          <button
            key={type}
            className={`btn-option ${member.config.bodyType === type ? 'selected' : ''}`}
            onClick={() => onUpdate({ config: { ...member.config, bodyType: type } })}
          >
            {BODY_TYPE_LABELS[type]}
          </button>
        ))}
      </div>
    </div>

    {/* 옷 색상 */}
    <div className="customize-section">
      <h3 className="section-title">옷 색상</h3>
      <div className="color-buttons">
        {SHIRT_COLORS.map((color) => (
          <button
            key={color}
            className={`btn-color btn-color-small ${member.config.shirtColor === color ? 'selected' : ''}`}
            style={{ background: color }}
            onClick={() => onUpdate({ config: { ...member.config, shirtColor: color } })}
          />
        ))}
      </div>
    </div>

    {/* 볼터치 */}
    <div className="customize-section">
      <h3 className="section-title">볼터치</h3>
      <div className="option-buttons">
        <button
          className={`btn-option ${member.config.hasBlush ? 'selected' : ''}`}
          onClick={() => onUpdate({ config: { ...member.config, hasBlush: true } })}
        >
          있음
        </button>
        <button
          className={`btn-option ${!member.config.hasBlush ? 'selected' : ''}`}
          onClick={() => onUpdate({ config: { ...member.config, hasBlush: false } })}
        >
          없음
        </button>
      </div>
    </div>
  </>
)

// 강아지 커스터마이징
const DogCustomization = ({ member, onUpdate }) => (
  <>
    {/* 강아지 이름 */}
    <div className="dog-panel">
      <h3 className="section-title">이름</h3>
      <input
        type="text"
        className="input-name"
        value={member.label || ''}
        onChange={(e) => onUpdate({ label: e.target.value })}
        placeholder="예: 뽀삐, 초코, 몽이..."
      />
    </div>

    {/* 강아지 종류 */}
    <div className="customize-section">
      <h3 className="section-title">강아지 종류</h3>
      <div className="dog-type-buttons">
        {DOG_TYPES.map((dog) => (
          <button
            key={dog}
            className={`btn-dog-type ${member.emoji === dog ? 'selected' : ''}`}
            onClick={() => onUpdate({ emoji: dog })}
          >
            {dog}
          </button>
        ))}
      </div>
    </div>
  </>
)

export default CustomizePanel