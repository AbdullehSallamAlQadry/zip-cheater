export type Location = [number, number];

function findStartEndCells(grid: (number|null)[][]): [Location, Location] {
  const [height, width] = [grid.length, grid[0].length]; 
  const minCell = 1;
  let maxCell = Number.NEGATIVE_INFINITY; 
  let startLoc: Location = [0, 0];
  let endLoc: Location = [0, 0];

  for (let hi = 0; hi < height; hi++) {
    for (let wi = 0; wi < width; wi++) {
      const cellValue = grid[hi][wi];
      if (cellValue !== null) {
        if (cellValue === minCell) {
          startLoc = [hi, wi];
        } else if (cellValue > maxCell) {
          maxCell = cellValue;
          endLoc = [hi, wi];
        }
      }
    }
  }
  return [startLoc, endLoc];
}

export default function zipSolver(grid: (number|null)[][], barriers: Location[][]): Location[] | null {
  const [startLoc, endLoc] = findStartEndCells(grid);
  const [height, width] = [grid.length, grid[0].length];
  const num_cells = height * width;
  let finalPath: Location[] | null = null;

  let iterations = 0;
  const MAX_ITERATIONS = 50000000000;

  const visited = Array.from({ length: height }, () => Array(width).fill(false));
  visited[startLoc[0]][startLoc[1]] = true;

  const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  const getDirIndex = (dr: number, dc: number): number => {
    if (dr === -1) return 0;
    if (dr === 1) return 1;
    if (dc === -1) return 2;
    if (dc === 1) return 3;
    return -1;
  };

  const isBlocked = Array.from({ length: height }, () =>
    Array.from({ length: width }, () => Array(4).fill(false))
  );

  for (const b of barriers) {
    const [p1, p2] = b;
    const d1 = getDirIndex(p2[0] - p1[0], p2[1] - p1[1]);
    if (d1 !== -1) isBlocked[p1[0]][p1[1]][d1] = true;

    const d2 = getDirIndex(p1[0] - p2[0], p1[1] - p2[1]);
    if (d2 !== -1) isBlocked[p2[0]][p2[1]][d2] = true;
  }

  function backTracking(currNum: number, currPos: Location, currPath: Location[]): boolean {
    iterations++;
    if (iterations > MAX_ITERATIONS) return false;

    if (currPos[0] === endLoc[0] && currPos[1] === endLoc[1]) {
      if (currPath.length === num_cells) {
        finalPath = [...currPath]; 
        return true;
      }
      return false;
    }

    const [r, c] = currPos;
    const candidates = [];

    for (let i = 0; i < 4; i++) {
      const [diff_h, diff_w] = DIRS[i];
      const nr = r + diff_h;
      const nc = c + diff_w;

      if (nr >= 0 && nr < height && nc >= 0 && nc < width && !visited[nr][nc]) {
        if (isBlocked[r][c][i]) continue;

        const nextCellValue = grid[nr][nc];
        if (nextCellValue !== null && nextCellValue !== currNum + 1) continue;

        let freeNeighbors = 0;
        for (let j = 0; j < 4; j++) {
          const nnr = nr + DIRS[j][0];
          const nnc = nc + DIRS[j][1];
          if (nnr >= 0 && nnr < height && nnc >= 0 && nnc < width && !visited[nnr][nnc] && !isBlocked[nr][nc][j]) {
            freeNeighbors++;
          }
        }

        candidates.push({ nr, nc, nextCellValue, freeNeighbors });
      }
    }
    candidates.sort((a, b) => a.freeNeighbors - b.freeNeighbors);

    for (const { nr, nc, nextCellValue } of candidates) {
      const nextNum = nextCellValue !== null ? currNum + 1 : currNum;

      visited[nr][nc] = true;
      currPath.push([nr, nc]);

      if (backTracking(nextNum, [nr, nc], currPath)) return true;

      currPath.pop();
      visited[nr][nc] = false;
    }

    return false;
  }

  backTracking(1, startLoc, [startLoc]);
  return finalPath;
}