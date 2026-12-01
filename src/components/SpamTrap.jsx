// A hidden "trap" field for spam bots. People never see it (it's off screen,
// skipped by the Tab key and hidden from screen readers), but bots that fill
// in every field tick it. Forms check isBot(form) first and, if it's ticked,
// show their normal thank-you without sending anything.
export default function SpamTrap() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>
        Leave this box unticked
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

export const isBot = (form) => Boolean(form?.elements?.botcheck?.checked)
