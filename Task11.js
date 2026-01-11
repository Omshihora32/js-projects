const random_btn = document.querySelector("#random-btn");
const color_code = document.querySelector("#color-code");
const color_dot = document.querySelectorAll(".color-dot");

function randomHexColor() {
    const chars = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += chars[Math.floor(Math.random() * 16)];
    }
    return color;
}

random_btn.addEventListener("click", function () {
    let color = randomHexColor();
    document.body.style.backgroundColor = color;
    color_code.textContent = color;
});

color_dot.forEach(function (val) {
    val.addEventListener("click", function (e) {
        document.body.style.backgroundColor = e.target.dataset.color;
        color_code.textContent = e.target.dataset.color;
    });
});