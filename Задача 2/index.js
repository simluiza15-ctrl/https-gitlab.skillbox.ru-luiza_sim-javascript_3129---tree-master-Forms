document.getElementById("deliveryForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const weight = parseFloat(document.getElementById("weight").value);
    const distance = parseFloat(document.getElementById("distance").value);

    // Очистка старых ошибок
    document.getElementById("nameError").textContent = "";
    document.getElementById("weightError").textContent = "";
    document.getElementById("distanceError").textContent = "";

    let valid = true;

    // Проверка названия
    const namePattern = /^[A-Za-zА-Яа-я0-9\s]+$/;
    if (name === "") {
        document.getElementById("nameError").textContent = "⚠ Введите название товара.";
        valid = false;
    } else if (!namePattern.test(name)) {
        document.getElementById("nameError").textContent = "⚠ Название может содержать только буквы и цифры.";
        valid = false;
    }

    // Проверка веса
    if (isNaN(weight) || weight <= 0) {
        document.getElementById("weightError").textContent = "⚠ Введите корректный вес (положительное число).";
        valid = false;
    }

    // Проверка расстояния
    if (isNaN(distance) || distance <= 0) {
        document.getElementById("distanceError").textContent = "⚠ Введите корректное расстояние (положительное число).";
        valid = false;
    }

    if (!valid) return;

    // Расчёт стоимости
    const cost = (weight * distance / 10).toFixed(2);

    // Добавление строки в таблицу
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
    <td>${name}</td>
    <td>${weight}</td>
    <td>${distance}</td>
    <td>${cost} руб.</td>
  `;
    document.getElementById("productList").appendChild(newRow);

    // Очистка формы
    document.getElementById("deliveryForm").reset();
});

