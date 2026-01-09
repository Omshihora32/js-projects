const count = document.querySelector("#count");
const increseBtn = document.querySelector("#IncreseBtn");
const resetBtn = document.querySelector("#ResetBtn");
const decreseBtn = document.querySelector("#DecreseBtn");
let dummycount = 0;

function UpdateUi(){
    count.textContent = dummycount;
    count.classList.remove("positive", "negative");
    if (dummycount > 0) count.classList.add("positive");
    if (dummycount < 0) count.classList.add("negative");
}

increseBtn.addEventListener("click", function () {
    dummycount++;
    UpdateUi();
});

decreseBtn.addEventListener("click", function () {
    dummycount--;
    UpdateUi();
});

resetBtn.addEventListener("click", function () {
    dummycount = 0;
    UpdateUi();
});