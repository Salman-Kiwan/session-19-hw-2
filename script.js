document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const mainGridElement = document.getElementById("grid");
  const fragment = document.createDocumentFragment();

  const gridSize = 10;
  const gap = 4;
  const totalTiles = gridSize * gridSize;
  const totalSize = 550;
  const tileSize = calculateTileSize(totalSize, gridSize, gap);

  mainGridElement.style.width = `${totalSize}px`;
  mainGridElement.style.height = `${totalSize}px`;
  mainGridElement.style.display = "grid";
  mainGridElement.style.gridTemplateColumns = `repeat(${gridSize}, ${tileSize}px)`;
  mainGridElement.style.gridTemplateRows = `repeat(${gridSize}, ${tileSize}px)`;
  mainGridElement.style.gap = `${gap}px`;

  for (let i = 0; i < totalTiles; i++) {
    const tile = document.createElement("div");
    tile.classList.add(
      "tiles",
      "bg-neutral-800",
      "hover:bg-green-200",
      "transition-colors",
      "duration-200",
      "text-gray-500"
    );
    tile.style.width = `${tileSize}px`;
    tile.style.height = `${tileSize}px`;
    tile.id = `tile-${i}`;
    fragment.appendChild(tile);
  }

  mainGridElement.appendChild(fragment);

  // Green Tile (Start)
  let start = [];
  for (let i = 0; i < totalTiles; i++) {
    if (i % gridSize === 0) start.push(i);
  }

  console.log("start tiles:", start);

  let startingIndex = start[Math.floor(Math.random() * start.length)];
  let startingTile = `tile-${startingIndex}`;
  console.log("chosen start tile:", startingTile);

  const startTile = document.getElementById(startingTile);
  if (startTile) {
    startTile.classList.add("bg-green-500");
    startTile.classList.remove("bg-neutral-800");
  }

  // Red Tile (End)
  let end = [];
  for (let i = 0; i < totalTiles; i++) {
    if (i % gridSize === gridSize - 1) {
      end.push(i);
    }
  }
  console.log("end tiles:", end);

  let endingIndex = end[Math.floor(Math.random() * start.length)];
  let endingTile = `tile-${endingIndex}`;
  console.log("chosen end tile:", endingTile);

  const endTile = document.getElementById(endingTile);
  if (endTile) {
    endTile.classList.add("bg-red-500");
    endTile.classList.remove("bg-neutral-800");
  }

  // RANDOM PATH from green to red
  const visited = new Set();
  const path = [];

  function indexToCoord(i) {
    return [Math.floor(i / gridSize), i % gridSize];
  }

  function coordToIndex(r, c) {
    return r * gridSize + c;
  }

  function getNeighbors(i) {
    const [r, c] = indexToCoord(i);
    const neighbors = [];

    if (r > 0) neighbors.push(coordToIndex(r - 1, c)); // up
    if (r < gridSize - 1) neighbors.push(coordToIndex(r + 1, c)); // down
    if (c > 0) neighbors.push(coordToIndex(r, c - 1)); // left
    if (c < gridSize - 1) neighbors.push(coordToIndex(r, c + 1)); // right

    return neighbors.filter((n) => !visited.has(n));
  }

  function manhattanDist(a, b) {
    const [ar, ac] = indexToCoord(a);
    const [br, bc] = indexToCoord(b);
    return Math.abs(ar - br) + Math.abs(ac - bc);
  }

  function guidedWalk(current, end) {
    if (current === end) return true;
    visited.add(current);
    path.push(current);

    let neighbors = getNeighbors(current);

    // sort neighbors by distance to end (smallest first)
    neighbors.sort((a, b) => manhattanDist(a, end) - manhattanDist(b, end));

    // optional: pick one of the top 2 closest to keep slight randomness
    if (neighbors.length > 2) {
      neighbors = neighbors.slice(0, 2);
      neighbors.sort(() => Math.random() - 0.5); // shuffle top 2
    }

    for (let next of neighbors) {
      if (guidedWalk(next, end)) return true;
    }

    path.pop(); // backtrack
    return false;
  }

  const found = guidedWalk(startingIndex, endingIndex);

  if (found) {
    for (let i of path) {
      if (i !== startingIndex && i !== endingIndex) {
        const tile = document.getElementById(`tile-${i}`);
        tile.classList.remove("bg-neutral-800");
        tile.style.backgroundColor = "yellow"; // path color
      }
    }
  } else {
    console.warn("No path found.");
  }

  function calculateTileSize(totalSize, gridSize, gap) {
    return (totalSize - (gridSize - 1) * gap) / gridSize;
  }
});
