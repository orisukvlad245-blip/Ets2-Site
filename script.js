const facts = [
    "У Euro Truck Simulator 2 можна подорожувати багатьма країнами Європи.",
    "У грі можна створити власну транспортну компанію.",
    "Можна купувати вантажівки та наймати водіїв.",
    "У грі можна налаштовувати зовнішній вигляд вантажівки."
];

const factButton = document.getElementById("factButton");
const factOutput = document.getElementById("factOutput");
const themeButton = document.getElementById("themeButton");
const tipButton = document.getElementById("tipButton");

// Цікавий факт
factButton.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factOutput.textContent = facts[randomIndex];
});

// Зміна теми
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
});

// Показ поради
tipButton.addEventListener("click", function () {
    let tip = document.getElementById("newTip");

    if (!tip) {
        tip = document.createElement("p");
        tip.id = "newTip";
        tip.textContent = "Порада: дотримуйся правил дорожнього руху в грі!";
        factOutput.after(tip);
    }
});

// Мобільне меню
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");
});

// Закриття меню після натискання на посилання
const navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("active");
    });
});

console.log("JavaScript успішно підключено!");