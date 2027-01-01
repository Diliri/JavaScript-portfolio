// ## Для життя

// ## Example 1 - Майстерня коштовностей

// Напишіть метод `calcTotalPrice(stoneName)`, який приймає назву каменю та
// розраховує та повертає загальну вартість каменів з таким ім'ям, ціною та
// кількістю із властивості `stones`.

// ```js
const chopShop = {
  stones: [
    { name: "Emerald", price: 1300, quantity: 4 },
    { name: "Diamond", price: 2700, quantity: 3 },
    { name: "Sapphire", price: 1400, quantity: 7 },
    { name: "Ruby", price: 800, quantity: 2 },
  ],
  calcTotalPrice(stoneName) {
    const stone = this.stones.find((item) => item.name === stoneName);
    return stone ? stone.price * stone.quantity : 0;
  },
};

console.log(chopShop.calcTotalPrice("Emerald")); // 5200
console.log(chopShop.calcTotalPrice("Diamond")); // 8100
console.log(chopShop.calcTotalPrice("Sapphire")); // 9800
console.log(chopShop.calcTotalPrice("Ruby")); // 1600
// ```

// ## Example 2 - Телефонна книга

// Виконайте рефакторинг методів об'єкта `phonebook`, щоб код запрацював.

// ```js
const phonebook = {
  contacts: [],
  add(contact) {
    const newContact = {
      list: "default",
      // list: 'default' — це значення за замовчуванням для поля list у новому контакті телефонної книги (наприклад, «звичайний/базовий список», якщо користувач не вказав свій, як-от 'friends'
      ...contact,
      id: this.generateId(),
      createdAt: this.getDate(),
    };

    this.contacts.push(newContact);
    return this.contacts;
  },
  generateId() {
    return "_" + Math.random().toString(36).substring(2, 9);
  },
  getDate() {
    return Date.now();
  },
};

console.log(
  phonebook.add({
    name: "Mango",
    email: "mango@mail.com",
    list: "friends",
  })
);
console.log(
  phonebook.add({
    name: "Poly",
    email: "poly@hotmail.com",
  })
);
// ```

// ## Example 3 - Калькулятор

// Створіть об'єкт calculator з трьома методами:

// - `read(a, b)`- приймає два значення та зберігає їх як властивості об'єкта.
// - `add()` - повертає суму збережених значень.
// - `mult()` - перемножує збережені значення та повертає результат.

// ```js
const calculator = {
  nums: [],
  read(...nums) {
    this.nums = nums;
  },
  add() {
    return this.nums.reduce((sum, item) => sum + item, 0);
  },
  product() {
    return this.nums.length
      ? this.nums.reduce((acc, item) => acc * item, 1)
      : 0;
  },
};

calculator.read(2, 3, 4);
console.log(calculator.add()); // 9
console.log(calculator.product()); // 24

// const calculator = {
//   a: 0,
//   b: 0,
//   read(a, b) {
//     this.a = a;
//     this.b = b;
//   },
//   add() {
//     return this.a + this.b;
//   },
//   mult() {
//     return this.a * this.b;
//   },
// };

// calculator.read(3, 5);
// console.log(calculator.add());  // 8
// console.log(calculator.mult()); // 15
// ```

// # Codewars

// 1. [Kata](https://www.codewars.com/kata/5983cba828b2f1fd55000114)
// Create a method that takes an array/list as an input, and outputs the index at which the sole odd number is located.

// This method should work with arrays with negative numbers. If there are no odd numbers in the array, then the method should output -1.

//Найпростіший варіант у JavaScript — використати findIndex, який одразу повертає індекс знайденого елемента, а якщо нічого не знайдено — автоматично повертає -1:
function oddOne(arr) {
  return arr.findIndex((item) => Math.abs(item) % 2 !== 0);
}

