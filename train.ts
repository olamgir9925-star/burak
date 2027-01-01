// MITASK

// TASK Q:

// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.

// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

function hasProperty(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // true
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));  // false

// TASK P:

// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin

// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

// function objectToArray(obj: { [key: string]: number }): [string, number][] {
//   const result: [string, number][] = [];

//   for (const key in obj) {
//     const value = obj[key];
//     result.push([key, value]);
//   }

//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// TASK O:

// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45

// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.

// function calculateSumOfNumbers(arr: unknown[]): number {
//   return arr.reduce<number>(
//     (sum, item) => (typeof item === "number" ? sum + item : sum),
//     0
//   );
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35])); // 45
/*  Project STANDARTS
  - Logging standarts
  - Naming standarts 
     function,method, variable => CAMEL case  go Home
     class => PASCAL                          MemberService
     folder => KEBAB
     css => SNAKE caselar ishlatamiz.         button_style
  
  - Error handling    
*/

/**
 Traditional Api
 Rest Api
 GraphQL Api
 */
 
/**
 * Traditional FD => BSSR  (Adminka) => EJS
 * Modern FD      => SPA (User) => REACT 
 */

 // TASK N:

// Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan soz ekanligini aniqlab boolean qiymat qaytarsin.

// MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

// function palindromCheck(str: string): boolean {
//   const reversed = str.split("").reverse().join("");
//   return str === reversed;
// }

// console.log(palindromCheck("dad")); // true
// console.log(palindromCheck("son")); // false

// TASK M

// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];
// function getSquareNumbers(arr: number[]) {
//     type NumberTypes = {
//         number: number;
//         square: number;
//     };

//     const result: NumberTypes[] = arr.map((num) => ({
//         number: num,
//         square: num * num
//     }));

//     return result;
// }

// console.log(getSquareNumbers([1, 2, 3]));

// TAK L  
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

// function reverseSentence(str) {
//     return str.split(" ").map(word => {
//         return word.split("").reverse().join("");
//     }).join(" ");
// }

// console.log(reverseSentence("we like coding!"));


