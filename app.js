let ism = prompt("Ismingizni kiriting    ");
let familya = prompt("Familyangizni kirting   ");
let yosh = +prompt("Yoshingizni kiriting   ");
let manzil = prompt("Manzilingizni kiriting  ");
console.log(
  "Ismingiz:" +
    ism +
    "Familyangiz:" +
    familya +
    "Yoshingiz:" +
    yosh +
    "Manzilingiz:" +
    manzil +
    "Xush kelibsiz!",
);
//1) Ikki sonni qo‘shish Foydalanuvchidan 2 ta son olib, yig‘indisini chiqaring.
let son1 = +prompt("Qo'shish amali Birinchi soni kiriting:");
let son2 = +prompt("Ikkinchi soni kiriting:");

console.log(son1 + son2);

//2) Ikki sonni ayirish Birinchi sondan ikkinchi sonni ayiring va natijani chiqaring.
let son1a = +prompt("Ayrish amali Birinchi soni kiriting:");
let son2a = +prompt("Ikkinchi soni kiriting:");
console.log(son1a - son2a);
//3) Ko‘paytirish 2 ta sonni ko‘paytiring va natijani chiqaring.
let son1k = +prompt("Ko'paytirish amali Birinchi soni kiriting:");
let son2k = +prompt("Ikkinchi soni kiriting:");
console.log(son1k * son2k);
//4) Bo‘lish Bir sonni ikkinchi songa bo‘ling.
let son1b = +prompt("Bo'lish amali Birinchi soni kiriting:");
let son2b = +prompt("Ikkinchi soni kiriting:");
console.log(son1b / son2b);
//5) To‘rt amal birga 2 ta son uchun qo‘shish, ayirish, ko‘paytirish va bo‘lishni bajarin.
let son1h = +prompt("Barcha amal birga Birinchi soni kiriting:");
let son2h = +prompt("Ikkinchi soni kiriting:");
console.log(son1h + son2h, son1h - son2h, son1h * son2h, son1h / son2h);
//6) Kvadratini topish Bitta sonning kvadratini toping.
let son1kk = +prompt("Kvadrat topish Birinchi soni kiriting:");
console.log(son1kk ** 2);
//7) Kubini topish Bitta sonning kubini toping.
let son = +prompt("Kubni topish Birinchi soni kiriting:");
console.log(son ** 3);
//8) Kvadrat perimetri Kvadrat tomoni berilgan. Perimetrini toping.
let kp = +prompt("Kvadrat perimetri topish Birinchi soni kiriting:");
console.log(kp * 4);
//9) Kvadrat yuzasi Kvadrat yuzasini toping. Formula: S = a * a
let ky = +prompt("Kvadrat yuzasini topish Tomonini kiriting:");
console.log(ky * ky);
//10) To‘g‘ri to‘rtburchak perimetri a va b berilgan. Perimetrni toping.
let tp = +prompt(
  "To'g'ri to'rtburchak perimetri topish Birinchi soni kiriting:",
);
let tp2 = +prompt("Ikkinchi soni kiriting:");
console.log(2 * (tp + tp2));
//11) To‘g‘ri to‘rtburchak yuzasi a va b berilgan. Yuzasini toping.
let ty = +prompt(
  "To'g'ri to'rtburchak yuzasini topish Birinchi soni kiriting:",
);
let ty2 = +prompt("Ikkinchi soni kiriting:");
console.log(ty * ty2);
//12) Tezlikni topish Masofa va vaqt berilgan. Tezlikni toping.
let s = +prompt("Masofani kiriting:");
let t = +prompt("Vaqtni kiriting:");
console.log(s / t);
//13) Vaqtni topish Masofa va tezlik berilgan. Vaqtni toping.
let ss = +prompt("Masofani kiriting:");
let v = +prompt("Tezlikni kiriting:");
console.log(ss / t);
//14) Masofani topish Tezlik va vaqt berilgan. Masofani toping.
let vv = +prompt("Tezlikni kiriting:");
let tt = +prompt("Vaqtni kiriting:");
console.log(vv / tt);
//15) O‘rtacha qiymat (2 ta son) 2 ta sonning o‘rtacha qiymatini toping.
let qiymat = +prompt("O'rtacha qiymat topish Birinchi soni kiriting:");
let qiymat2 = +prompt("Ikkinchi soni kiriting:");
console.log((qiymat + qiymat2) / 2);
//16) O‘rtacha qiymat (3 ta son) 3 ta sonning o‘rtacha qiymatini toping.
let qiymatt = +prompt("O'rtacha qiymat topish Birinchi soni kiriting:");
let qiymatt2 = +prompt("Ikkinchi soni kiriting:");
let qiymatt3 = +prompt("Uchinchi soni kiriting:");
console.log((qiymatt + qiymatt2 + qiymatt3) / 3);
//17) Yoshni hisoblash Tug‘ilgan yil orqali yoshni toping.
let tugilganYil = +prompt("Tug'ilgan yilingizni kiriting:");
let hozirgiYil = 2026;
console.log(hozirgiYil - tugilganYil);
//18) Soatni minutga aylantirish Soat berilgan. Minutga aylantiring.
let soat = +prompt("Soatni kiriting:");
console.log(soat * 60);
//19) Minutni sekundga aylantirish Minut berilgan. Sekundga aylantiring.
let minut = +prompt("Minutni kiriting:");
console.log(minut * 60);
//20) Pulni bo‘lish Pul summasi va odamlar soni berilgan. Har biriga qancha tushishini toping
let pul = +prompt("Umumiy pul summasini kiriting:");
let odamlar = +prompt("Odamlar sonini kiriting:");
console.log(pul / odamlar);