// Об'єктний підхід
// const oddOne = {
//   nums: [],
//   read(nums) {
//     this.nums = Array.isArray(nums) ? nums : [];
//   },
//   findOddOne() {
//     return this.nums.findIndex((item) => Math.abs(item) % 2 !== 0);
//   },
// };

oddOne([2, 4, 6, 7, 10]); // 3
oddOne([2, 16, 98, 10, 13, 78]); // 4
oddOne([4, -8, 98, -12, -7, 90, 100]); // 4
oddOne([2, 4, 6, 8]); // -1
// 1. [Kata](https://www.codewars.com/kata/5848565e273af816fb000449)
// You need to encrypt each word in the message using the following rules:
// The first letter must be converted to its ASCII code.
// The second letter must be switched with the last letter
// Об'єктний підхід
const encrypt = {
  letters: [],
  read(word) {
    this.letters = word.split("");
  },
  encryptWord() {
    if (this.letters.length === 0) return "";
    const firstCode = this.letters[0].charCodeAt(0);
    if (this.letters.length === 1) {
      return String(firstCode);
    }
    const rest = this.letters.slice(1);
    if (rest.length > 1) {
      const lastIndex = rest.length - 1;
      [rest[0], rest[lastIndex]] = [rest[lastIndex], rest[0]]; // це destructuring assignment, а не масив!
    }
    return `${firstCode}${rest.join("")}`;
  },
  encryptMessage(message) {
    return message
      .split(" ")
      .map((word) => {
        this.read(word);
        return this.encryptWord();
      })
      .join(" ");
  },
};

console.log(encrypt.encryptMessage("Hello world")); // "72olle 119drlo"
// 1. [Kata](https://www.codewars.com/kata/581e014b55f2c52bb00000f8)
// You are given a secret message you need to decipher. Here are the things you need to know to decipher it:

// For each word:

// the second and the last letter is switched (e.g. Hello becomes Holle)
// the first letter is replaced by its character code (e.g. H becomes 72)
// there are no special characters used, only letters and spaces
// words are separated by a single space
// there are no leading or trailing spaces
const decrypt = {
  words: [],
  read(sentence) {
    this.words = sentence.split(" ");
  },
  decryptWord() {
    if (this.words.length === 0) return "";

    return this.words
      .map((word) => {
        const charCode = Number.parseInt(word, 10);
        if (Number.isNaN(charCode)) return word;

        const firstChar = String.fromCharCode(charCode);
        const codeLength = String(charCode).length;
        const restLetters = word.slice(codeLength).split("");

        if (restLetters.length > 1) {
          const lastIndex = restLetters.length - 1;
          [restLetters[0], restLetters[lastIndex]] = [
            restLetters[lastIndex],
            restLetters[0], // деструктуризація
          ];
        }

        return firstChar + restLetters.join("");
      })
      .join(" ");
  },
  decryptMessage(message) {
    this.read(message);
    return this.decryptWord();
  },
};

console.log(decrypt.decryptMessage("72olle 119drlo")); // "Hello world"
// 1. [Kata](https://www.codewars.com/kata/59df2f8f08c6cec835000012)
// John has invited some friends. His list is:

// s = "Fred:Corwill;Wilfred:Corwill;Barney:Tornbull;Betty:Tornbull;Bjon:Tornbull;Raphael:Corwill;Alfred:Corwill";
// Could you make a program that

// makes this string uppercase
// gives it sorted in alphabetical order by last name.
// When the last names are the same, sort them by first name. Last name and first name of a guest come in the result between parentheses separated by a comma.

// So the result of function meeting(s) will be:

// "(CORWILL, ALFRED)(CORWILL, FRED)(CORWILL, RAPHAEL)(CORWILL, WILFRED)(TORNBULL, BARNEY)(TORNBULL, BETTY)(TORNBULL, BJON)"
const guestRegistry = {
  guests: [],

  parse(listGuests) {
    this.guests = listGuests
      .toUpperCase()
      .split(";")
      .map((guest) => {
        const [firstName, lastName] = guest.split(":");
        return { firstName, lastName };
      });
    return this; // зручно для ланцюжків викликів
  },

  formatSorted() {
    return this.guests
      .map(({ firstName, lastName }) => `(${lastName}, ${firstName})`)
      .toSorted() // .sort() теж можна використати, бо  .map перед цим уже створив копію масиву
      .join("");
  },
};

