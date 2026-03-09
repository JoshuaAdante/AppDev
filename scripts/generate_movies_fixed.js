const fs = require('fs');

const providedMovies = [
  // 1. Action
  { title: "Mad Max: Fury Road", genre: "Action", rating: "18+", description: "In a desert wasteland, Max helps a group escape a tyrant warlord.", cast: [{name:"Tom Hardy",character:"Max"},{name:"Charlize Theron",character:"Furiosa"},{name:"Nicholas Hoult",character:"Nux"}], image: "https://upload.wikimedia.org/wikipedia/en/2/23/Mad_Max_Fury_Road.jpg" },
  { title: "The Dark Knight", genre: "Action", rating: "PG-13", description: "Batman battles the Joker, a criminal mastermind terrorizing Gotham.", cast: [{name:"Christian Bale",character:"Batman"},{name:"Heath Ledger",character:"Joker"},{name:"Gary Oldman",character:"Gordon"}], image: "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg" },
  { title: "Die Hard", genre: "Action", rating: "18+", description: "A police officer fights terrorists inside a skyscraper.", cast: [{name:"Bruce Willis",character:"John McClane"},{name:"Alan Rickman",character:"Hans Gruber"},{name:"Bonnie Bedelia",character:"Holly"}], image: "https://upload.wikimedia.org/wikipedia/en/7/7e/Die_hard.jpg" },
  { title: "Gladiator", genre: "Action", rating: "18+", description: "A Roman general becomes a gladiator to seek revenge.", cast: [{name:"Russell Crowe",character:"Maximus"},{name:"Joaquin Phoenix",character:"Commodus"},{name:"Connie Nielsen",character:"Lucilla"}], image: "https://upload.wikimedia.org/wikipedia/en/8/8d/Gladiator_ver1.jpg" },
  { title: "John Wick", genre: "Action", rating: "18+", description: "A retired assassin returns to the underworld after a personal tragedy.", cast: [{name:"Keanu Reeves",character:"John Wick"},{name:"Ian McShane",character:"Winston"},{name:"Willem Dafoe",character:"Marcus"}], image: "https://upload.wikimedia.org/wikipedia/en/9/98/John_Wick_TeaserPoster.jpg" },

  // 2. Comedy
  { title: "The Mask", genre: "Comedy", rating: "PG-13", description: "A man finds a magical mask that turns him into a wild cartoon-like character.", cast: [{name:"Jim Carrey",character:"Stanley Ipkiss"},{name:"Cameron Diaz",character:"Tina"}], image: "https://upload.wikimedia.org/wikipedia/en/0/0a/The_Mask_film.jpg" },
  { title: "Home Alone", genre: "Comedy", rating: "PG-13", description: "A boy defends his house from burglars after being left home alone.", cast: [{name:"Macaulay Culkin",character:"Kevin"},{name:"Joe Pesci",character:"Harry"}], image: "https://upload.wikimedia.org/wikipedia/en/7/76/Home_alone_poster.jpg" },
  { title: "Superbad", genre: "Comedy", rating: "18+", description: "Two teenagers try to enjoy their final days before graduation.", cast: [{name:"Jonah Hill",character:"Seth"},{name:"Michael Cera",character:"Evan"}], image: "https://upload.wikimedia.org/wikipedia/en/8/8b/Superbad_Poster.png" },
  { title: "Mrs. Doubtfire", genre: "Comedy", rating: "PG-13", description: "A father disguises himself as a nanny to see his kids.", cast: [{name:"Robin Williams",character:"Daniel"},{name:"Sally Field",character:"Miranda"}], image: "https://upload.wikimedia.org/wikipedia/en/5/5a/Mrs._Doubtfire.jpg" },
  { title: "The Hangover", genre: "Comedy", rating: "18+", description: "Friends wake up after a wild party in Las Vegas with no memory.", cast: [{name:"Bradley Cooper",character:"Phil"},{name:"Ed Helms",character:"Stu"}], image: "https://upload.wikimedia.org/wikipedia/en/b/b9/Hangoverposter09.jpg" },

  // 3. Horror
  { title: "The Conjuring", genre: "Horror", rating: "18+", description: "Paranormal investigators help a family haunted by dark forces.", cast: [{name:"Vera Farmiga",character:"Lorraine"},{name:"Patrick Wilson",character:"Ed"}], image: "https://upload.wikimedia.org/wikipedia/en/1/1f/Conjuring_poster.jpg" },
  { title: "It", genre: "Horror", rating: "18+", description: "A group of kids face a terrifying clown named Pennywise.", cast: [{name:"Bill Skarsgård",character:"Pennywise"},{name:"Finn Wolfhard",character:"Richie"}], image: "https://upload.wikimedia.org/wikipedia/en/5/5a/It_%282017%29_poster.jpg" },
  { title: "A Quiet Place", genre: "Horror", rating: "PG-13", description: "A family must stay silent to survive monsters that hunt by sound.", cast: [{name:"Emily Blunt",character:"Evelyn"},{name:"John Krasinski",character:"Lee"}], image: "https://upload.wikimedia.org/wikipedia/en/a/a0/A_Quiet_Place_film_poster.png" },
  { title: "The Exorcist", genre: "Horror", rating: "18+", description: "A priest performs an exorcism on a possessed girl.", cast: [{name:"Ellen Burstyn",character:"Chris"},{name:"Linda Blair",character:"Regan"}], image: "https://upload.wikimedia.org/wikipedia/en/7/7b/Exorcist_ver2.jpg" },
  { title: "Get Out", genre: "Horror", rating: "18+", description: "A man uncovers disturbing secrets while visiting his girlfriend’s family.", cast: [{name:"Daniel Kaluuya",character:"Chris"},{name:"Allison Williams",character:"Rose"}], image: "https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png" },

  // 4. Romance
  { title: "Titanic", genre: "Romance", rating: "PG-13", description: "Two lovers meet aboard the doomed ship Titanic.", cast: [{name:"Leonardo DiCaprio",character:"Jack"},{name:"Kate Winslet",character:"Rose"}], image: "https://upload.wikimedia.org/wikipedia/en/2/22/Titanic_poster.jpg" },
  { title: "The Notebook", genre: "Romance", rating: "PG-13", description: "A couple’s love story spans many decades.", cast: [{name:"Ryan Gosling",character:"Noah"},{name:"Rachel McAdams",character:"Allie"}], image: "https://upload.wikimedia.org/wikipedia/en/8/86/Posternotebook.jpg" },
  { title: "La La Land", genre: "Romance", rating: "PG-13", description: "A musician and actress chase dreams while falling in love.", cast: [{name:"Ryan Gosling",character:"Sebastian"},{name:"Emma Stone",character:"Mia"}], image: "https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png" },
  { title: "Before Sunrise", genre: "Romance", rating: "18+", description: "Two strangers meet on a train and spend one night together in Vienna.", cast: [{name:"Ethan Hawke",character:"Jesse"},{name:"Julie Delpy",character:"Céline"}], image: "https://upload.wikimedia.org/wikipedia/en/d/da/Before_Sunrise_poster.jpg" },
  { title: "Pride & Prejudice", genre: "Romance", rating: "PG-13", description: "Elizabeth Bennet navigates love and social class in England.", cast: [{name:"Keira Knightley",character:"Elizabeth"},{name:"Matthew Macfadyen",character:"Mr. Darcy"}], image: "https://upload.wikimedia.org/wikipedia/en/8/8e/Pride_%26_Prejudice_%282005%29.jpg" },

  // 5. Sci-Fi
  { title: "Interstellar", genre: "Sci-Fi", rating: "PG-13", description: "Astronauts travel through a wormhole to save humanity.", cast: [{name:"Matthew McConaughey",character:"Cooper"},{name:"Anne Hathaway",character:"Brand"}], image: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg" },
  { title: "The Matrix", genre: "Sci-Fi", rating: "18+", description: "A hacker learns reality is a simulated world controlled by machines.", cast: [{name:"Keanu Reeves",character:"Neo"},{name:"Laurence Fishburne",character:"Morpheus"}], image: "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg" },
  { title: "Avatar", genre: "Sci-Fi", rating: "PG-13", description: "Humans explore a distant alien planet called Pandora.", cast: [{name:"Sam Worthington",character:"Jake"},{name:"Zoe Saldana",character:"Neytiri"}], image: "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg" },
  { title: "Blade Runner 2049", genre: "Sci-Fi", rating: "18+", description: "A replicant hunter uncovers a dangerous secret.", cast: [{name:"Ryan Gosling",character:"K"},{name:"Harrison Ford",character:"Rick Deckard"}], image: "https://upload.wikimedia.org/wikipedia/en/2/27/Blade_Runner_2049_logo.png" },
  { title: "Arrival", genre: "Sci-Fi", rating: "PG-13", description: "A linguist communicates with aliens visiting Earth.", cast: [{name:"Amy Adams",character:"Louise"},{name:"Jeremy Renner",character:"Ian"}], image: "https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg" },

  // 6. Fantasy
  { title: "The Lord of the Rings", genre: "Fantasy", rating: "PG-13", description: "A hobbit begins a dangerous journey to destroy a powerful ring.", cast: [{name:"Elijah Wood",character:"Frodo"},{name:"Ian McKellen",character:"Gandalf"}], image: "https://upload.wikimedia.org/wikipedia/en/8/87/Ringstrilogyposter.jpg" },
  { title: "Harry Potter", genre: "Fantasy", rating: "PG-13", description: "A young boy discovers he is a wizard.", cast: [{name:"Daniel Radcliffe",character:"Harry"},{name:"Emma Watson",character:"Hermione"}], image: "https://upload.wikimedia.org/wikipedia/en/c/c1/Harry_Potter_and_the_Sorcerer%27s_Stone.jpg" },
  { title: "Pan's Labyrinth", genre: "Fantasy", rating: "18+", description: "A girl discovers a mysterious magical labyrinth during wartime Spain.", cast: [{name:"Ivana Baquero",character:"Ofelia"}], image: "https://upload.wikimedia.org/wikipedia/en/6/67/Pan%27s_Labyrinth.jpg" },
  { title: "Chronicles of Narnia", genre: "Fantasy", rating: "Kids", description: "Four siblings discover a magical world inside a wardrobe.", cast: [{name:"Georgie Henley",character:"Lucy"}], image: "https://upload.wikimedia.org/wikipedia/en/c/cb/The_Chronicles_of_Narnia_poster.jpg" },
  { title: "Doctor Strange", genre: "Fantasy", rating: "PG-13", description: "A surgeon becomes a powerful sorcerer.", cast: [{name:"Benedict Cumberbatch",character:"Stephen Strange"}], image: "https://upload.wikimedia.org/wikipedia/en/c/c7/Doctor_Strange_poster.jpg" },

  // 7. Thriller
  { title: "Se7en", genre: "Thriller", rating: "18+", description: "Two detectives hunt a serial killer using the seven deadly sins.", cast: [{name:"Brad Pitt",character:"Mills"},{name:"Morgan Freeman",character:"Somerset"}], image: "https://upload.wikimedia.org/wikipedia/en/6/68/Seven_%28movie%29_poster.jpg" },
  { title: "Gone Girl", genre: "Thriller", rating: "18+", description: "A man becomes the main suspect in his wife's mysterious disappearance.", cast: [{name:"Ben Affleck",character:"Nick"},{name:"Rosamund Pike",character:"Amy"}], image: "https://upload.wikimedia.org/wikipedia/en/0/05/Gone_Girl_Poster.jpg" },
  { title: "Shutter Island", genre: "Thriller", rating: "18+", description: "A U.S. Marshal investigates a psychiatric facility on an isolated island.", cast: [{name:"Leonardo DiCaprio",character:"Teddy"},{name:"Mark Ruffalo",character:"Chuck"}], image: "https://upload.wikimedia.org/wikipedia/en/7/76/Shutterislandposter.jpg" },
  { title: "Prisoners", genre: "Thriller", rating: "18+", description: "A father takes desperate actions after his daughter goes missing.", cast: [{name:"Hugh Jackman",character:"Keller"},{name:"Jake Gyllenhaal",character:"Loki"}], image: "https://upload.wikimedia.org/wikipedia/en/6/63/Prisoners2013Poster.jpg" },
  { title: "The Silence of the Lambs", genre: "Thriller", rating: "18+", description: "An FBI trainee seeks help from a brilliant but dangerous killer.", cast: [{name:"Jodie Foster",character:"Clarice"},{name:"Anthony Hopkins",character:"Hannibal"}], image: "https://upload.wikimedia.org/wikipedia/en/8/86/The_Silence_of_the_Lambs_poster.jpg" },

  // 8. Animation / Kids
  { title: "Toy Story", genre: "Animation", rating: "Kids", description: "Toys come to life when humans are not around.", cast: [{name:"Tom Hanks",character:"Woody"},{name:"Tim Allen",character:"Buzz"}], image: "https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg" },
  { title: "Frozen", genre: "Animation", rating: "Kids", description: "A princess with ice powers struggles to control her magic.", cast: [{name:"Kristen Bell",character:"Anna"},{name:"Idina Menzel",character:"Elsa"}], image: "https://upload.wikimedia.org/wikipedia/en/0/05/Frozen_%282013_film%29_poster.jpg" },
  { title: "Finding Nemo", genre: "Animation", rating: "Kids", description: "A clownfish travels across the ocean to find his missing son.", cast: [{name:"Albert Brooks",character:"Marlin"},{name:"Ellen DeGeneres",character:"Dory"}], image: "https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg" },
  { title: "Spider-Man: Into the Spider-Verse", genre: "Animation", rating: "PG-13", description: "Multiple Spider-People from different universes unite to save reality.", cast: [{name:"Shameik Moore",character:"Miles"}], image: "https://upload.wikimedia.org/wikipedia/en/f/fb/Spider-Man_Into_the_Spider-Verse_poster.jpg" },
  { title: "The Lion King", genre: "Animation", rating: "Kids", description: "A young lion prince must reclaim his kingdom.", cast: [{name:"Matthew Broderick",character:"Simba"},{name:"James Earl Jones",character:"Mufasa"}], image: "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg" },

  // 9. Crime
  { title: "The Godfather", genre: "Crime", rating: "18+", description: "The story of a powerful mafia family in America.", cast: [{name:"Marlon Brando",character:"Vito Corleone"},{name:"Al Pacino",character:"Michael"}], image: "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg" },
  { title: "Scarface", genre: "Crime", rating: "18+", description: "A Cuban immigrant becomes a powerful drug lord.", cast: [{name:"Al Pacino",character:"Tony Montana"}], image: "https://upload.wikimedia.org/wikipedia/en/7/71/Scarface_-_1983_film.jpg" },
  { title: "Goodfellas", genre: "Crime", rating: "18+", description: "The rise and fall of a gangster in the mob world.", cast: [{name:"Ray Liotta",character:"Henry"},{name:"Robert De Niro",character:"Jimmy"}], image: "https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg" },
  { title: "The Departed", genre: "Crime", rating: "18+", description: "An undercover cop and a mole inside the police hunt each other.", cast: [{name:"Leonardo DiCaprio",character:"Billy"},{name:"Matt Damon",character:"Colin"}], image: "https://upload.wikimedia.org/wikipedia/en/5/50/Departed234.jpg" },
  { title: "Heat", genre: "Crime", rating: "18+", description: "A detective pursues a professional bank robber.", cast: [{name:"Al Pacino",character:"Vincent"},{name:"Robert De Niro",character:"Neil"}], image: "https://upload.wikimedia.org/wikipedia/en/0/0c/Heat1995poster.jpg" },

  // 10. Adventure
  { title: "Indiana Jones", genre: "Adventure", rating: "PG-13", description: "An archaeologist searches for the legendary Ark of the Covenant.", cast: [{name:"Harrison Ford",character:"Indiana"}], image: "https://upload.wikimedia.org/wikipedia/en/4/4b/Raiders_of_the_Lost_Ark.jpg" },
  { title: "Jurassic Park", genre: "Adventure", rating: "PG-13", description: "Scientists create a park full of living dinosaurs.", cast: [{name:"Sam Neill",character:"Alan Grant"},{name:"Laura Dern",character:"Ellie"}], image: "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg" },
  { title: "Pirates of the Caribbean", genre: "Adventure", rating: "PG-13", description: "Pirates search for a cursed treasure.", cast: [{name:"Johnny Depp",character:"Jack Sparrow"},{name:"Orlando Bloom",character:"Will Turner"}], image: "https://upload.wikimedia.org/wikipedia/en/3/3b/Pirates_of_the_Caribbean_-_The_Curse_of_the_Black_Pearl.png" },
  { title: "The Mummy", genre: "Adventure", rating: "PG-13", description: "Adventurers awaken an ancient Egyptian curse.", cast: [{name:"Brendan Fraser",character:"Rick"},{name:"Rachel Weisz",character:"Evelyn"}], image: "https://upload.wikimedia.org/wikipedia/en/3/3c/Mummy_ver1.jpg" },
  { title: "Jumanji: Welcome to the Jungle", genre: "Adventure", rating: "PG-13", description: "Teenagers are trapped inside a magical video game.", cast: [{name:"Dwayne Johnson",character:"Bravestone"},{name:"Kevin Hart",character:"Finbar"}], image: "https://upload.wikimedia.org/wikipedia/en/d/dc/Jumanji_Welcome_to_the_Jungle.png" }
];

const extraPosters = [
  "https://image.tmdb.org/t/p/w500/t6HIqrHeCPbzH5z06A9ZqJmN1S0.jpg",
  "https://image.tmdb.org/t/p/w500/vDGr1YdrlfbU9wxTOdpf3zChmv9.jpg",
  "https://image.tmdb.org/t/p/w500/efb6h4sSj6zP3a0X9ofKq0HkGZN.jpg",
  "https://image.tmdb.org/t/p/w500/vpfJK9F0JZcAWcbPtniKngYih2G.jpg",
  "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1R80vFA6glBDx.jpg",
  "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
  "https://image.tmdb.org/t/p/w500/ryr5CGmpmdoEhyH0t9Dq1lWzIfG.jpg",
  "https://image.tmdb.org/t/p/w500/xuM2XEuqOqLq9pG7oAtoEqo3tYm.jpg"
];

const allData = [];
let idCounter = 1;

providedMovies.forEach((m) => {
  allData.push({
    id: idCounter.toString(),
    title: m.title,
    image: m.image,
    duration: (Math.floor(Math.random() * 2) + 1) + "h " + Math.floor(Math.random() * 60) + "m",
    genre: m.genre,
    year: (1980 + Math.floor(Math.random() * 44)).toString(),
    rating: m.rating,
    type: 'Movie',
    description: m.description,
    cast: m.cast.map(c => ({
      name: c.name,
      character: c.character,
      image: "https://ui-avatars.com/api/?name=" + encodeURIComponent(c.name) + "&background=random"
    }))
  });
  idCounter++;
});

const titles = ["Mystery", "Legend", "Story", "Tale", "Adventure", "Rise", "Fall", "Return", "Dawn", "End", "Beginning", "Legacy"];
const genres = ["Action", "Sci-Fi", "Comedy", "Fantasy", "Thriller", "Horror", "Animation", "Romance", "Crime", "Adventure"];

for (let i = 0; i < 55; i++) {
  const isKids = i % 5 === 0;
  const isAdult = i % 4 === 0 && !isKids;
  
  let rating = 'PG-13';
  if (isKids) rating = 'Kids';
  if (isAdult) rating = '18+';

  const genre = isKids ? 'Animation' : (isAdult ? 'Horror' : genres[Math.floor(Math.random() * genres.length)]);
  const title = "The " + titles[Math.floor(Math.random() * titles.length)] + " of " + titles[Math.floor(Math.random() * titles.length)] + " " + (i + 2);
  
  allData.push({
    id: idCounter.toString(),
    title: title,
    image: extraPosters[i % extraPosters.length],
    duration: (Math.floor(Math.random() * 2) + 1) + "h " + Math.floor(Math.random() * 60) + "m",
    genre: genre,
    year: (2010 + Math.floor(Math.random() * 14)).toString(),
    rating: rating,
    type: Math.random() > 0.8 ? 'Series' : 'Movie',
    description: "A phenomenal " + genre + " cinematic experience featuring stunning visuals and a thrilling storyline.",
    cast: [
      { name: "John Doe", character: "Hero", image: "https://ui-avatars.com/api/?name=John+Doe&background=random" }
    ]
  });
  idCounter++;
}

const fileContent = "export type Movie = {\n" +
"  id: string;\n" +
"  title: string;\n" +
"  image: string;\n" +
"  duration: string;\n" +
"  genre: string;\n" +
"  year: string;\n" +
"  rating: string;\n" +
"  type: string;\n" +
"  description: string;\n" +
"  cast?: { name: string; character: string; image: string; }[];\n" +
"};\n\n" +
"export const MOVIES_DATA: { hero: any, all: Movie[] } = {\n" +
"  hero: {\n" +
"    id: 'hero-1',\n" +
"    title: 'Arcane: League of Legends',\n" +
"    description: 'Every legend has a beginning. Watch the highly acclaimed series now.',\n" +
"    image: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg',\n" +
"  },\n" +
"  all: " + JSON.stringify(allData, null, 2) + "\n" +
"};\n";

fs.writeFileSync('c:\\\\Users\\\\krazz\\\\Downloads\\\\appp\\\\constants\\\\Movies.ts', fileContent);
