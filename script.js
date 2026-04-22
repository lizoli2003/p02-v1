const canvas = document.getElementById("canvas");

const images = [];

for (let i = 1; i <= 20; i++) {
    images.push(`images/photo${i}.jpg`);
}

// Génération images
images.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.classList.add("image");

    const x = Math.random() * 4800;
    const y = Math.random() * 4800;

    const size = 100 + Math.random() * 200;
    const rotation = Math.random() * 40 - 20;

    img.style.left = x + "px";
    img.style.top = y + "px";
    img.style.width = size + "px";
    img.style.height = size + "px";
    img.style.transform = `rotate(${rotation}deg)`;

    canvas.appendChild(img);
});

// Drag
let isDragging = false;
let startX, startY;
let offsetX = 0, offsetY = 0;

document.addEventListener("mousedown", (e) => {
    isDragging = true;
    startX = e.clientX - offsetX;
    startY = e.clientY - offsetY;
});

document.addEventListener("mouseup", () => {
    isDragging = false;
});

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    offsetX = e.clientX - startX;
    offsetY = e.clientY - startY;

    canvas.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
});