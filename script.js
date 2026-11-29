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

factButton.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factOutput.textContent = facts[randomIndex];
});

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
});

tipButton.addEventListener("click", function () {
    const tip = document.createElement("p");

    tip.textContent = "Порада: дотримуйся правил дорожнього руху в грі!";
    tip.style.color = "#ff8500";
    tip.style.fontSize = "20px";
    tip.style.fontWeight = "bold";
    tip.style.marginTop = "20px";

    factOutput.after(tip);
});

console.log("JavaScript успішно підключено!");