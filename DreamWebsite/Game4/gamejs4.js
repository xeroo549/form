document.addEventListener('DOMContentLoaded', () => {   
    let feed_btn = document.querySelector("#feed-btn")
    let play_btn = document.querySelector("#play-btn")
    let pet_name = document.querySelector("#pet-name")
    let hunger_stat = document.querySelector("#hunger-stat")
    let happiness_stat = document.querySelector("#happiness-stat")
    let shop_btn = document.querySelector(".shop-btn")
    class Pet{
        constructor(name) {
            this.name = name
            this.hunger = 50
            this.happiness = 50
        }
        feed() {
            if(this.hunger < 100) {
                this.hunger += 10
            }
            else {
                this.hunger = 100
            }

            this.updateDisplay()
        }
        hungrier() {
            if(this.hunger > 0) {
                this.hunger -= 10
            }
            else {
                this.hunger = 0
            }
            this.updateDisplay()
        }
        play() {
            if(this.happiness < 100) {
                this.happiness += 10
            }
            else {
                this.happiness = 100
            }
            this.updateDisplay()
        }
        sadder() {
            if(this.happiness > 0) {
                this.happiness -= 10
            }
            else {
                this.happiness = 0
            }
            this.updateDisplay()
        }
        updateDisplay() {
            pet_name.innerHTML = this.name
            hunger_stat.innerHTML = this.hunger
            happiness_stat.innerHTML = this.happiness
            if(this.happiness > 80) {
                document.querySelector('#pet-img').src = '../Images/Game4/cat_happy.png'
            }
            else {
                document.querySelector('#pet-img').src = '../Images/Game4/cat_sad.png'
            }
        }
        
        
    }
    const myPet = new Pet("Кошеня")
    
    
    
    myPet.updateDisplay()

    setInterval(() => myPet.sadder(), 5000)
    setInterval(() => myPet.hungrier(), 2000)

    feed_btn.addEventListener("click", function() {
        myPet.feed()
        myPet.updateDisplay()
    })
    play_btn.addEventListener("click", function() {
        myPet.play()
        myPet.updateDisplay()
    })


});