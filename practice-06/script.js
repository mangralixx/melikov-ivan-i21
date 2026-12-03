// Практична робота: Об'єкти та масиви в JavaScript

// ---------- Завдання 1. Створення масиву ----------
{
    console.log("--- Завдання 1 ---");
    let colors = ["Червоний", "Синій", "Зелений", "Жовтий", "Фіолетовий"];

    console.log("Весь масив:", colors);
    console.log("Перший елемент:", colors[0]);
    console.log("Третій елемент:", colors[2]);
    console.log("Останній елемент:", colors[colors.length - 1]);
    console.log("Кількість елементів:", colors.length);
}

// ---------- Завдання 2. Зміна елементів масиву ----------
{
    console.log("--- Завдання 2 ---");
    let numbers = [10, 20, 30, 40, 50];

    numbers[0] = 100;
    numbers[2] = 300;

    console.log(numbers); // [100, 20, 300, 40, 50]
}

// ---------- Завдання 3. Додавання та видалення елементів ----------
{
    console.log("--- Завдання 3 ---");
    let fruits = ["Apple", "Banana", "Orange"];
    console.log("Початковий масив:", fruits);

    fruits.push("Kiwi");
    console.log("Після push(\"Kiwi\"):", fruits);

    fruits.unshift("Mango");
    console.log("Після unshift(\"Mango\"):", fruits);

    fruits.pop();
    console.log("Після pop():", fruits);

    fruits.shift();
    console.log("Після shift():", fruits);
}

// ---------- Завдання 4. Перебір масиву ----------
{
    console.log("--- Завдання 4 ---");
    let numbers = [5, 10, 15, 20, 25];
    let sum = 0;

    for (let number of numbers) {
        console.log(number);
        sum += number;
    }

    console.log("Сума: " + sum);
}

// ---------- Завдання 5. Створення об'єкта ----------
{
    console.log("--- Завдання 5 ---");
    let student = {
        name: "Іван",
        surname: "Меліков",
        age: 17,
        group: "I21",
        isStudent: true
    };

    console.log("Весь об'єкт:", student);
    console.log("name:", student.name);
    console.log("surname:", student.surname);
    console.log("age:", student.age);
    console.log("group:", student.group);
    console.log("isStudent:", student.isStudent);
}

// ---------- Завдання 6. Робота з властивостями об'єкта ----------
{
    console.log("--- Завдання 6 ---");
    let phone = {
        brand: "Apple",
        model: "iPhone 15",
        price: 30000
    };

    phone.model = "iPhone 16";   // 1. зміна моделі
    phone.price = 35000;         // 2. зміна ціни
    phone.color = "Black";       // 3. нова властивість color
    phone.memory = 256;          // 4. нова властивість memory
    delete phone.price;          // 5. видалення price

    console.log(phone);          // 6. { brand, model, color, memory }
}

// ---------- Завдання 7. Масив об'єктів ----------
{
    console.log("--- Завдання 7 ---");
    let products = [
        { name: "Laptop", price: 25000 },
        { name: "Phone", price: 15000 },
        { name: "Monitor", price: 8000 }
    ];

    for (let product of products) {
        console.log(product.name + " — " + product.price + " грн");
    }
}
