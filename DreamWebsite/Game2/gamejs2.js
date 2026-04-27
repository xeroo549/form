document.addEventListener('DOMContentLoaded', () => {    
    const buttons = document.querySelectorAll("button")
    let cur_player = "X"
    buttons.forEach(button => {
        button.onclick = () => {
            button.innerHTML = cur_player
            if(cur_player === "X") {
                button.innerHTML = "X"
                button.style.color = "red"
                cur_player = "O"
            } else {
                button.innerHTML = "O"
                button.style.color = "blue"
                cur_player = "X"
            }
        }
    })
});