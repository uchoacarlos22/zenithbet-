export function randomUniqueNumbers(count: number, max: number) {
  const numbers = new Set<number>()
  while (numbers.size < count) {
    const n = Math.floor(Math.random() * max) + 1
    numbers.add(n)
  }
  return Array.from(numbers)
}

export function buildBingoCard() {
  const numbers = randomUniqueNumbers(24, 75).sort((a, b) => a - b)
  const card = [] as Array<{ value: number | 'FREE'; marked: boolean }>;
  let index = 0
  for (let i = 0; i < 25; i++) {
    if (i === 12) card.push({ value: 'FREE', marked: true })
    else card.push({ value: numbers[index++] as number, marked: false })
  }
  return card
}

export function checkBingo(card: Array<{ value: number | 'FREE'; marked: boolean }>) {
  const grid = [] as Array<Array<{ value: number | 'FREE'; marked: boolean }> >
  for (let i = 0; i < 5; i++) {
    grid.push(card.slice(i * 5, i * 5 + 5))
  }
  const rows = grid.some(row => row.every(cell => cell.marked))
  const cols = grid[0].some((_c, colIndex) => grid.every(row => row[colIndex].marked))
  const diag1 = [0,1,2,3,4].every(i => grid[i][i].marked)
  const diag2 = [0,1,2,3,4].every(i => grid[i][4-i].marked)
  return rows || cols || diag1 || diag2
}
