// variable

//let and const

// let name = "sojib mir";
// name = "md sojib mir";

// const counrty = "BD";

// if else

// const num = 27;

// if (num >= 20 && num <= 30) {
//   console.log("yes");
// } else {
//   console.log("nooo");
// }

// if (num >= 20 || num <= 30) {
//   console.log("yes");
// } else {
//   console.log("nooo");
// }

// const friends = ["abir", "sabir", "kabir", "nobir"];
// console.log(friends[2]);

//added last
// const friends = ["abir", "sabir", "kabir", "nobir"];
// friends.push("BD");
// console.log(friends);

//remove last
// const friends = ["abir", "sabir", "kabir", "nobir"];
// friends.pop();
// console.log(friends);

//remove first
// const friends = ["abir", "sabir", "kabir", "nobir"];
// friends.shift();
// console.log(friends);

//add start
// const friends = ["abir", "sabir", "kabir", "nobir"];
// friends.unshift('hlw');
// console.log(friends);

// slice start number theke suru hobe and end number er age ses hobe.
// const friends = ["abir", "sabir", "kabir", "nobir",'labor'];
// console.log(friends.slice(2, 3)); // 2 er pore theke suro hobe and 3 er age porjonto jabe

// splice start number theke suru hobe and koyta remove hobe seta number bole deoya lage. splice er kaj holo remove hoya element gulo ke return kora. //

// const friends = ["abir", "sabir", "kabir", "nobir",'labor','kalo'];
// console.log(friends.splice(2, 3)); // 2 theke suro hobe and 3 soho ses hobe

// LOOP //
// const friends = ["abir", "sabir", "kabir", "nobir", "labor", "kalo"];

// for (let index = 0; index < friends.length; index++) {
//   const element = friends[index];
//   console.log(element);
// }

//NORMAL FUNCTION //

// function sum(a, b) {
//   console.log(arguments);
//   console.log(...arguments);  // ... speread oparetor
//   const result = a + b;
//   return result;
// }

// const output = sum(3, 5);  // lenght kivabe ck kore
// console.log(output);

// Speread Oparetor //
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
// const newNumbers = [...numbers, 12, 13];

// console.log(newNumbers);

// Object //

// const friends = ["abir", "sabir", "kabir", "nobir", "labor", "kalo"];

// const person = { name: "hero", age: 20, friends: friends };

// person.name = "hero alom";
// console.log(person.name);
// console.log(person.friends[1]); // element er value peye element name . property name

// Template String //
// const fName = "Md";
// const lName = "Sojib Mir";

// console.log(`My Name is ${fName} ${lName}.`);

// Norman Function vs Arrow function //
//normal function is hoisted
// console.log(sum);
// function sum() {
//   console.log(arguments);
// }

// Arrow function single line
// const sum = (a, b) => a + b;
// console.log(sum(4, 6));

// Arrow function multi line
// const sum = (a, b, c, d) => {
//   const add = a + b + c + d;
//   return add;
// };
// const output = sum(4, 6, 4, 6);
// console.log(output);

/*//map Method // আমরা এরে/অব্জেক্ট এর ভিতরে ফিক্সড একটা প্রপার্টির ভেলু অ্যাক্সেস পেতে চাইলে map ব্যাবহার করবো। */
// const products = [
//   { name: "redmi", brand: "Xiaomi", price: 30000, color: "black" },
//   { name: "oppo", brand: "oppohero", price: 20000, color: "white" },
//   { name: "iphone", brand: "apple", price: 150000, color: "gray" },
//   { name: "iphone", brand: "apple", price: 300000, color: "gold" },
//   { name: "vivo", brand: "vivonew", price: 15000, color: "blue" },
//   { name: "vivo 17", brand: "vivonew", price: 17000, color: "skyblue" },
//   { name: "vivo 21", brand: "vivonew", price: 19000, color: "blue" },
// ];

// const phoneName = products.map((pname) => pname.name);
// console.log(phoneName);

// const result = products.map((product) => product.price);
// console.log(result);

// const colors = products.map((col) => col.color);
// console.log(colors);

/**  forEatch // forEatch কোনো কিছু return করেনা। */
// products.forEach((product) => console.log(product));

/** filter hocche array return kore jegulo condition a match kore oigulo*/
// const product = products.filter((p) => p.color === 'blue');
// console.log(product);
// const productss = products.filter((p) => p.price >= 50000);
// console.log(productss);

/** find return kore 1ta object / find first jeta khuje pay seta return kore*/
// const resutl = products.find((p) => p.name === "iphone");
// console.log(resutl);

/** destructuring of array index(ক্রম) অনুযায়ী কাজ করে।*/

// const friends = ['hero alom','hena','BD']

// const [f1,f2,f3] = friends;
//skip ora jay 👇
// const [f1,,f3] = friends;

