export function assert(ok, message) {
  if (!ok) throw new RangeError(message)
}
const lines = (s) =>
  s
    .trim()
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean)
function number(s, min = 0, max = 1e6) {
  const n = Number(s)
  assert(
    typeof s === 'string' &&
      s.trim() &&
      Number.isFinite(n) &&
      n >= min &&
      n <= max,
    'Expected a number between ' + min + ' and ' + max,
  )
  return n
}
function integer(s, min = 0, max = 1000000) {
  const value = number(s, min, max)
  assert(Number.isInteger(value), 'Expected a whole number')
  return value
}
function fields(s, n, sep = '|') {
  const a = s.split(sep).map((x) => x.trim())
  assert(
    a.length === n && a.every(Boolean),
    'Expected ' + n + ' fields separated by ' + sep,
  )
  return a
}
export function compute(input) {
  const [head, ...parts] = lines(input),
    total = integer(head, 1, 100000000)
  const people = parts.map((s, i) => {
    const [name, w] = fields(s, 2)
    return { name, w: integer(w, 1), i }
  })
  assert(
    people.length && new Set(people.map((p) => p.name)).size === people.length,
    'Use distinct names',
  )
  const weights = people.reduce((s, p) => s + p.w, 0)
  let left = total
  for (const p of people) {
    const value = p.w * total
    p.cents = Math.floor(value / weights)
    p.rem = value % weights
    left -= p.cents
  }
  for (const p of [...people]
    .sort((a, b) => b.rem - a.rem || a.i - b.i)
    .slice(0, left))
    p.cents++
  return {
    summary: total + ' cents allocated',
    columns: ['Person', 'Weight', 'Cents'],
    rows: people.map((p) => [p.name, p.w, p.cents]),
  }
}
export const example = '10001\nAlex | 2\nKim | 1\nLou | 1'
