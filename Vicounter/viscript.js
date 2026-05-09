document.addEventListener('DOMContentLoaded', () => {
    let counter = document.querySelector(".counter");
    const increaseBtn = document.querySelector(".increase");
    const decreaseBtn = document.querySelector(".decrease");
    const resetBtn = document.querySelector(".reset");
    let count = 0;
    let counter1 = document.querySelector(".counter1");
    const increaseBtn1 = document.querySelector(".increase1");
    const decreaseBtn1 = document.querySelector(".decrease1");
    const resetBtn1 = document.querySelector(".reset1");
    let count1 = 0;

    increaseBtn.addEventListener("click", () => {
        count = count + 1;
        counter.innerHTML = count;
    });

    decreaseBtn.addEventListener("click", () => {
        count = count - 1;
        counter.innerHTML = count;
    });

    resetBtn.addEventListener("click", () => {
        count = 0;
        counter.innerHTML = count;
    });
    increaseBtn1.addEventListener("click", () => {
        count1 = count1 + 1;
        counter1.innerHTML = count1;
    });

    decreaseBtn1.addEventListener("click", () => {
        count1 = count1 - 1;
        counter1.innerHTML = count1;
    });

    resetBtn1.addEventListener("click", () => {
        count1 = 0;
        counter1.innerHTML = count1;
    });

});