// console.log(f1,f3)

/** destructuring of object key(নাম) অনুযায়ী কাজ করে।
 */

// const person = {
//   name: "hero alom",
//   age: 20,
//   friends: ["bd", "india", "test"],
//   country: "bangladesh",
// };
// const {name,age,friends,country} = person;
// console.log(name,friends,country,age);

//Alias ব্যবহার করা যায়👇
// const { name: personName, age: personAge } = person;
// console.log(personName, personAge);

/** JSON data convert to NORMAL JS data ans NORMAL JS data convert to JSON data => normal js object কে json string এ কনভার্ট করতে const jsonData = JSON.stringify(object name) দিতে হয়। and JSON ডাটাকে নরমাল js কনভার্ট করতে const normalDatajs = JSON.parse(jsonData)
 */
// const person = {
//   name: "sojib",
//   age: 20,
//   friends: ["bd", "in", "us", "uk"],
//   family: {
//     fatherName: "komil uddin",
//     motherName: "jorina khatun",
//   },
// };
// const jsonData = JSON.stringify(person); // normal convert to json
// const normalObj = JSON.parse(jsonData); // json covert to normal
// console.log(normalObj);
// // console.log(jsonData);

/** fetch useing system✅
 * .then কে chining method বলে
 */

// fetch("url")
//   .then((res) => res.json())
//   .then((data) => console.log(data));

/** object এর মান অ্যান্ড ভেলু বের করতে👇 */

//  const person = {
//   name: "sojib",
//   age: 20,
//   friends: ["bd", "in", "us", "uk"],
//   family: {
//     fatherName: "komil uddin",
//     motherName: "jorina khatun",
//   },
// };

// const keys = Object.keys(person)
// const values = Object.values(person)
// console.log(values)

/** 👇👇👇নিচের কোডে product list থেকে কিছু বাদ দিয়ে বা নতুন product যোগ করে নতুন array তৈরি করা হয়েছে। */

// const products = [
//   { name: "redmi", brand: "Xiaomi", price: 30000, color: "black" },
//   { name: "oppo", brand: "oppohero", price: 20000, color: "white" },
//   { name: "iphone", brand: "apple", price: 150000, color: "gray" },
//   { name: "iphone", brand: "apple", price: 300000, color: "gold" },
//   { name: "vivo", brand: "vivonew", price: 15000, color: "blue" },
//   { name: "vivo 17", brand: "vivonew", price: 17000, color: "skyblue" },
//   { name: "vivo 21", brand: "vivonew", price: 19000, color: "blue" },
// ];

// const newData = {
//   name: "walton",
//   brand: "walton new",
//   price: 3000,
//   color: "gray",
// };

// const newArray = [...products, newData];
// console.log(newArray);

// const remainingProducts = products.filter(p => p.name !== 'iphone')
// console.log(remainingProducts)

// const removeArrayAdd = [...remainingProducts,newData];
// console.log(removeArrayAdd)

/** false value */
// 0, -0 , "", flase, null, undefined
/** truthy value */
// "hlw true", 483, {}, [], true

// const test = "";
// if (test) {
//   console.log("this value is true");
// } else {
//   console.log("this value is false");
// }

//Tarnary operator
// test?console.log("this value is true"):console.log("this value is false")

// Multi line tarnary oparetor
// const num = 100;

// const result = num >= 10 && num < 20 ? "value is true ✅" : "false ❌";
// console.log(result)

// Tarnary operator with function
// const isActive = false;

// const showUser = () => console.log("Show User Green");

// const hideUser = () => console.log("Hide User");

// isActive ? showUser() : hideUser();

// // true hole show korbe but false hole no output
// isActive && showUser();

// // false hole show korbe but true hole no output
// isActive || hideUser();

// let num = "10";

// const result = num - 1;
// console.log(typeof result); // (+) er khetre string ke number a convert korte parena but baki all string ke js defult vabe number a rupantirito kore ney

/** Local Storage */
// const handleAddToStorage = () => {
//   const name = document.getElementById("name").value;
//   const id = document.getElementById("id").value;
//   const data = { id, name };
//   localStorage.setItem(id, JSON.stringify(data)); // object or array  rakhar somoy must JSON.stringify(data) kore dite hobe.
// };

// const stor = localStorage.getItem("0111");
// console.log(JSON.parse(stor)); // normal object

// const handleClear = () => {
//   localStorage.clear();
// };

/**---------------Bracket Notation------------------*/
// const person = {
//   name: "hero alam",
//   age: 20,
//   friends: ["korim", "rohim", "johim"],
//   salay: 40000,
//   10: 'hero name only'
// };

// // const heroName = person.name      // 1st way dot use only
// // console.log(heroName)

//  const heroName = person['10']  // importent case ['key name']
// console.log(heroName)



