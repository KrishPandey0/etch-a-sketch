const container = document.querySelector("#container");
container.style.display = "flex";
container.style.width = "800px";
container.style.flexWrap = "wrap";
const body = document.querySelector("body");
body.style.margin = "0";
const button = document.querySelector("button");
let size = 16;
button.addEventListener("click", () => {
    container.replaceChildren();
    size = Number(prompt("How many squares per side?"));

    for (let i = 0; i < size; i++) {
    for(let j = 0; j < size; j++) {
        const div = document.createElement("div");
        div.style.backgroundColor = "cyan";
        div.style.width = `${100  / size}%`;
        div.style.aspectRatio = "1 / 1";
        div.style.boxSizing = "border-box";
        div.style.border = "1px solid black";
        container.appendChild(div);
    }
}
})



container.addEventListener("mouseover", (e) => e.target.style.backgroundColor = "black");
