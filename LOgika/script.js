document.addEventListener('DOMContentLoaded', () => {
    

let user = {
    name: "Anna",
    age : 14,
    city : "Kyiv"
};

document.querySelector(".info").innerHTML = `My name is ${user.name}, my age is ${user.age}, I live in ${user.city}`
});