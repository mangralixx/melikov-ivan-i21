// ===== Домашнє завдання. Знижка в книгарні =====
//
// Умова: користувач вводить суму покупки та відповідає через confirm(),
// чи є в нього картка клієнта. Знижка:
//   від 2000 грн і є картка   -> 15 %
//   від 2000 грн без картки   -> 10 %
//   від 1000 грн і є картка   -> 7 %
//   від 1000 грн без картки, або менше 1000 грн, але є картка -> 3 %
//   інакше                    -> 0 %
//
// Тестові приклади:
//   Сума   Картка   Знижка   До сплати
//   2500   так      15 %     2125.00
//   2500   ні       10 %     2250.00
//   1200   так      7 %      1116.00
//   1200   ні       3 %      1164.00
//   500    ні       0 %      500.00
{
    const input = prompt('Введіть суму покупки, грн:');

    if (input === null) {
        console.log('Введення скасовано');
    } else if (input.trim() === '') {
        console.log('Ви нічого не ввели');
    } else {
        const sum = Number(input);

        if (Number.isNaN(sum) || sum <= 0) {
            console.log('Сума має бути додатним числом');
        } else {
            const hasCard = confirm('Є картка клієнта?');

            // іменовані умови
            const isBigOrder = sum >= 2000;
            const isMediumOrder = sum >= 1000;

            let discount;

            if (isBigOrder && hasCard) {
                discount = 15;
            } else if (isBigOrder) {
                discount = 10;
            } else if (isMediumOrder && hasCard) {
                discount = 7;
            } else if (isMediumOrder || hasCard) {
                // складна умова з ||: середній чек без картки або картка при малому чеку
                discount = 3;
            } else {
                discount = 0;
            }

            const total = sum * (100 - discount) / 100;

            console.log(`Знижка: ${discount} %`);
            console.log(`До сплати: ${total.toFixed(2)} грн`);
        }
    }
}
