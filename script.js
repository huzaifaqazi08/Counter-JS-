let count = 0;

const countEl = document.getElementById("count");
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");

document.getElementById("reset").addEventListener("click", function () {
    count = 0;
    countEl.textContent = count;
    subtractBtn.style.display = "none";
});

if (count > 0) {
    subtractBtn.style.display = "block";
}
else {
    subtractBtn.style.display = "none";
}

addBtn.addEventListener("click", function () {
    count++;
    countEl.textContent = count;

    if (count > 0) {
        subtractBtn.style.display = "block";
    }
});

subtractBtn.addEventListener("click", function () {
    count--;
    countEl.textContent = count;

    if (count <= 0) {
        subtractBtn.style.display = "none";
    }
});