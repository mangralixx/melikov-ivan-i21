// // ===== Завдання 1 =====
// {
//     const input = prompt('Введіть ціле число:');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const number = Number(input);

//         if (!Number.isInteger(number)) {
//             console.log('Потрібно ввести ціле число');
//         } else if (number % 2 === 0) {
//             console.log(`Число ${number} парне`);
//         } else {
//             console.log(`Число ${number} непарне`);
//         }
//     }
// }

// // ===== Завдання 2 =====
// {
//     const input = prompt('Введіть число:');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const number = Number(input);

//         if (Number.isNaN(number)) {
//             console.log('Це не число');
//         } else if (number > 0) {
//             console.log(`Число ${number} додатне`);
//         } else if (number < 0) {
//             console.log(`Число ${number} від'ємне`);
//         } else {
//             console.log('Це нуль');
//         }
//     }
// }

// // ===== Завдання 3 =====
// {
//     const input1 = prompt('Введіть перше число:');

//     if (input1 === null) {
//         console.log('Введення скасовано');
//     } else if (input1.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const number1 = Number(input1);

//         if (Number.isNaN(number1)) {
//             console.log('Перше значення не є числом');
//         } else {
//             const input2 = prompt('Введіть друге число:');

//             if (input2 === null) {
//                 console.log('Введення скасовано');
//             } else if (input2.trim() === '') {
//                 console.log('Ви нічого не ввели');
//             } else {
//                 const number2 = Number(input2);

//                 if (Number.isNaN(number2)) {
//                     console.log('Друге значення не є числом');
//                 } else if (number1 > number2) {
//                     console.log(`Більше число: ${number1}`);
//                 } else if (number2 > number1) {
//                     console.log(`Більше число: ${number2}`);
//                 } else {
//                     console.log('Числа рівні');
//                 }
//             }
//         }
//     }
// }

// // ===== Завдання 4 =====
// {
//     const input = prompt('Введіть оцінку (1-12):');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const grade = Number(input);

//         if (!Number.isInteger(grade) || grade < 1 || grade > 12) {
//             console.log('Оцінка має бути цілим числом від 1 до 12');
//         } else if (grade <= 3) {
//             console.log('Початковий рівень');
//         } else if (grade <= 6) {
//             console.log('Середній рівень');
//         } else if (grade <= 9) {
//             console.log('Достатній рівень');
//         } else {
//             console.log('Високий рівень');
//         }
//     }
// }

// // ===== Завдання 5 =====
// {
//     const input = prompt('Введіть номер місяця (1-12):');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const month = Number(input);

//         if (!Number.isInteger(month) || month < 1 || month > 12) {
//             console.log('Такого місяця немає');
//         } else if (month === 12 || month <= 2) {
//             console.log('Зима');
//         } else if (month >= 3 && month <= 5) {
//             console.log('Весна');
//         } else if (month >= 6 && month <= 8) {
//             console.log('Літо');
//         } else if (month >= 9 && month <= 11) {
//             console.log('Осінь');
//         }
//     }
// }

// // ===== Завдання 6 =====
// {
//     const input = prompt('Введіть температуру повітря (°C):');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const temperature = Number(input);

//         if (Number.isNaN(temperature)) {
//             console.log('Потрібно ввести число');
//         } else if (temperature < -10) {
//             console.log('Дуже холодно, краще залишитися вдома');
//         } else if (temperature <= 0) {
//             console.log('Зимова куртка, шапка й рукавиці');
//         } else if (temperature <= 10) {
//             console.log('Демісезонна куртка');
//         } else if (temperature <= 20) {
//             console.log('Светр або вітровка');
//         } else {
//             console.log('Футболка');
//         }
//     }
// }

// // ===== Завдання 7. Високосний рік =====
// {
//     const input = prompt('Введіть рік:');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const year = Number(input);