const s =
  "Fred:Corwill;Wilfred:Corwill;Barney:Tornbull;Betty:Tornbull;Bjon:Tornbull;Raphael:Corwill;Alfred:Corwill";

const result = guestRegistry.parse(s).formatSorted();
console.log(result);
// "(CORWILL, ALFRED)(CORWILL, FRED)(CORWILL, RAPHAEL)(CORWILL, WILFRED)(TORNBULL, BARNEY)(TORNBULL, BETTY)(TORNBULL, BJON)"
// 1. [Kata](https://www.codewars.com/kata/5514e5b77e6b2f38e0000ca9)
// 1. [Kata](https://www.codewars.com/kata/5783ef69202c0ee4cb000265)
// 1. [Kata](https://www.codewars.com/kata/60cc93db4ab0ae0026761232)
// 1. [Kata](https://www.codewars.com/kata/513e08acc600c94f01000001)
// 1. [Kata](https://www.codewars.com/kata/55bf01e5a717a0d57e0000ec)
// 1. [Kata](https://www.codewars.com/kata/54b724efac3d5402db00065e)
// 1. [Kata](https://www.codewars.com/kata/5277c8a221e209d3f6000b56)
// 1. [Kata](https://www.codewars.com/kata/51e0007c1f9378fa810002a9)
// 1. [Kata](https://www.codewars.com/kata/556deca17c58da83c00002db)
// 1. [Kata](https://www.codewars.com/kata/54e6533c92449cc251001667)
// 1. [Kata](https://www.codewars.com/kata/5727bb0fe81185ae62000ae3)
// 1. [Kata](https://www.codewars.com/kata/534d2f5b5371ecf8d2000a08)
// 1. [Kata](https://www.codewars.com/kata/5266876b8f4bf2da9b000362)

// ## Для Співбесіди

// ```js
// function func() {
//   console.log(this);
// }

// let user = {
//   firstName: 'Вася',
//   showInfo: func,
//   age: 20,
// };

// user.showInfo();

// // =========================================

// // =========================================

// const obj2 = {
//   name: 'awdawd',
// };

// let obj1 = {
//   name: 'obj1',
//   func() {
//     return () => {
//       console.log(this);
//     };
//   },
// };

// const foo = obj1.func;
// const newFunc = foo.call(obj1);
// newFunc();

// // =========================================

// function foo() {
//   const foo1 = () => {
//     const foo2 = () => {
//       const foo3 = () => {
//         console.log(this);
//       };
//       foo3();
//     };
//     foo2();
//   };
//   foo1();
// }

// foo();

// // =========================================

// const obj1 = {
//   name: 'obj1',
// };

// let obj2 = {
//   name: 'obj2',
//   func() {
//     function foo() {
//       console.log(this);
//     }
//     return foo;
//   },
// };

// const result = obj2.func;
// const newFunc2 = result.bind(obj1);
// const newFunc3 = newFunc2.bind(obj2);
// const res = newFunc3();
// res();

// // =========================================

// const foo = () => {
//   console.log(this);
// };

// const obj = {
//   test: foo.bind(null),
// };

// obj.test();
// // =========================================

// let elem = {
//   value: '123',
// };

// function func(a, b) {
//   function arrow(a, b) {
//     console.log(this);
//   }
//   arrow();
// }

// func.call(elem);

// // =========================================

// const user = {
//   name: 'Vasya',
//   showName() {
//     console.log(this.name.toUpperCase().trim().replace(' ', '-'));
//   },
// };

// const user1 = {
//   name: 'Petro',
// };

// user.showName.call(user1);
// ```
