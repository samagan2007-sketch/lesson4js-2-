
//todo Задание 5
// Создайте переменную number с числовым значением.
// Если number больше нуля и меньше 5-ти выведите в консоль:

// Верно
// иначе выведите:

// Неверно



// let num = 4

// if(num > 0 && num < 5) {
//     console.log("Verno");  
// }else {
//     console.log("Neverno");   
// }





// Создай переменную age = 18.
// Если age >= 18, выведи "Совершеннолетний", иначе "Несовершеннолетний".

// let age = 18

// // switch (true) {
// //     case age >= 18:
// //         console.log("Совершеннолетний");
// //         break;

// //     default:
// //         console.log( "Несовершеннолетний");  
// //         break;
// // }



//  Задача 2. Проверка пароля
// Создай переменную password = "1234".
// Если пароль равен "1234", выведи "Доступ разрешён", иначе "Неверный пароль".

// Задача 4. Положительное число
// Создай number = -5.
// Если число положительное — "Положительное", если отрицательное — "Отрицательное", иначе "Ноль".

//  Задача 5. Проверка температуры
// Создай temp = 30.
// Если больше 25 — "Жарко", если меньше 10 — "Холодно", иначе "Нормально".

// Задача 7. Проверка логина
// Создай login = "admin".
// Если логин "admin", выведи "Добро пожаловать!", иначе "Нет доступа".


let login = "admin"

if(login === "admin") {
    console.log( "Добро пожаловать!");
}else {
    console.log("Нет доступа");   
}
// Задача 10. Сравнение двух чисел

// Создай a = 10, b = 20.
// Если a > b — "a больше",
// если b > a — "b больше",
// иначе "Равны".


// let age = prompt("skolko let")

// if(age < 7) {
//     alert("salam")
// } else if (age <= 12) {
//     alert("Hello")
// }else if (age <= 18) {
//     alert("dos")
// } else if (age <= 30) {
//     alert("brat")
// }


// let num = prompt("chislo")

// if(num > 0) {
//     alert("on san")
// } else if(num < 0) {
//     alert("ters san")
// } else {
//     alert("bul 0")
// }


let name = prompt("Atynyz kim?");

let status = prompt("Siz kimsiz? (student/guest)");

if (status === "student") {
    alert("Siz testke kirseniz bolot! " + name);
}
if(status == "guest") {
    let box = confirm("siz kattodon ottunuz bele" + name)
    if (box) {
        alert("kosh keldiniz exzamenge" + name)
    }else {
        alert("Uruksat jok")
    }
}