//         if (!Number.isInteger(year)) {
//             console.log('Потрібно ввести ціле число');
//         } else {
//             // ділиться на 4 і не ділиться на 100, або ділиться на 400
//             const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

//             console.log(isLeap ? `${year} — високосний рік` : `${year} — звичайний рік`);
//         }
//     }
// }

// // ===== Завдання 8. Квиток у кіно =====
// {
//     const input = prompt('Введіть вік:');

//     if (input === null) {
//         console.log('Введення скасовано');
//     } else if (input.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const age = Number(input);

//         if (!Number.isInteger(age) || age < 0 || age > 120) {
//             console.log('Вік має бути цілим числом від 0 до 120');
//         } else {
//             const isWeekend = confirm('Сьогодні вихідний?');
//             const isStudent = confirm('Ви студент?');

//             const basePrice = isWeekend ? 200 : 150;

//             // знижка за віком: діти 6-17 і пенсіонери від 60
//             const isDiscountAge = (age >= 6 && age <= 17) || age >= 60;
//             const ageDiscount = isDiscountAge ? 0.3 : 0;
//             const studentDiscount = isStudent ? 0.2 : 0;

//             // знижки не сумуються, беремо більшу
//             const discount = Math.max(ageDiscount, studentDiscount);

//             if (age < 6) {
//                 console.log('Ціна квитка: 0 грн');
//             } else {
//                 const price = basePrice * (1 - discount);
//                 console.log(`Ціна квитка: ${Number(price.toFixed(2))} грн`);
//             }
//         }
//     }
// }

// // ===== Завдання 9. Вхід до системи =====
// {
//     const LOGIN = 'student';
//     const PASSWORD = 'js2026';

//     const loginInput = prompt('Введіть логін:');

//     if (loginInput === null) {
//         console.log('Вхід скасовано');
//     } else if (loginInput.trim() === '') {
//         console.log('Логін не може бути порожнім');
//     } else if (loginInput.trim().toLowerCase() !== LOGIN) {
//         console.log('Користувача не знайдено');
//     } else {
//         // пароль запитуємо лише якщо логін правильний
//         const passwordInput = prompt('Введіть пароль:');

//         if (passwordInput === null) {
//             console.log('Вхід скасовано');
//         } else if (passwordInput === PASSWORD) {
//             console.log(`Вітаємо, ${LOGIN}!`);
//         } else {
//             console.log('Неправильний пароль');
//         }
//     }
// }

// // ===== Завдання 10. Трикутник =====
// {
//     const inputA = prompt('Введіть сторону a:');
//     const inputB = prompt('Введіть сторону b:');
//     const inputC = prompt('Введіть сторону c:');

//     if (inputA === null || inputB === null || inputC === null) {
//         console.log('Введення скасовано');
//     } else if (inputA.trim() === '' || inputB.trim() === '' || inputC.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const a = Number(inputA);
//         const b = Number(inputB);
//         const c = Number(inputC);

//         // для NaN порівняння завжди false, тому нечислові значення теж потраплять сюди
//         if (!(a > 0 && b > 0 && c > 0)) {
//             console.log('Сторони мають бути додатними числами');
//         } else if (!(a < b + c && b < a + c && c < a + b)) {
//             console.log('Трикутник з такими сторонами не існує');
//         } else {
//             let type;

//             if (a === b && b === c) {
//                 type = 'Рівносторонній трикутник';
//             } else if (a === b || b === c || a === c) {
//                 type = 'Рівнобедрений трикутник';
//             } else {
//                 type = 'Різносторонній трикутник';
//             }

//             // теорема Піфагора для будь-якої зі сторін як гіпотенузи
//             const isRight =
//                 a * a === b * b + c * c ||
//                 b * b === a * a + c * c ||
//                 c * c === a * a + b * b;

//             console.log(isRight ? `${type}, прямокутний` : type);
//         }
//     }
// }

