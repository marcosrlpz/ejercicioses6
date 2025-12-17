// 4.1 Obtener solo los nombres de users
const users = [
  {id: 1, name: 'Abel'},
  {id: 2, name: 'Julia'},
  {id: 3, name: 'Pedro'},
  {id: 4, name: 'Amanda'}
];

const names = users.map(user => user.name);
console.log('4.1 Nombres:', names); 

// 4.2 Cambiar nombres que empiezan por "A" a "Anacleto"
const updatedNames = users.map(user => 
  user.name.startsWith('A') ? 'Anacleto' : user.name
);
console.log('4.2 Nombres modificados:', updatedNames); 
// ['Anacleto', 'Julia', 'Pedro', 'Anacleto']

// 4.3 Añadir " (Visitado)" a ciudades visitadas
const cities = [
  {isVisited: true, name: 'Tokyo'}, 
  {isVisited: false, name: 'Madagascar'},
  {isVisited: true, name: 'Amsterdam'}, 
  {isVisited: false, name: 'Seul'}
];

const cityNames = cities.map(city => 
  city.isVisited ? `${city.name} (Visitado)` : city.name
);
console.log('4.3 Ciudades visitadas:', cityNames); 

