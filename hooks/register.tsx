import type { Register } from 'claude-code'

export const register: Register = on => {
  // The slot right of the prompt. Moved here because Desktop doesn't draw labels appended to SessionMode
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const id = await $.session.id()
    const full = `session ${id}`
    // The 2 columns are the " ⧉" after the chip
    const text = full.length + 2 <= e.props.maxColumns ? full : id.slice(0, 8)
    // Client exists only on terminal and desktop
    if (text.length + 2 > e.props.maxColumns || (e.surface !== 'terminal' && e.surface !== 'desktop')) return next(e)

    const { Client } = $.ui.resolve(e)

    return <Client key="id-chip" module="./id-chip.ts" props={{ text }} />
  })

  on('ui.message', { component: 'BesidePrompt' }, async ($, e, next) => {
    const r = await $.ui.copy({ text: await $.session.id(), surface: e.surface })
    $.ui.toast(r.isCopied ? 'Copied the session ID' : `Copy failed: ${r.reason}`)

    return next(e)
  })
}
