import type { ClientModule } from 'claude-code'

// The BesidePrompt slot doesn't accept a Button, so this takes the click itself and posts it to the hooks module.
// The mouse cursor can't be changed, so hovering shows an underline and stronger color to signal it's clickable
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
