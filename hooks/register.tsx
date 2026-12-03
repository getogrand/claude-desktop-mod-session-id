import type { Register } from 'claude-code'

const PANE = 'session-id'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'session-id',
      description: '세션 ID와 Copy 버튼 pane 열기',
    })

    return next(e)
  })

  // 프롬프트 오른쪽 칸. Desktop은 SessionMode에 덧붙인 라벨을 그리지 않아서 여기로 옮겼다
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const id = await $.session.id()
    const full = `session ${id}`
    // 2칸은 칩 뒤의 " ⧉"
    const text = full.length + 2 <= e.props.maxColumns ? full : id.slice(0, 8)
    // Client는 terminal과 desktop에만 있다
    if (text.length + 2 > e.props.maxColumns || (e.surface !== 'terminal' && e.surface !== 'desktop')) return next(e)

    const { Client } = $.ui.resolve(e)

    return <Client key="id-chip" module="./id-chip.ts" props={{ text }} />
  })

  on('ui.message', { component: 'BesidePrompt' }, async ($, e, next) => {
    const r = await $.ui.copy({ text: await $.session.id(), surface: e.surface })
    $.ui.toast(r.isCopied ? '세션 ID를 복사했어요' : `복사 실패: ${r.reason}`)

    return next(e)
  })

  on('command.run', { command: 'session-id' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Session ID', placement: 'widget' })

    return { text: `세션 ID: ${await $.session.id()}` }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const id = await $.session.id()
    const { Box, Button, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column">
        <Text>{id}</Text>
        <Button
          key="copy"
          label="Copy"
          onPress={async press => {
            const r = await $.ui.copy({ text: id, surface: press.surface })
            $.ui.toast(r.isCopied ? '세션 ID를 복사했어요' : `복사 실패: ${r.reason}`)
          }}
        />
      </Box>
    )
  })
}
