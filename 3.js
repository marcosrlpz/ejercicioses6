// 3.1 Copia de un array con spread operator
const pointsList = [32, 54, 21, 64, 75, 43];
const copyPointsList = [...pointsList];
console.log(copyPointsList);

// 3.2 Copia de un objeto con spread operator
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };
const copyToy = { ...toy };
console.log(copyToy);

// 3.3 Unir dos arrays con spread operator
const pointsList2 = [54, 87, 99, 65, 32];
const allPoints = [...pointsList, ...pointsList2];
console.log(allPoints);

// 3.4 Fusionar dos objetos con spread operator
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk'] };
const mergedToy = { ...toy, ...toyUpdate };
console.log(mergedToy);

// 3.5 Copiar un array eliminando la posición 2 (índice 2)
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsCopy = [...colors.slice(0, 2), ...colors.slice(3)];
console.log(colorsCopy);
