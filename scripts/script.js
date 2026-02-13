    const ROWS = 12;
    const COLS = 12;
    const CHAIN_DELAY = 50; // ms

    const images = [
        "./images/RedGeedrone.png",
        "./images/BlueGeedrone.png",
        "./images/YellowGeedrone.png",
        "./images/GreenGeedrone.png"
    ];

    const gridElement = document.getElementById("gameBoard");
    const grid = [];

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function createBoard() {
        for (let y = 0; y < ROWS; y++) {
            const rowEl = document.createElement("tr");
            const rowData = [];

            for (let x = 0; x < COLS; x++) {
                const drone = document.createElement("td");
                const icon = document.createElement("img");

                const type = Math.floor(Math.random() * images.length);
                icon.src = images[type];

                drone.appendChild(icon);
                rowEl.appendChild(drone);

                const cellData = {
                    x, y,
                    type,
                    cleared: false,
                    td: drone,
                    img: icon
                };

                drone.addEventListener("click", () => {
                    if (!cellData.cleared) {
                        triggerChain(cellData);
                    }
                });

                rowData.push(cellData);
            }

            grid.push(rowData);
            gridElement.appendChild(rowEl);
        }
    }

    async function triggerChain(startCell) {
        const targetType = startCell.type;
        const queue = [startCell];

        while (queue.length > 0) {
            const cell = queue.shift();

            if (cell.cleared || cell.type !== targetType)
                continue;

            cell.cleared = true;
            cell.img.style.visibility = "hidden";

            await sleep(CHAIN_DELAY);

            const neighbors = getNeighbors(cell.x, cell.y);

            for (const n of neighbors) {
                if (!n.cleared && n.type === targetType) {
                    queue.push(n);
                }
            }
        }
    }

    function getNeighbors(x, y) {
        const result = [];

        if (y > 0) result.push(grid[y - 1][x]);      // up
        if (y < ROWS - 1) result.push(grid[y + 1][x]); // down
        if (x > 0) result.push(grid[y][x - 1]);      // left
        if (x < COLS - 1) result.push(grid[y][x + 1]); // right

        return result;
    }

    createBoard();