const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhala', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

// Filtrar los videojuegos que tengan 'RPG' en su array de géneros
const rpgGames = videogames.filter(game => game.genders.find(g => g === 'RPG'));

console.log('Juegos RPG:', rpgGames);

// Calcular la media de sus puntuaciones usando reduce
const totalScore = rpgGames.reduce((sum, game) => sum + game.score, 0);
const averageScore = totalScore / rpgGames.length;

console.log('Media de puntuaciones RPG:', averageScore); 
