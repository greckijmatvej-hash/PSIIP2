// Внешний скрипт – 1-й способ внедрения
// Дополнительная демонстрация работы операторов

console.log("Внешний скрипт загружен");

// Пример использования if, for, return
function findMax(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

// Вызов при загрузке (добавим в блок вывода)
window.addEventListener('DOMContentLoaded', () => {
    const outputDiv = document.getElementById('output');
    if (outputDiv) {
        const p = document.createElement('p');
        p.textContent = "Внешний скрипт: функция findMax([3, 8, 1]) = " + findMax([3, 8, 1]);
        outputDiv.appendChild(p);
    }
});