document.addEventListener('DOMContentLoaded', () => {
    const quiz = confirm("Хочеш пройти квіз з Javascript?")
    if(quiz) {
        let question1 = prompt("Що таке класи?")
        let question2 = prompt("Що повернає prompt() якщо нічого не вписати?")
        let question3 = prompt("Як перевірити чи кнопку натиснули?")
        let question4 = prompt("Як додати змінін до тексту?")
        let question5 = prompt("Яка команда виводить повідомлення в консоль?")
        let question6 = prompt("Яке ключове слово використовується для створення константи?")
        let score = 0
        if(question1 == "Це рецепти для об'єктів") {
            score++
        }
        if(question2 == "null") {
            score++
        }
        if(question3 == "addEventListener()") {
            score++
        }
        if(question4 == "${}") {
            score++
        }
        if(question5 == "console.log()") {
            score++
        }
        if(question6 == "const") {
            score++
        }
        alert(`У тебе ${score}/6.`)
    }
    else {
        alert("Ех. Наступним разом.")
    }
})