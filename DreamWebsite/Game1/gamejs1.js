document.addEventListener('DOMContentLoaded', () => {    
    const sustext = document.querySelector(".sustext")
    const container = document.querySelector(".text")
    const startBtn = document.querySelector(".start-btn")
    const loserBtn = document.querySelector(".loser-btn")

    let text = ""
    
    startBtn.onclick = () => {
        startBtn.style.display = "None"
        sustext.style.display = "None"
        loserBtn.style.display = "flex"
        

        const total = 370;
        const randomIndex = Math.floor(Math.random() * total);
        let items = Array(total).fill("Find the odd one. ");
        items[randomIndex] = "Find the odd one. "



        let htmlItems = [];
        for (let i = 0; i < items.length; i++) {
            if (i === randomIndex) {
                htmlItems.push(`<span class="odd">${items[i]}</span>`);
            } else {
                htmlItems.push(`<span>${items[i]}</span>`);
            }
        }
        container.innerHTML = htmlItems.join("");  
        const oddSpan = document.querySelector(".odd");
        oddSpan.onclick = () => {
            container.innerHTML = `<a href="./DreamWebsite/dreamhtml.html">YOU WIN!</a>`;
            setTimeout()
        }
        loserBtn.onclick = () => {
            const oddSpan = document.querySelector(".odd");
            oddSpan.classList.add("pulse");
        }
    };
});