// // ===== Завдання 11. Кошик і тернарний оператор =====
// {
//     const inputCount = prompt('Введіть кількість товарів:');
//     const inputSum = prompt('Введіть суму замовлення, грн:');

//     if (inputCount === null || inputSum === null) {
//         console.log('Введення скасовано');
//     } else if (inputCount.trim() === '' || inputSum.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const count = Number(inputCount);
//         const sum = Number(inputSum);

//         if (!Number.isInteger(count) || count < 0) {
//             console.log('Кількість має бути цілим невід\'ємним числом');
//         } else if (Number.isNaN(sum) || sum < 0) {
//             console.log('Сума має бути невід\'ємним числом');
//         } else {
//             let word;

//             if (count % 10 === 1 && count % 100 !== 11) {
//                 word = 'товар';
//             } else if (
//                 count % 10 >= 2 && count % 10 <= 4 &&
//                 !(count % 100 >= 12 && count % 100 <= 14)
//             ) {
//                 word = 'товари';
//             } else {
//                 word = 'товарів';
//             }

//             console.log(`У кошику ${count} ${word}. Доставка: ${sum >= 1000 ? 'безкоштовна' : '80 грн'}`);
//         }
//     }
// }

// // ===== Завдання 12. Знайдіть і виправте помилки =====

// // а)
// {
//     // Помилка: 18 <= age <= 60 обчислюється зліва направо:
//     // (18 <= age) дає true/false, а потім true/false порівнюється з 60 як 1/0.
//     // Діапазон треба записувати двома умовами через &&.
//     const age = 75;

//     if (age >= 18 && age <= 60) {
//         console.log('Робочий вік');
//     }
// }

// // б)
// {
//     // Помилка: = це присвоєння, а не порівняння. role стає 'admin',
//     // а непорожній рядок завжди true. Потрібно ===.
//     let role = 'user';

//     if (role === 'admin') {
//         console.log('Панель адміністратора');
//     }
// }

// // в)
// {
//     // Помилка: 0 є falsy, тому if (count) вважає 0 відсутнім значенням,
//     // хоча 0 товарів на складі це коректне значення.
//     // Перевіряємо саме відсутність значення.
//     const count = 0;

//     if (count !== undefined && count !== null) {
//         console.log(`На складі: ${count}`);
//     } else {
//         console.log('Кількість не вказано');
//     }
// }

// // г)
// {
//     // Помилка: без фігурних дужок до if належить лише перший рядок,
//     // другий console.log виконується завжди (відступи JS не враховує).
//     const isAdmin = false;

//     if (isAdmin) {
//         console.log('Доступ дозволено');
//         console.log('Усі записи видалено');
//     }
// }

// // ґ)
// {
//     // Помилка: неправильний порядок гілок. 95 >= 60 спрацьовує першим,
//     // тому «Добре» і «Відмінно» недосяжні. Йдемо від більшого порога до меншого.
//     const score = 95;

//     if (score >= 90) {
//         console.log('Відмінно');
//     } else if (score >= 75) {
//         console.log('Добре');
//     } else if (score >= 60) {
//         console.log('Задовільно');
//     }
// }

// // д)
// {
//     // Помилка: Number(...) повертає число, а '5' це рядок.
//     // Суворе порівняння === різних типів завжди false. Порівнюємо з числом 5.
//     const answer = Number(prompt('Скільки буде 2 + 3?'));

//     if (answer === 5) {
//         console.log('Правильно!');
//     }
// }

// // ===== Завдання 13. Закони де Моргана та іменовані умови =====

// // Закони: !(A && B) = !A || !B ; !(A || B) = !A && !B
// // Для перевірки використовуємо невеликі функції, щоб не копіювати код.

// // а)
// {
//     const original = (age, hasTicket) => !(age >= 18 && hasTicket);
//     const rewritten = (age, hasTicket) => age < 18 || !hasTicket;

