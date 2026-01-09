function createGrid(number) {
    const container = document.querySelector(".container");

    for (let i = 0; i < number; i++) {
        const row = document.createElement("div")
        row.classList.add("row")
        for (let j = 0; j < number; j++) {
            const column = document.createElement("div")
            column.classList.add("column")
            row.appendChild(column)
        }
        container.appendChild(row)
    }
}

function hoverTrail() {
    column.style.backgroundColor = "black";
}

function changeGrids() {
    alert("")
}

const grid = document.querySelectorAll(".column");

grid.forEach((column) => {
    column.addEventListener('mouseenter', hoverTrail)
})

createGrid(6)