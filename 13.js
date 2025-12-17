// 1️⃣ Función que encuentra el índice de un elemento dentro del array
function findArrayIndex(array, text) {
  return array.findIndex(element => element === text);
}

// 2️⃣ Función que elimina un elemento usando findArrayIndex y splice()
function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  
  if (index !== -1) {
    array.splice(index, 1); 
  } else {
    console.log(`El elemento "${text}" no se encontró en el array.`);
  }
  
  return array;
}

// 3️⃣ Ejemplos prácticos
const animals = ['Perro', 'Gato', 'León', 'Tigre', 'Elefante'];

console.log(removeItem(animals, 'Gato'));    
console.log(removeItem(animals, 'Elefante')); 
console.log(removeItem(animals, 'Delfín'));   
