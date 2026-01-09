import html2canvas from 'html2canvas'

/**
 * DOM 요소를 이미지로 저장
 * @param {HTMLElement} element - 캡처할 DOM 요소
 * @param {string} filename - 저장할 파일명 (확장자 제외)
 * @returns {Promise<void>}
 */
export const exportAsImage = async (element, filename = '우리가족') => {
  if (!element) {
    throw new Error('캡처할 요소가 없습니다.')
  }

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
      logging: false,
      useCORS: true,
      allowTaint: true
    })

    const link = document.createElement('a')
    link.download = `${filename}_${new Date().getTime()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch (error) {
    console.error('이미지 저장 실패:', error)
    throw new Error('이미지 저장에 실패했습니다.')
  }
}