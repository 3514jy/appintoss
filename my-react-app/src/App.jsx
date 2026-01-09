import { useState, useRef } from 'react'
import CuteAvatar from './components/CuteAvatar/CuteAvatar'
import CustomizePanel from './components/CustomizePanel/CustomizePanel'
import FamilyPhoto from './components/FamilyPhoto/FamilyPhoto'
import { getDefaultConfigByGender, getMomDefaultConfig, DOG_TYPES } from './constants/avatarOptions'
import { exportAsImage } from './utils/imageExport'
import './App.css'

function App() {
  // 단계: 'select' (구성원 선택) -> 'customize' (특징 선택) -> 'complete' (완성/액자)
  const [step, setStep] = useState('select')
  const [family, setFamily] = useState([])
  const [currentMember, setCurrentMember] = useState(null)
  const familyPhotoRef = useRef(null)

  // 구성원 추가
  const addMember = (memberType) => {
    const isMale = memberType === '아빠' || memberType === '오빠' || memberType === '남동생'
    const newMember = {
      id: Date.now(),
      type: memberType === '아빠' || memberType === '엄마' ? memberType : '자녀',
      label: memberType,
      config: memberType === '엄마' ? getMomDefaultConfig() : getDefaultConfigByGender(isMale)
    }

    setCurrentMember(newMember)
    setStep('customize')
  }

  // 강아지 추가
  const addDog = () => {
    const newDog = {
      id: Date.now(),
      type: '강아지',
      label: '강아지',
      emoji: DOG_TYPES[0],
      heldBy: null
    }

    setCurrentMember(newDog)
    setStep('customize')
  }

  // 구성원 저장
  const saveMember = () => {
    setFamily([...family, currentMember])
    setCurrentMember(null)
    setStep('select')
  }

  // 구성원 삭제
  const deleteMember = (id) => {
    setFamily(family.filter(m => m.id !== id))
  }

  // 구성원 수정
  const updateCurrentMember = (updates) => {
    setCurrentMember({ ...currentMember, ...updates })
  }

  // 완성하기
  const completeFamily = () => {
    setStep('complete')
  }

  // 다시 편집
  const editFamily = () => {
    setStep('select')
  }

  // 이미지 저장
  const saveAsImage = async () => {
    try {
      await exportAsImage(familyPhotoRef.current, '우리가족')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="app-container">
      <h1 className="app-title">사랑이내 가족사진</h1>

      {/* 단계 1: 구성원 선택 */}
      {step === 'select' && (
        <>
          <div className="button-container">
            <h2 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '24px' }}>
              가족 구성원을 선택해주세요
            </h2>

            <div className="button-group">
              <button className="btn-primary btn-dad" onClick={() => addMember('아빠')}>
                👨 아빠
              </button>
              <button className="btn-primary btn-mom" onClick={() => addMember('엄마')}>
                👩 엄마
              </button>
            </div>

            <div className="button-group">
              <button className="btn-child btn-child-brother" onClick={() => addMember('오빠')}>
                👦 오빠
              </button>
              <button className="btn-child btn-child-sister" onClick={() => addMember('언니')}>
                👧 언니
              </button>
              <button className="btn-child btn-child-younger-brother" onClick={() => addMember('남동생')}>
                👦 남동생
              </button>
              <button className="btn-child btn-child-younger-sister" onClick={() => addMember('여동생')}>
                👧 여동생
              </button>
            </div>

            <div className="button-group">
              <button className="btn-child btn-dog" onClick={addDog}>
                🐶 강아지
              </button>
            </div>
          </div>

          {/* 현재까지 추가한 구성원 */}
          {family.length > 0 && (
            <div style={{ marginTop: '40px' }}>
              <h3 style={{ textAlign: 'center', marginBottom: '20px' }}>
                추가된 구성원 ({family.length}명)
              </h3>
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {family.map((member) => (
                  <div
                    key={member.id}
                    style={{
                      textAlign: 'center',
                      padding: '15px',
                      background: '#fff',
                      borderRadius: '12px',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      position: 'relative'
                    }}
                  >
                    {member.type === '강아지' ? (
                      <div style={{ fontSize: '48px' }}>{member.emoji}</div>
                    ) : (
                      <CuteAvatar config={member.config} size={80} />
                    )}
                    <p style={{ marginTop: '8px', fontWeight: 'bold' }}>{member.label}</p>
                    <button
                      onClick={() => deleteMember(member.id)}
                      style={{
                        position: 'absolute',
                        top: '5px',
                        right: '5px',
                        background: '#E74C3C',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: 'center', marginTop: '30px' }}>
                <button className="btn-save" onClick={completeFamily}>
                  가족 사진 완성하기
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* 단계 2: 특징 선택 */}
      {step === 'customize' && currentMember && (
        <CustomizePanel
          member={currentMember}
          onUpdate={updateCurrentMember}
          onSave={saveMember}
          onCancel={() => {
            setCurrentMember(null)
            setStep('select')
          }}
        />
      )}

      {/* 단계 3: 완성 (액자) */}
      {step === 'complete' && (
        <>
          <FamilyPhoto ref={familyPhotoRef} family={family} />

          <div style={{ textAlign: 'center', marginTop: '30px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button
              onClick={editFamily}
              style={{
                padding: '16px 40px',
                fontSize: '18px',
                fontWeight: 'bold',
                background: '#95A5A6',
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                cursor: 'pointer'
              }}
            >
              다시 편집하기
            </button>
            <button onClick={saveAsImage} className="btn-save">
              가족 사진 저장하기
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default App