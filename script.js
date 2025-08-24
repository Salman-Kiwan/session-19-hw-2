document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const mainGridElement = document.getElementById("grid");
  const fragment = document.createDocumentFragment();

  let n = 100;

  for (let i = 0; i < n; i++) {
    const tile = document.createElement("div");
    tile.classList.add(
      "tiles",
      "bg-neutral-800",
      "hover:bg-green-200",
      "transition-colors",
      "duration-200",
      "text-gray-500"
    );
    tile.id = `tile-${i}`; // ✅ fixed
    fragment.appendChild(tile);
  }

  mainGridElement.appendChild(fragment);

  // choose "start" tiles at every 10%
  let start = [];
  let step = Math.floor(n * 0.1); // 10% of grid
  for (let i = 0; i < n; i++) {
    if (i % step === 0) start.push(i);
  }

  console.log("start tiles:", start);

  // pick random start tile
  let startingTile = `tile-${start[Math.floor(Math.random() * start.length)]}`;
  console.log("chosen start tile:", startingTile);

  const startTile = document.getElementById(startingTile);
  startTile.classList.add("bg-green-500");
  startTile.classList.remove("bg-neutral-800");
});
