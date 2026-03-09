const fs = require('fs');

const realMovies = [
  // Cartoons / Kids
  { title: "Toy Story 4", genre: "Family", rating: "Kids", type: "Movie", image: "https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HwnvK4alvnQ2ca0L.jpg", description: "Woody, Buzz Lightyear and the rest of the gang embark on a road trip." },
  { title: "Frozen II", genre: "Animation", rating: "Kids", type: "Movie", image: "https://image.tmdb.org/t/p/w500/pjeMs3yqRmFL3giJy4PMXWZTTPa.jpg", description: "Elsa, Anna, Kristoff and Olaf head far into the forest to learn the truth about an ancient mystery of their kingdom." },
  { title: "Coco", genre: "Family", rating: "Kids", type: "Movie", image: "https://image.tmdb.org/t/p/w500/eKi8dIrr8cUhuDPZxnyg8fE5ivp.jpg", description: "Despite his family's baffling generations-old ban on music, Miguel dreams of becoming an accomplished musician." },
  { title: "Minions: The Rise of Gru", genre: "Comedy", rating: "Kids", type: "Movie", image: "https://image.tmdb.org/t/p/w500/wKiOkZTN9lUUUNZLmtnwubZYONg.jpg", description: "A fanboy of a supervillain supergroup known as the Vicious 6, Gru hatches a plan to become evil enough to join them." },
  { title: "Inside Out", genre: "Animation", rating: "Kids", type: "Movie", image: "https://image.tmdb.org/t/p/w500/lRHE0vzf3oYJrhcgHXHKEOhS1lZ.jpg", description: "Growing up can be a bumpy road, and it's no exception for Riley..." },
  { title: "Moana", genre: "Family", rating: "Kids", type: "Movie", image: "https://image.tmdb.org/t/p/w500/z4x0Bp48XOOzTihzZ4W6R9x39H6.jpg", description: "In Ancient Polynesia, when a terrible curse incurred by Maui reaches an impetuous Chieftain's daughter's island..." },
  
  // Action & Sci-Fi
  { title: "Interstellar", genre: "Sci-Fi", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/gEU2QlsEOWepvnFOrvCJ3GcgA0A.jpg", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival." },
  { title: "Inception", genre: "Sci-Fi", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/8Z8dptJW9OEG4OtbwF4tY48nZgP.jpg", description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O." },
  { title: "The Dark Knight", genre: "Action", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg", description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice." },
  { title: "Avengers: Endgame", genre: "Action", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg", description: "After the devastating events of Infinity War, the universe is in ruins." },
  { title: "The Matrix", genre: "Sci-Fi", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", description: "A computer hacker learns from mysterious rebels about the true nature of his reality." },
  
  // Horror / 18+
  { title: "IT Chapter Two", genre: "Horror", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/aHkE5yRInbUeIN2xHl2P0N4m33p.jpg", description: "Twenty-seven years after their first encounter with the terrifying Pennywise, the Losers Club have grown up and moved away, until a devastating phone call brings them back." },
  { title: "The Conjuring", genre: "Horror", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/wNU0qA1yE2wEaL99N61rI31yXg3.jpg", description: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse." },
  { title: "Saw", genre: "Horror", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/pparBngC2BIsE1M2b6hR0pC2MhC.jpg", description: "Two men awaken in the secure lair of a serial killer, with a dead body lying between them..." },
  { title: "Joker", genre: "Thriller", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/udDclJoHjfPt8M8f8B62g116e7.jpg", description: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society." },

  // Comedy / Romance
  { title: "The Hangover", genre: "Comedy", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/yyckLguXz18cQOQxEQkS6I93WlI.jpg", description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night." },
  { title: "Superbad", genre: "Comedy", rating: "18+", type: "Movie", image: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerwlzT.jpg", description: "Two co-dependent high school seniors are forced to deal with separation anxiety as their plan to stage a booze-soaked party goes awry." },
  { title: "Dumb and Dumber", genre: "Comedy", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/4LdpBfiRWjx40sI8XFvaI3NnQO5.jpg", description: "Lloyd and Harry are two men whose stupidity is really indescribable." },
  { title: "La La Land", genre: "Romance", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rt0.jpg", description: "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars." },
  { title: "Titanic", genre: "Romance", rating: "PG-13", type: "Movie", image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", description: "101-year-old Rose DeWitt Bukater tells the story of her life aboard the Titanic." }
];

const allData = [];

for (let i = 1; i <= 100; i++) {
  // Mix in the hardcoded ones to the beginning
  if(i === 1) {
    allData.push({
      id: "1",
      title: 'Avatar : The Way Of Water',
      image: 'https://image.tmdb.org/t/p/w500/t6HIqrHeCPbzH5z06A9ZqJmN1S0.jpg',
      duration: '3h 12m',
      genre: 'Sci-Fi',
      year: '2022',
      rating: '18+',
      type: 'Movie',
      description: "Jake Sully and Ney'tiri have formed a family and are doing everything to stay together. However, they must leave their home and explore the regions of Pandora.",
      cast: [
        { name: 'Sam Worthington', character: 'Jake Sully', image: 'https://image.tmdb.org/t/p/w138_and_h175_face/vB8o2p4ETnrfiWE8XvwVz387JBB.jpg' },
        { name: 'Zoe Saldaña', character: 'Neytiri', image: 'https://image.tmdb.org/t/p/w138_and_h175_face/vORRoT4KxVwZ3LgA2Q94R5hGvU.jpg' },
        { name: 'Kate Winslet', character: 'Ronal', image: 'https://image.tmdb.org/t/p/w138_and_h175_face/e3tdop3WhIJUepyAEoq0bA24xO.jpg' },
        { name: 'Vin Diesel', character: 'Dominic', image: 'https://image.tmdb.org/t/p/w138_and_h175_face/7RWc3tRXOq3Q5lPdb2T3I4zL1R.jpg' },
      ],
    });
    continue;
  }
  
  const refMovie = realMovies[i % realMovies.length];
  
  allData.push({
    id: i.toString(),
    title: i < realMovies.length * 2 ? refMovie.title : `${refMovie.title} ${Math.ceil(i / realMovies.length)}`,
    image: refMovie.image,
    duration: `${Math.floor(Math.random() * 2) + 1}h ${Math.floor(Math.random() * 60)}m`,
    genre: refMovie.genre,
    year: (2010 + Math.floor(Math.random() * 14)).toString(),
    rating: refMovie.rating,
    type: refMovie.type,
    description: refMovie.description,
    cast: []
  });
}

const fileContent = `
export type Movie = {
  id: string;
  title: string;
  image: string;
  duration: string;
  genre: string;
  year: string;
  rating: string;
  type: string;
  description: string;
  cast?: { name: string; character: string; image: string; }[];
};

export const MOVIES_DATA: { hero: any, all: Movie[] } = {
  hero: {
    id: 'hero-1',
    title: 'Arcane: League of Legends',
    description: 'Every legend has a beginning. Watch the highly acclaimed series now.',
    image: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg',
  },
  all: ${JSON.stringify(allData, null, 2)}
};
`;

fs.writeFileSync('c:\\Users\\krazz\\Downloads\\appp\\constants\\Movies.ts', fileContent);
