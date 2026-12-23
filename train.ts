// MITASK
// TASK M

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
function getSquareNumbers(arr: number[]) {
    type NumberTypes = {
        number: number;
        square: number;
    };

    const result: NumberTypes[] = arr.map((num) => ({
        number: num,
        square: num * num
    }));

    return result;
}

console.log(getSquareNumbers([1, 2, 3]));

// TAK L  
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// function reverseSentence(str) {
//     return str.split(" ").map(word => {
//         return word.split("").reverse().join("");
//     }).join(" ");
// }

// console.log(reverseSentence("we like coding!"));


