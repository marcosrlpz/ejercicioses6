const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

// Objeto para almacenar el conteo de cada sonido
const soundCount = {};

// Recorremos el array de usuarios
for (const user of users) {
  // Recorremos las claves del objeto favoritesSounds (usando for...in)
  for (const sound in user.favoritesSounds) {
    // Si el sonido ya existe en el contador, sumamos 1. Si no, lo creamos con valor 1.
    if (soundCount[sound]) {
      soundCount[sound]++;
    } else {
      soundCount[sound] = 1;
    }
  }
}

console.log(soundCount);

