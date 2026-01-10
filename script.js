function createGrid(number) {
    const container = document.querySelector(".container");

    for (let i = 0; i < number; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < number; j++) {
            const column = document.createElement("div");
            column.classList.add("column");
            column.addEventListener('mouseenter', hoverTrail)
            row.appendChild(column);
        }
        container.appendChild(row);
    }
}

function removeGrids(){
    console.log("check")
    const container = document.querySelector(".container")
    container.innerHTML = ''
}

function hoverTrail(e) {

    const randomR = Math.floor(Math.random() * 256);
    const randomG = Math.floor(Math.random() * 256);
    const randomB = Math.floor(Math.random() * 256);
    
    e.target.style.backgroundColor = `rgb(${randomR}, ${randomG}, ${randomB})`;
}

function changeGrids() {
    while (true){
    let number = prompt("Number of grids:");
        if (number > 0 && number < 101) {
            removeGrids()
            createGrid(number);
            break;
        }
    }
    
}

const btn = document.querySelector(".adjust");
btn.onclick = changeGrids

createGrid(16)