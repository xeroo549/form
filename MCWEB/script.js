document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById("buybtn")
    const desc = document.querySelector("p")
    
    
    desc.addEventListener("click", function () {
        desc.innerHTML="Скоро ви ввійдете в світ Minecraft";
        desc.style.color="#588157";
        
        
    });
    btn.addEventListener("click", function () {
        alert("Ваша гра скоро завантижиться")
    })
});