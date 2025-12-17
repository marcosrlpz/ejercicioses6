// Función que simula una tirada de dado
function rollDice(sides) {
  // Math.random() genera un número entre 0 y 1
  // Multiplicamos por el número de caras y sumamos 1 para que el mínimo sea 1
  return Math.floor(Math.random() * sides) + 1;
}

// Ejemplos de uso
console.log('Tirada de dado de 6 caras:', rollDice(6)); 
console.log('Tirada de dado de 20 caras:', rollDice(20)); 
console.log('Tirada de dado de 10 caras:', rollDice(10)); 
