// ЗАДАНИЕ 4: ВНЕШНИЙ СКРИПТ (файл math_formula.js)
// Формула: (b + sqrt(b^2 + 4ac)) / (2a) - a^3 * c + b^(-2)

// 1. ОБЪЯВЛЯЕМ ПОЛЬЗОВАТЕЛЬСКУЮ ФУНКЦИЮ
//    На вход принимает три числа a, b, c
//    Возвращает объект с результатами (через return)
function calculateFormula(a, b, c) {
    // Проверка: деление на ноль в знаменателе (2a)
    if (a === 0) {
        return { error: "Ошибка: a = 0, деление на ноль в знаменателе дроби." };
    }
    // Проверка: b не должен быть 0, так как есть b в степени -2 (1/b^2)
    if (b === 0) {
        return { error: "Ошибка: b = 0, b^(-2) не определено (деление на ноль)." };
    }
    
    // Вычисляем дискриминант под корнем: b^2 + 4ac
    let discriminant = b * b + 4 * a * c;
    
    // Проверка: корень из отрицательного числа не извлекается (в области вещественных чисел)
    if (discriminant < 0) {
        return { error: "Ошибка: дискриминант отрицательный, корень из отрицательного числа." };
    }
    
    // 2. ВЫЧИСЛЯЕМ КАЖДУЮ ЧАСТЬ ФОРМУЛЫ
    //    a) Дробь: (b + sqrt(b^2 + 4ac)) / (2a)
    let fraction = (b + Math.sqrt(discriminant)) / (2 * a);
    
    //    b) a^3 * c  (a в кубе умножить на c)
    let termA = Math.pow(a, 3) * c;   // или a*a*a * c
    
    //    c) b^(-2)  = 1 / (b^2)
    let termB = Math.pow(b, -2);
    
    //    d) Итоговый результат: дробь - termA + termB
    let result = fraction - termA + termB;
    
    // 3. ВОЗВРАЩАЕМ ОБЪЕКТ ЧЕРЕЗ return
    //    В объекте храним промежуточные значения и итог
    return {
        fraction: fraction,
        termA: termA,
        termB: termB,
        result: result,
        error: null
    };
}

// 4. КОД, КОТОРЫЙ ВЫПОЛНЯЕТСЯ ПОСЛЕ ЗАГРУЗКИ СТРАНИЦЫ
//    Используем событие DOMContentLoaded, чтобы убедиться, что HTML загружен
window.addEventListener("DOMContentLoaded", function() {
    // Задаём значения a, b, c (можно изменить или запросить через prompt)
    let a = 2;
    let b = 3;
    let c = 1;
    
    // Вызываем нашу пользовательскую функцию, передаём a, b, c
    let res = calculateFormula(a, b, c);
    
    // Находим div, куда будем выводить результат
    let outputDiv = document.getElementById("result4");
    if (outputDiv) {
        // Формируем HTML-содержимое для вывода в тело документа
        if (res.error) {
            // Если функция вернула ошибку
            outputDiv.innerHTML = `<h3>Результат вычисления формулы:</h3>
                                    <p style="color:red;">${res.error}</p>`;
        } else {
            // Если всё успешно – выводим все значения с пояснениями
            outputDiv.innerHTML = `
                <h3>Результат вычисления формулы</h3>
                <p><strong>Исходные данные:</strong> a = ${a}, b = ${b}, c = ${c}</p>
                <p><strong>Формула:</strong> (b + √(b² + 4ac)) / (2a) - a³·c + b⁻²</p>
                <hr>
                <p>1. Дробь: (${b} + √(${b}² + 4·${a}·${c})) / (2·${a}) = ${res.fraction.toFixed(6)}</p>
                <p>2. a³·c = ${a}³ · ${c} = ${res.termA}</p>
                <p>3. b⁻² = ${b}⁻² = ${res.termB.toFixed(6)}</p>
                <p><strong>4. Итоговый результат = ${res.result.toFixed(6)}</strong></p>
            `;
        }
    } else {
        console.error("Не найден элемент с id='result4'");
    }
    
    // Дополнительно выведем результат в консоль браузера
    console.log("Функция calculateFormula вернула:", res);
});

/* 
    КОММЕНТАРИЙ ПО ВЫПОЛНЕННЫМ ТРЕБОВАНИЯМ:
    - Пользовательская функция calculateFormula определена во внешнем файле .js
    - Функция использует объект Math (Math.sqrt, Math.pow)
    - Передача результата через return (возвращает объект)
    - Результаты расчёта отображены в теле HTML-документа (через innerHTML)
    - Скрипт размещён во внешнем файле (первый способ внедрения)
    - Есть проверки на ошибки (деление на ноль, отрицательный дискриминант)
*/