//     console.log('а)', original(20, true), rewritten(20, true));
//     console.log('а)', original(20, false), rewritten(20, false));
//     console.log('а)', original(15, true), rewritten(15, true));
//     console.log('а)', original(18, true), rewritten(18, true));
// }

// // б)
// {
//     const original = (isWeekend, isHoliday) => !(isWeekend || isHoliday);
//     const rewritten = (isWeekend, isHoliday) => !isWeekend && !isHoliday;

//     console.log('б)', original(true, false), rewritten(true, false));
//     console.log('б)', original(false, true), rewritten(false, true));
//     console.log('б)', original(false, false), rewritten(false, false));
//     console.log('б)', original(true, true), rewritten(true, true));
// }

// // в)
// {
//     const original = (x) => !(x > 0 && x < 10);
//     const rewritten = (x) => x <= 0 || x >= 10;

//     console.log('в)', original(-1), rewritten(-1));
//     console.log('в)', original(0), rewritten(0));
//     console.log('в)', original(5), rewritten(5));
//     console.log('в)', original(10), rewritten(10));
// }

// // Іменовані умови
// {
//     const user = { age: 25, balance: 500, isBlocked: false };
//     const price = 300;

//     const isAdult = user.age >= 18;
//     const canAfford = user.balance >= price;
//     const isActive = !user.isBlocked;

//     if (isAdult && canAfford && isActive) {
//         console.log('Можна купити');
//     }
// }

// // ===== Завдання 14 (рівень 3). Індекс маси тіла =====
// {
//     const inputWeight = prompt('Введіть вагу, кг:');
//     const inputHeight = prompt('Введіть зріст, см:');

//     if (inputWeight === null || inputHeight === null) {
//         console.log('Введення скасовано');
//     } else if (inputWeight.trim() === '' || inputHeight.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const weight = Number(inputWeight);
//         const height = Number(inputHeight);

//         // записано через ! щоб NaN теж вважався помилкою
//         if (!(weight >= 20 && weight <= 300)) {
//             console.log('Вага має бути від 20 до 300 кг');
//         } else if (!(height >= 50 && height <= 250)) {
//             console.log('Зріст має бути від 50 до 250 см');
//         } else {
//             const heightInMeters = height / 100;
//             const bmi = weight / (heightInMeters * heightInMeters);

//             let category;

//             // порівнюємо неокруглене значення, округлення лише для виводу
//             if (bmi < 18.5) {
//                 category = 'недостатня вага';
//             } else if (bmi < 25) {
//                 category = 'норма';
//             } else if (bmi < 30) {
//                 category = 'надлишкова вага';
//             } else {
//                 category = 'ожиріння';
//             }

//             console.log(`ІМТ ${bmi.toFixed(1)} — ${category}`);
//         }
//     }
// }

// // ===== Завдання 15 (рівень 3). Координатна площина =====
// {
//     const inputX = prompt('Введіть x:');
//     const inputY = prompt('Введіть y:');

//     if (inputX === null || inputY === null) {
//         console.log('Введення скасовано');
//     } else if (inputX.trim() === '' || inputY.trim() === '') {
//         console.log('Ви нічого не ввели');
//     } else {
//         const x = Number(inputX);
//         const y = Number(inputY);

//         if (Number.isNaN(x) || Number.isNaN(y)) {
//             console.log('Координати мають бути числами');
//         } else if (x === 0 && y === 0) {
//             console.log('Початок координат');
//         } else if (x === 0) {
//             console.log('Точка лежить на осі Y');
//         } else if (y === 0) {
//             console.log('Точка лежить на осі X');
//         } else if (x > 0 && y > 0) {
//             console.log('I чверть');
//         } else if (x < 0 && y > 0) {
//             console.log('II чверть');
//         } else if (x < 0 && y < 0) {
//             console.log('III чверть');
//         } else {
//             console.log('IV чверть');
//         }
//     }
// }
