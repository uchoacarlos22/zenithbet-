/**
 * Generates a set of unique random numbers for lotteries.
 * @param count Number of balls/numbers to pick
 * @param max Maximum number (e.g., 60 for Mega-Sena)
 */
export function generateLottoNumbers(count: number, max: number): number[] {
  const numbers = new Set<number>();
  while (numbers.size < count) {
    const num = Math.floor(Math.random() * max) + 1;
    numbers.add(num);
  }
  return Array.from(numbers).sort((a, b) => a - b);
}

/**
 * Weighted Raffle Selector
 */
export interface Participant {
  id: string;
  name: string;
  weight: number;
}

export function calculateWeightedRaffle(participants: Participant[]): Participant | null {
  if (participants.length === 0) return null;
  
  const totalWeight = participants.reduce((sum, p) => sum + p.weight, 0);
  let randomValue = Math.random() * totalWeight;
  
  for (const p of participants) {
    randomValue -= p.weight;
    if (randomValue <= 0) {
      return p;
    }
  }
  return participants[participants.length - 1]; // Fallback
}

/**
 * Generates a bingo card with columns B(1-15) I(16-30) N(31-45) G(46-60) O(61-75).
 * Represents data typically in a 5x5 grid. The center is a STAR or "Free Space".
 */
export function generateBingoCard(): (number | 'STAR')[] {
  const getCol = (min: number, max: number, count: number) => {
    const col = new Set<number>();
    while(col.size < count) col.add(Math.floor(Math.random() * (max - min + 1)) + min);
    return Array.from(col);
  };

  const b = getCol(1, 15, 5);
  const i = getCol(16, 30, 5);
  const n = getCol(31, 45, 4); 
  // We will insert STAR in the middle position (index 2 of the 3rd column)
  const g = getCol(46, 60, 5);
  const o = getCol(61, 75, 5);

  // Return a 1D array representing the 25 cells by rows or columns depending on rendering logic
  // Let's assume standard rendering: Left to Right -> Top to Bottom.
  // B1, I1, N1, G1, O1
  // B2, I2, N2, G2, O2 ...
  const grid: (number | 'STAR')[] = [];
  for (let row = 0; row < 5; row++) {
    grid.push(b[row]);
    grid.push(i[row]);
    
    if (row === 2) {
      grid.push('STAR');
      grid.push(g[row]);
      grid.push(o[row]);
    } else {
      // Because 'n' only has 4 items
      grid.push(n[row < 2 ? row : row - 1]);
      grid.push(g[row]);
      grid.push(o[row]);
    }
  }

  return grid;
}
