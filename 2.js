const game = { title: 'The last us 2', gender: ['action', 'zombie', 'survival'], year: 2020 };

const { title, gender, year } = game;

console.log(title);  
console.log(gender); 
console.log(year);   

// Destructuringç
const fruits = ['Banana', 'Strawberry', 'Orange'];
const [fruit1, fruit2, fruit3] = fruits;


console.log(fruit1);
console.log(fruit2); 
console.log(fruit3); 
const animalFunction = () => {
    return { name: 'Bengal Tiger', race: 'Tiger' };
};

// Destructuring al llamar la función
const { name: animalName, race: animalRace } = animalFunction();

console.log(animalName); 
console.log(animalRace); 
const car = { name: 'Mazda 6', itv: [2015, 2011, 2020] };

// Destructuring del objeto y del array
const { name, itv } = car;
const [year1, year2, year3] = itv;

// Imprimir por consola
console.log(name);  
console.log(itv);   
console.log(year1); 
console.log(year2); 
console.log(year3);

