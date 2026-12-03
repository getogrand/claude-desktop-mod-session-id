import type { ClientModule } from 'claude-code'

// BesidePrompt 칸은 Button을 받지 않아서, 클릭을 직접 받아 hooks 모듈로 알린다.
// 마우스 커서 모양은 바꿀 수 없어서, 마우스를 올리면 밑줄과 진한 색으로 클릭할 수 있다는 걸 보여 준다
const IdChip: ClientModule<{ text: string }, boolean> = ({ text }, surface) => {
  surface.onPointer(e => {
    if (e.type === 'enter') surface.setState(true)
    else if (e.type === 'leave') surface.setState(false)
    else if (e.type === 'up' && e.button === 'left') surface.post({ copy: true })
  })

  const isHovered = surface.state === true

  return surface.elements.Text({ dimColor: !isHovered, underline: isHovered, children: `${text} ⧉` })
}

export default IdChip
