const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

// Función que intercambia los elementos de dos posiciones
function swap(array, index1, index2) {
  // Guardamos temporalmente el valor del primer índice
  const temp = array[index1];
  // Intercambiamos los valores
  array[index1] = array[index2];
  array[index2] = temp;

  return array;
}

// Ejemplos:
console.log(swap(fantasticFour, 0, 3));

console.log(swap(fantasticFour, 1, 2));

