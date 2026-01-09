import React, { forwardRef } from 'react'
import CuteAvatar from '../CuteAvatar/CuteAvatar'
import './FamilyPhoto.css'

/**
 * 가족 사진 액자 컴포넌트
 * @param {Array} family - 가족 구성원 배열
 * @param {React.Ref} ref - 이미지 캡처를 위한 ref
 */
const FamilyPhoto = forwardRef(({ family }, ref) => {
  const parents = family.filter(m => m.type === '아빠' || m.type === '엄마')
  const children = family.filter(m => m.type === '자녀')
  const dogs = family.filter(m => m.type === '강아지')

  return (
    <div ref={ref} className="family-photo-frame">
      {/* 액자 테두리 효과 */}
      <div className="frame-border-effect" />

      {family.length === 0 ? (
        <p className="empty-message">가족 구성원을 추가해주세요!</p>
      ) : (
        <div className="family-members-container">
          {/* 부모님 행 */}
          {parents.length > 0 && (
            <div className="parents-row">
              {parents.map((member) => (
                <div key={member.id} className="member-card parent">
                  <CuteAvatar config={member.config} size={130} />
                  <p className="member-label">{member.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* 자녀들 행 */}
          {children.length > 0 && (
            <div className="children-row">
              {children.map((member) => (
                <div key={member.id} className="member-card child">
                  <CuteAvatar config={member.config} size={110} />
                  <p className="child-label">{member.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* 강아지들 */}
          {dogs.length > 0 && (
            <div className="dogs-row">
              {dogs.map((dog) => (
                <div key={dog.id} className="dog-standalone">
                  {dog.emoji}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
})

FamilyPhoto.displayName = 'FamilyPhoto'

export default FamilyPhoto