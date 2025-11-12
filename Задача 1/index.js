document.getElementById("surveyForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Получаем значения
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const rating = document.getElementById("rating").value;
    const comments = document.getElementById("comments").value.trim();
    const interests = Array.from(document.querySelectorAll('input[name="interests"]:checked'))
        .map(el => el.value)
        .join(", ");

    // Сбрасываем ошибки
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";

    let valid = true;

    // Проверка имени
    if (name === "") {
        document.getElementById("nameError").textContent = "⚠ Поле имени обязательно для заполнения.";
        valid = false;
    }

    // Проверка email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.getElementById("emailError").textContent = "⚠ Поле email обязательно для заполнения.";
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "⚠ Некорректный формат email.";
        valid = false;
    }

    // Если ошибка — не продолжаем
    if (!valid) return;

    // Выводим результаты
    document.getElementById("result").innerHTML = `
    <h3>Результаты опроса:</h3>
    <p><strong>Имя пользователя:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Пол:</strong> ${gender ? gender.value : "Не указан"}</p>
    <p><strong>Оценка сервиса:</strong> ${rating}</p>
    <p><strong>Интересы пользователя:</strong> ${interests || "Не выбрано"}</p>
    <p><strong>Дополнительные комментарии:</strong> ${comments || "Нет комментариев"}</p>
  `;
});


