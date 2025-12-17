// Función que busca la posición de un texto en un array
function findArrayIndex(array, text) {
  return array.indexOf(text);
}

// Array de ejemplo
const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

// Ejemplos de uso
console.log(findArrayIndex(mainCharacters, "Luke"));     
console.log(findArrayIndex(mainCharacters, "Rey"));      
console.log(findArrayIndex(mainCharacters, "Han Solo"));  
console.log(findArrayIndex(mainCharacters, "Yoda"));     
console.log(findArrayIndex(mainCharacters, "Obi-Wan"));  

