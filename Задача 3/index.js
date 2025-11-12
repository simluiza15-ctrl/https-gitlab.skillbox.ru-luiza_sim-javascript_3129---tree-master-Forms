// Получаем элементы
const input = document.getElementById("cardText");
const select = document.getElementById("colorSelect");
const card = document.getElementById("card");

// === 1. При вводе текста обновляем надпись на карте ===
input.addEventListener("input", function () {
    card.textContent = input.value || "Ваша карта";
});

// === 2. При фокусе меняем оформление поля ===
input.addEventListener("focus", function () {
    input.style.borderColor = "#007bff";
    input.style.backgroundColor = "#eef5ff";
});

// === 3. При потере фокуса возвращаем стиль обратно ===
input.addEventListener("blur", function () {
    input.style.borderColor = "#ccc";
    input.style.backgroundColor = "#fff";
});

// === 4. При выборе цвета меняем фон карты ===
select.addEventListener("change", function () {
    const color = select.value;
    card.style.backgroundColor = color;
});

