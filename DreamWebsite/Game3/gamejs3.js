
function getJsonCookie(cookieName) {
    const allCookies = document.cookie.split('; ');

    const targetCookie = allCookies.find(row => row.startsWith(cookieName + '='));

    if (targetCookie) {
        const encodedData = targetCookie.split('=')[1];
        return JSON.parse(decodeURIComponent(encodedData));
    }
    return null;
}

// 2. Універсальна функція для збереження будь-яких даних (масивів/об'єктів) у Cookie
function saveJsonCookie(cookieName, data, seconds) {
  const jsonString = JSON.stringify(data);
  const safeString = encodeURIComponent(jsonString);
  document.cookie = `${cookieName}=${safeString}; max-age=${seconds}; path=/`;
}


    
document.addEventListener('DOMContentLoaded', function () {
    let wishForm = document.querySelector("#wish-form")
    let wishName = document.querySelector("#wish-name")
    let wishLink = document.querySelector("#wish-link")
    let wishPrice = document.querySelector("#wish-price")
    let wishContainer = document.querySelector("#wish-list-container")
    
    let wishes = []
    loadFromStorage()
    renderWishes()
    wishForm.addEventListener('submit', function(event) {
        event.preventDefault()
        const newWish = {name: wishName.value,
        link: wishLink.value,
        price: wishPrice.value}
        wishes.push(newWish)
        renderWishes()
        saveToStorage()
        wishForm.reset()
    })
    
        
    function renderWishes() {
    wishContainer.innerHTML = ''

    for(let i = 0; i < wishes.length; i++) {
        let wish = wishes[i];

        let wishHTML = `<div class="wish-item">
            <h3>${wish.name}</h3>
            ${wish.price && `<p>${wish.price} грн</p>`}
            ${wish.link && `<a class="shop-btn" target="_blank" href="${wish.link}">До магазину</a>`}
        </div>`

        wishContainer.innerHTML += wishHTML
    }
}

    function saveToStorage() {
        saveJsonCookie('SavedWishes', wishes, 3600)
    }
    
    function loadFromStorage() {
        let savedCookies = getJsonCookie('SavedWishes')
        if(savedCookies) {
            wishes = savedCookies
            renderWishes()
        }
    }
});