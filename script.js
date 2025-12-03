const container = document.querySelector(".container");
let isDrawing = false;
let currentTool = "draw";

const eraseBtn = document.querySelector("#eraseBtn");
const drawBtn = document.querySelector("#drawBtn");
const rainbowBtn = document.querySelector("#rainbowBtn");
const changeGridBtn = document.querySelector("#changeGridBtn");
const hideGridBtn = document.querySelector("#hideGridBtn");

//Color picker button
const colorBtn = document.getElementById("colorBtn");
const colorInput = document.getElementById("colorInput");
const colorIcon = document.getElementById("colorIcon");

function makeGrid() {
    for (let i = 0; i < 16; i++) {
        for (let j = 0; j < 16; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            container.appendChild(cell);       
        }
    }
}
makeGrid();

//Logic to draw
container.addEventListener("mousedown", (event) => {
    isDrawing = true;
})
window.addEventListener("mouseup", (event) =>{
    isDrawing = false;
})
container.addEventListener("mouseover", (event) => {
    if (isDrawing && event.target.classList.contains("cell")) {
        if (currentTool === "draw"){
            event.target.style.backgroundColor = "black";
        } else if (currentTool === "erase") {
            event.target.style.backgroundColor = "white";
        } else if (currentTool === "rainbow") {
            let r = Math.floor(Math.random() * 256);
            let g = Math.floor(Math.random() * 256);
            let b = Math.floor(Math.random() * 256);
            let randomColor = `rgb(${r}, ${g}, ${b})`;
            event.target.style.backgroundColor = randomColor;
        } else if (currentTool === "colorPicked") {
            event.target.style.backgroundColor = colorInput.value;
        }
    }
})

//Drawing buttons
drawBtn.addEventListener("click", () => {
    currentTool = "draw";
})
eraseBtn.addEventListener("click", () => {
    currentTool = "erase";
})
rainbowBtn.addEventListener("click", () => {
    currentTool = "rainbow";
})
hideGridBtn.addEventListener("click", () => {
    container.classList.toggle("nogrid");
    if (container.classList.contains("nogrid")) {
        hideGridBtn.textContent = "✅ Show grid";
    } else {
        hideGridBtn.textContent = "🚫 Hide grid";
    }
})
//Color Picker
colorBtn.addEventListener("click", () => {
    colorInput.click();
    currentTool = "colorPicked";
})

function changeGrid() {
    let result = parseInt(prompt("Choose the size of the new grid: (Max 100)"));
    if (result <= 100) {
        container.innerHTML = "";
        for (let i = 0; i < result; i++) {
            for (let j = 0; j < result; j++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");

                let cellSize = 960 / result;
                cell.style.width = `${cellSize}px`;
                cell.style.height = `${cellSize}px`;

                container.appendChild(cell);  
            }
        }
    } else {
        alert("You must write a number.")
    }
}
changeGridBtn.addEventListener("click", changeGrid);