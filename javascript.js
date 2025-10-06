console.log("wsg");

let body = document.querySelector("body");
let container;

function createSquare (width){
for (let j=0;j<width;j++){
  container = document.createElement("div");
    for (let i=0;i<width;i++){
    let div = document.createElement("div");
    container.style = "display : flex";
    div.style = "border : 1px solid black; width : 16px; height : 16px";
    div.id = "grid";
    div.addEventListener("mouseenter", (event) => {
        event.target.style.backgroundColor = "blue";
      });
    container.appendChild(div);
    }
  body.appendChild(container);
  }
}

let newContainerButton = document.createElement("button");
newContainerButton.textContent = "New Grid";
newContainerButton.addEventListener("click", () => { 
  let grid = document.querySelectorAll("#grid");
  grid.forEach((grid) => grid.remove());
  let answer = prompt("enter a new number (if you go over 100 it will be set to 100)");
  answer = answer >= 100 ? 100 : answer;
  createSquare(answer);  
});
body.appendChild(newContainerButton);

createSquare(16);
