// Task 1: Array Filtering and Mapping
const people = [
    { name: "John", age: 25, gender: "male" },
    { name: "Sarah", age: 30, gender: "female" },
    { name: "Mike", age: 35, gender: "male" },
    { name: "Emma", age: 28, gender: "female" },
    { name: "David", age: 40, gender: "male" }
];

function filterMalesAndGetNames(people) {
    return people
        .filter(person => person.gender === "male")
        .map(person => person.name);
}

const result1 = filterMalesAndGetNames(people);
console.log("Male names:", result1);


// Task 2: Object Manipulation
const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
    { title: "1984", author: "George Orwell", year: 1949 },
    { title: "Pride and Prejudice", author: "Jane Austen", year: 1813 }
];

function getBookTitles(books) {
    return books.map(book => book.title);
}

const titles = getBookTitles(books);
console.log("Book titles:", titles);


// Task 3: Function Composition
const square = x => x * x;
const double = x => x * 2;
const addFive = x => x + 5;

function compose(num) {
    return addFive(double(square(num)));
}

const result3 = compose(3); // (3^2 * 2) + 5 = 23
console.log("Composed result:", result3);



// Task 4: Sorting Objects
const cars = [
    { make: "Toyota", model: "Camry", year: 2020 },
    { make: "Honda", model: "Civic", year: 2018 },
    { make: "Ford", model: "Mustang", year: 2022 },
    { make: "BMW", model: "X5", year: 2019 }
];

function sortCarsByYear(cars) {
    return cars.sort((a, b) => a.year - b.year);
}

const sortedCars = sortCarsByYear([...cars]);
console.log("Cars sorted by year:", sortedCars);


// Task 6: Array Reduction
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function sumEvenNumbers(numbers) {
    return numbers.reduce((sum, num) => num % 2 === 0 ? sum + num : sum, 0);
}

const evenSum = sumEvenNumbers(numbers);
console.log("Sum of even numbers:", evenSum);



// Task 7: Leap Year Checker
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log("2024 is leap year:", isLeapYear(2024));
console.log("2023 is leap year:", isLeapYear(2023));
console.log("2000 is leap year:", isLeapYear(2000));
console.log("1900 is leap year:", isLeapYear(1900));



// Task 10: Functional Programming - Reduce
const items = [
    { quantity: 2, price: 10.50 },
    { quantity: 1, price: 25.00 },
    { quantity: 3, price: 8.75 },
    { quantity: 5, price: 15.20 }
];

function calculateTotalValue(items) {
    return items.reduce((total, item) => total + (item.quantity * item.price), 0);
}

const totalValue = calculateTotalValue(items);
console.log("Total value:", totalValue.toFixed(2));