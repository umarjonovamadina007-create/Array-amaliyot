



let mevalar = ["Olma", "Banan", "Gilos", "Shaftoli"];

console.log(mevalar);

alert(`Arrayning uzunligi: ${mevalar.length}`);

let javob = confirm("Sizning arrayingizdan ma'lumotlarni olib tashlamoqchimiz");

if (javob) {
    mevalar.pop();
}

console.log(mevalar);
