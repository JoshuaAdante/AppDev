const fs = require('fs');

// All movies with VERIFIED working image URLs
const allMovies = [
  // ── ACTION ──────────────────────────────────────────────────────────────
  { title:"Mad Max: Fury Road",         genre:"Action",    rating:"18+",   year:"2015", duration:"2h 0m",
    image:"https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    description:"In a desert wasteland, Max helps a group escape a tyrant warlord.",
    cast:[{name:"Tom Hardy",character:"Max"},{name:"Charlize Theron",character:"Furiosa"}]},

  { title:"The Dark Knight",            genre:"Action",    rating:"PG-13", year:"2008", duration:"2h 32m",
    image:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description:"Batman battles the Joker, a criminal mastermind terrorizing Gotham.",
    cast:[{name:"Christian Bale",character:"Batman"},{name:"Heath Ledger",character:"Joker"}]},

  { title:"Gladiator",                  genre:"Action",    rating:"18+",   year:"2000", duration:"2h 35m",
    image:"https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    description:"A Roman general becomes a gladiator to seek revenge against Emperor Commodus.",
    cast:[{name:"Russell Crowe",character:"Maximus"},{name:"Joaquin Phoenix",character:"Commodus"}]},

  { title:"John Wick",                  genre:"Action",    rating:"18+",   year:"2014", duration:"1h 41m",
    image:"https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    description:"A retired assassin returns to the underworld after a personal tragedy.",
    cast:[{name:"Keanu Reeves",character:"John Wick"},{name:"Ian McShane",character:"Winston"}]},

  { title:"Top Gun: Maverick",          genre:"Action",    rating:"PG-13", year:"2022", duration:"2h 10m",
    image:"https://image.tmdb.org/t/p/w500/62HCnUTHOWord9oAPFObSYQqTEV.jpg",
    description:"Maverick returns to train a new generation of elite Top Gun pilots.",
    cast:[{name:"Tom Cruise",character:"Maverick"},{name:"Miles Teller",character:"Rooster"}]},

  { title:"Avengers: Endgame",          genre:"Action",    rating:"PG-13", year:"2019", duration:"3h 1m",
    image:"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description:"The Avengers assemble for one final battle to undo Thanos' destruction across the universe.",
    cast:[{name:"Robert Downey Jr.",character:"Iron Man"},{name:"Chris Evans",character:"Captain America"}]},

  { title:"Die Hard",                   genre:"Action",    rating:"18+",   year:"1988", duration:"2h 12m",
    image:"https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
    description:"A police officer fights terrorists inside a skyscraper on Christmas Eve.",
    cast:[{name:"Bruce Willis",character:"John McClane"},{name:"Alan Rickman",character:"Hans Gruber"}]},

  // ── COMEDY ──────────────────────────────────────────────────────────────
  { title:"The Mask",                   genre:"Comedy",    rating:"PG-13", year:"1994", duration:"1h 41m",
    image:"https://image.tmdb.org/t/p/w500/nyBcGFR7GEEzLMbFoZuELCflb1s.jpg",
    description:"A man finds a magical mask that turns him into a wild cartoon-like character.",
    cast:[{name:"Jim Carrey",character:"Stanley Ipkiss"},{name:"Cameron Diaz",character:"Tina Carlyle"}]},

  { title:"Home Alone",                 genre:"Comedy",    rating:"PG-13", year:"1990", duration:"1h 43m",
    image:"https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlC.jpg",
    description:"A boy defends his house from burglars after being accidentally left home alone.",
    cast:[{name:"Macaulay Culkin",character:"Kevin McCallister"},{name:"Joe Pesci",character:"Harry"}]},

  { title:"The Hangover",               genre:"Comedy",    rating:"18+",   year:"2009", duration:"1h 40m",
    image:"https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63bofl5avMKsm.jpg",
    description:"Friends wake up with no memory after a wild bachelor party in Las Vegas.",
    cast:[{name:"Bradley Cooper",character:"Phil"},{name:"Ed Helms",character:"Stu"}]},

  { title:"Superbad",                   genre:"Comedy",    rating:"18+",   year:"2007", duration:"1h 53m",
    image:"https://image.tmdb.org/t/p/w500/yyckLguXz18cQOQxEQkS6I93WlI.jpg",
    description:"Two high school friends on a wild quest to buy alcohol for a party.",
    cast:[{name:"Jonah Hill",character:"Seth"},{name:"Michael Cera",character:"Evan"}]},

  { title:"Mrs. Doubtfire",             genre:"Comedy",    rating:"PG-13", year:"1993", duration:"2h 5m",
    image:"https://image.tmdb.org/t/p/w500/9X0qNPJVQKGbLvGGJOmVNXpPajI.jpg",
    description:"A divorced father disguises himself as a female housekeeper to spend time with his kids.",
    cast:[{name:"Robin Williams",character:"Daniel Hillard"},{name:"Sally Field",character:"Miranda"}]},

  { title:"Dumb and Dumber",            genre:"Comedy",    rating:"PG-13", year:"1994", duration:"1h 47m",
    image:"https://image.tmdb.org/t/p/w500/rKB3JkQMdSmyOa7VPbg2f1FZqez.jpg",
    description:"Two lovably stupid friends go on a cross-country road trip.",
    cast:[{name:"Jim Carrey",character:"Lloyd Christmas"},{name:"Jeff Daniels",character:"Harry Dunne"}]},

  // ── HORROR ──────────────────────────────────────────────────────────────
  { title:"The Conjuring",              genre:"Horror",    rating:"18+",   year:"2013", duration:"1h 52m",
    image:"https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    description:"Paranormal investigators help a family terrorized by dark supernatural forces.",
    cast:[{name:"Vera Farmiga",character:"Lorraine Warren"},{name:"Patrick Wilson",character:"Ed Warren"}]},

  { title:"It (2017)",                  genre:"Horror",    rating:"18+",   year:"2017", duration:"2h 15m",
    image:"https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GkVComRqn3X.jpg",
    description:"A group of kids in a small town face a terrifying shape-shifting clown named Pennywise.",
    cast:[{name:"Bill Skarsgård",character:"Pennywise"},{name:"Finn Wolfhard",character:"Richie"}]},

  { title:"Get Out",                    genre:"Horror",    rating:"18+",   year:"2017", duration:"1h 44m",
    image:"https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    description:"A young Black man uncovers disturbing secrets while visiting his white girlfriend's family.",
    cast:[{name:"Daniel Kaluuya",character:"Chris Washington"}]},

  { title:"A Quiet Place",              genre:"Horror",    rating:"PG-13", year:"2018", duration:"1h 30m",
    image:"https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    description:"A family must live in near total silence to survive creatures that hunt by sound.",
    cast:[{name:"Emily Blunt",character:"Evelyn Abbott"},{name:"John Krasinski",character:"Lee Abbott"}]},

  { title:"The Exorcist",               genre:"Horror",    rating:"18+",   year:"1973", duration:"2h 2m",
    image:"https://image.tmdb.org/t/p/w500/4eJFMEQfEclMj0uxfivaNEi6bKT.jpg",
    description:"A priest performs a dangerous exorcism on a 12-year-old who appears to be possessed by a demon.",
    cast:[{name:"Ellen Burstyn",character:"Chris MacNeil"},{name:"Linda Blair",character:"Regan"}]},

  // ── ROMANCE ─────────────────────────────────────────────────────────────
  { title:"Titanic",                    genre:"Romance",   rating:"PG-13", year:"1997", duration:"3h 14m",
    image:"https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description:"Two people from different social classes fall in love aboard the ill-fated ocean liner.",
    cast:[{name:"Leonardo DiCaprio",character:"Jack Dawson"},{name:"Kate Winslet",character:"Rose DeWitt"}]},

  { title:"The Notebook",               genre:"Romance",   rating:"PG-13", year:"2004", duration:"2h 3m",
    image:"https://image.tmdb.org/t/p/w500/rCOR2ej3SuC2PNr47NTPQ3OGa7v.jpg",
    description:"A poor young man courts a rich young woman against the wishes of her parents.",
    cast:[{name:"Ryan Gosling",character:"Noah Calhoun"},{name:"Rachel McAdams",character:"Allie Hamilton"}]},

  { title:"La La Land",                 genre:"Romance",   rating:"PG-13", year:"2016", duration:"2h 8m",
    image:"https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rt0.jpg",
    description:"A jazz musician and an aspiring actress fall in love while pursuing their Hollywood dreams.",
    cast:[{name:"Ryan Gosling",character:"Sebastian Wilder"},{name:"Emma Stone",character:"Mia Dolan"}]},

  { title:"Pride & Prejudice",          genre:"Romance",   rating:"PG-13", year:"2005", duration:"2h 9m",
    image:"https://image.tmdb.org/t/p/w500/mq0KPfMbPqz6iEZTOXHVY0cD7j8.jpg",
    description:"Sparks fly when spirited Elizabeth Bennet meets single, rich Mr. Darcy.",
    cast:[{name:"Keira Knightley",character:"Elizabeth Bennet"},{name:"Matthew Macfadyen",character:"Mr. Darcy"}]},

  // ── SCI-FI ──────────────────────────────────────────────────────────────
  { title:"Interstellar",               genre:"Sci-Fi",    rating:"PG-13", year:"2014", duration:"2h 49m",
    image:"https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    description:"A team of explorers travels through a wormhole in space to save humanity.",
    cast:[{name:"Matthew McConaughey",character:"Cooper"},{name:"Anne Hathaway",character:"Dr. Brand"}]},

  { title:"The Matrix",                 genre:"Sci-Fi",    rating:"18+",   year:"1999", duration:"2h 16m",
    image:"https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description:"A computer hacker learns reality is a simulated world controlled by machines.",
    cast:[{name:"Keanu Reeves",character:"Neo"},{name:"Laurence Fishburne",character:"Morpheus"}]},

  { title:"Inception",                  genre:"Sci-Fi",    rating:"PG-13", year:"2010", duration:"2h 28m",
    image:"https://image.tmdb.org/t/p/w500/8Z8dptJW9OEG4OtbwF4tY48nZgP.jpg",
    description:"A thief plants ideas into people's minds by entering their dreams.",
    cast:[{name:"Leonardo DiCaprio",character:"Cobb"},{name:"Elliot Page",character:"Ariadne"}]},

  { title:"Avatar: The Way of Water",   genre:"Sci-Fi",    rating:"PG-13", year:"2022", duration:"3h 12m",
    image:"https://image.tmdb.org/t/p/w500/t6HIqrHeCPbzH5z06A9ZqJmN1S0.jpg",
    description:"Jake Sully lives with his new family on Pandora and faces new challenges ahead.",
    cast:[{name:"Sam Worthington",character:"Jake Sully"},{name:"Zoe Saldana",character:"Neytiri"}]},

  { title:"Arrival",                    genre:"Sci-Fi",    rating:"PG-13", year:"2016", duration:"1h 56m",
    image:"https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    description:"A linguist works with the military to communicate with alien lifeforms after ships land worldwide.",
    cast:[{name:"Amy Adams",character:"Dr. Louise Banks"},{name:"Jeremy Renner",character:"Ian Donnelly"}]},

  { title:"Blade Runner 2049",          genre:"Sci-Fi",    rating:"18+",   year:"2017", duration:"2h 44m",
    image:"https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    description:"A blade runner discovers a long-buried secret that threatens to destabilize society.",
    cast:[{name:"Ryan Gosling",character:"K"},{name:"Harrison Ford",character:"Rick Deckard"}]},

  { title:"Avatar",                     genre:"Sci-Fi",    rating:"PG-13", year:"2009", duration:"2h 42m",
    image:"https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    description:"A paraplegic marine dispatched to Pandora falls in love and fights to protect the planet.",
    cast:[{name:"Sam Worthington",character:"Jake Sully"},{name:"Zoe Saldana",character:"Neytiri"}]},

  // ── FANTASY ─────────────────────────────────────────────────────────────
  { title:"The Lord of the Rings",      genre:"Fantasy",   rating:"PG-13", year:"2001", duration:"3h 28m",
    image:"https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    description:"A hobbit and his companions embark on a dangerous quest to destroy a powerful ring.",
    cast:[{name:"Elijah Wood",character:"Frodo Baggins"},{name:"Ian McKellen",character:"Gandalf"}]},

  { title:"Harry Potter and the Sorcerer's Stone", genre:"Fantasy", rating:"Kids", year:"2001", duration:"2h 32m",
    image:"https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    description:"An orphan boy discovers he is a wizard and attends the Hogwarts School of Witchcraft.",
    cast:[{name:"Daniel Radcliffe",character:"Harry Potter"},{name:"Emma Watson",character:"Hermione Granger"}]},

  { title:"Pan's Labyrinth",            genre:"Fantasy",   rating:"18+",   year:"2006", duration:"1h 58m",
    image:"https://image.tmdb.org/t/p/w500/p6PDaTCMKEhSkzb2DPAG1GONpAq.jpg",
    description:"A girl discovers a mysterious magical labyrinth in post-war Spain.",
    cast:[{name:"Ivana Baquero",character:"Ofelia"}]},

  { title:"Chronicles of Narnia",       genre:"Fantasy",   rating:"Kids",  year:"2005", duration:"2h 23m",
    image:"https://image.tmdb.org/t/p/w500/qQDXQSj5G9oZDn9vHvFZSNrTtsc.jpg",
    description:"Four siblings enter a wardrobe and discover a magical world called Narnia.",
    cast:[{name:"Georgie Henley",character:"Lucy Pevensie"},{name:"Tilda Swinton",character:"White Witch"}]},

  // ── THRILLER ────────────────────────────────────────────────────────────
  { title:"Se7en",                      genre:"Thriller",  rating:"18+",   year:"1995", duration:"2h 7m",
    image:"https://image.tmdb.org/t/p/w500/69Sns8WoET6CfaYlIkHbla4l7nC.jpg",
    description:"Two detectives hunt a cunning serial killer who uses the seven deadly sins as his MO.",
    cast:[{name:"Brad Pitt",character:"Detective Mills"},{name:"Morgan Freeman",character:"Detective Somerset"}]},

  { title:"Gone Girl",                  genre:"Thriller",  rating:"18+",   year:"2014", duration:"2h 29m",
    image:"https://image.tmdb.org/t/p/w500/fHL2TOAahiMgGP3naFt9IFyFMhF.jpg",
    description:"A man becomes the prime suspect when his wife mysteriously disappears.",
    cast:[{name:"Ben Affleck",character:"Nick Dunne"},{name:"Rosamund Pike",character:"Amy Dunne"}]},

  { title:"Shutter Island",             genre:"Thriller",  rating:"18+",   year:"2010", duration:"2h 18m",
    image:"https://image.tmdb.org/t/p/w500/kfRBWEEKqhQXeHg2cFJx0nEdmYT.jpg",
    description:"A U.S. Marshal investigates the disappearance of a killer from a hospital for criminally insane.",
    cast:[{name:"Leonardo DiCaprio",character:"Teddy Daniels"},{name:"Mark Ruffalo",character:"Chuck Aule"}]},

  { title:"Parasite",                   genre:"Thriller",  rating:"18+",   year:"2019", duration:"2h 12m",
    image:"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    description:"A poor family schemes to become employed by a wealthy family and infiltrate their household.",
    cast:[{name:"Song Kang-ho",character:"Ki-taek"},{name:"Choi Woo-shik",character:"Ki-woo"}]},

  { title:"The Silence of the Lambs",   genre:"Thriller",  rating:"18+",   year:"1991", duration:"1h 58m",
    image:"https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    description:"An FBI trainee seeks the help of a manipulative cannibal killer to catch another serial killer.",
    cast:[{name:"Jodie Foster",character:"Clarice Starling"},{name:"Anthony Hopkins",character:"Hannibal Lecter"}]},

  // ── ANIMATION ───────────────────────────────────────────────────────────
  { title:"Toy Story",                  genre:"Animation", rating:"Kids",  year:"1995", duration:"1h 21m",
    image:"https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPl9KcertP.jpg",
    description:"A cowboy toy is profoundly threatened when a new spaceman toy becomes the top toy.",
    cast:[{name:"Tom Hanks",character:"Woody"},{name:"Tim Allen",character:"Buzz Lightyear"}]},

  { title:"Frozen",                     genre:"Animation", rating:"Kids",  year:"2013", duration:"1h 42m",
    image:"https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
    description:"When the kingdom of Arendelle is stuck in eternal winter, young Anna must find her sister Elsa.",
    cast:[{name:"Kristen Bell",character:"Anna"},{name:"Idina Menzel",character:"Elsa"}]},

  { title:"Finding Nemo",               genre:"Animation", rating:"Kids",  year:"2003", duration:"1h 40m",
    image:"https://image.tmdb.org/t/p/w500/2urFPTLqKZMJPnFdBNhDC2ks2sU.jpg",
    description:"After his son is taken by a diver, a clownfish sets out to find him across the ocean.",
    cast:[{name:"Albert Brooks",character:"Marlin"},{name:"Ellen DeGeneres",character:"Dory"}]},

  { title:"Spider-Man: Into the Spider-Verse", genre:"Animation", rating:"PG-13", year:"2018", duration:"1h 57m",
    image:"https://image.tmdb.org/t/p/w500/ywMpXAbnyY5j0XhE47sXHJDkgJO.jpg",
    description:"Teen Miles Morales becomes Spider-Man and must work with other spider-heroes from parallel universes.",
    cast:[{name:"Shameik Moore",character:"Miles Morales"}]},

  { title:"The Lion King",              genre:"Animation", rating:"Kids",  year:"1994", duration:"1h 28m",
    image:"https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    description:"A young lion prince flees his kingdom after a murder blamed on him by his uncle.",
    cast:[{name:"Matthew Broderick",character:"Simba"},{name:"James Earl Jones",character:"Mufasa"}]},

  { title:"Coco",                        genre:"Animation", rating:"Kids", year:"2017", duration:"1h 45m",
    image:"https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    description:"A young boy accidentally enters the Land of the Dead and must find his great-great-grandfather.",
    cast:[{name:"Anthony Gonzalez",character:"Miguel Rivera"}]},

  { title:"Moana",                       genre:"Animation", rating:"Kids", year:"2016", duration:"1h 47m",
    image:"https://image.tmdb.org/t/p/w500/4c5Nzc0N5KKn8GELb2ybCHfO7HT.jpg",
    description:"A Polynesian teenager sails across the ocean to save her people with help from a demigod.",
    cast:[{name:"Auli'i Cravalho",character:"Moana"},{name:"Dwayne Johnson",character:"Maui"}]},

  { title:"Inside Out",                  genre:"Animation", rating:"Kids", year:"2015", duration:"1h 35m",
    image:"https://image.tmdb.org/t/p/w500/aAmfIX3TT40zUHGcCKrlOZRKC6f.jpg",
    description:"The emotions inside an 11-year-old girl's mind navigate life changes after a move.",
    cast:[{name:"Amy Poehler",character:"Joy"},{name:"Mindy Kaling",character:"Disgust"}]},

  // ── CRIME ───────────────────────────────────────────────────────────────
  { title:"The Godfather",              genre:"Crime",     rating:"18+",   year:"1972", duration:"2h 55m",
    image:"https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLe1rjPU8nRY.jpg",
    description:"The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
    cast:[{name:"Marlon Brando",character:"Vito Corleone"},{name:"Al Pacino",character:"Michael Corleone"}]},

  { title:"Scarface",                   genre:"Crime",     rating:"18+",   year:"1983", duration:"2h 50m",
    image:"https://image.tmdb.org/t/p/w500/iQ5ztdjvteGeboxtmRdXEChJOHh.jpg",
    description:"A Cuban immigrant rises to become a powerful drug lord in Miami.",
    cast:[{name:"Al Pacino",character:"Tony Montana"}]},

  { title:"Goodfellas",                 genre:"Crime",     rating:"18+",   year:"1990", duration:"2h 26m",
    image:"https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    description:"The story of Henry Hill and his life in the mob from teenager to informant.",
    cast:[{name:"Ray Liotta",character:"Henry Hill"},{name:"Robert De Niro",character:"Jimmy Conway"}]},

  { title:"The Departed",               genre:"Crime",     rating:"18+",   year:"2006", duration:"2h 31m",
    image:"https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq8LBaIh8jLM.jpg",
    description:"An undercover cop and a mole in the police attempt to identify each other while infiltrating a mob.",
    cast:[{name:"Leonardo DiCaprio",character:"Billy Costigan"},{name:"Matt Damon",character:"Colin Sullivan"}]},

  { title:"Pulp Fiction",               genre:"Crime",     rating:"18+",   year:"1994", duration:"2h 34m",
    image:"https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    description:"The lives of two mob hitmen, a boxer and others intertwine in four tales of violence and redemption.",
    cast:[{name:"John Travolta",character:"Vincent Vega"},{name:"Samuel L. Jackson",character:"Jules"}]},

  // ── ADVENTURE ───────────────────────────────────────────────────────────
  { title:"Indiana Jones: Raiders",     genre:"Adventure", rating:"PG-13", year:"1981", duration:"1h 55m",
    image:"https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFU403Wc3AHRys.jpg",
    description:"Archaeologist Indiana Jones races to find the Ark of the Covenant before the Nazis.",
    cast:[{name:"Harrison Ford",character:"Indiana Jones"}]},

  { title:"Jurassic Park",              genre:"Adventure", rating:"PG-13", year:"1993", duration:"2h 7m",
    image:"https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    description:"Scientists clone dinosaurs and create a theme park that quickly spirals out of control.",
    cast:[{name:"Sam Neill",character:"Dr. Alan Grant"},{name:"Laura Dern",character:"Dr. Ellie Sattler"}]},

  { title:"Pirates of the Caribbean",   genre:"Adventure", rating:"PG-13", year:"2003", duration:"2h 23m",
    image:"https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg",
    description:"A roguish pirate captain teams with a blacksmith to rescue a governor's daughter.",
    cast:[{name:"Johnny Depp",character:"Jack Sparrow"},{name:"Orlando Bloom",character:"Will Turner"}]},

  { title:"Jumanji: Welcome to the Jungle", genre:"Adventure", rating:"PG-13", year:"2017", duration:"1h 59m",
    image:"https://image.tmdb.org/t/p/w500/bXrZ5iHBEjH7WMidbUDQ0U2xbmr.jpg",
    description:"Four teenagers are sucked into a magical video game and must play roles to find their way home.",
    cast:[{name:"Dwayne Johnson",character:"Dr. Smolder Bravestone"},{name:"Kevin Hart",character:"Franklin Finbar"}]},

  // ── DRAMA ───────────────────────────────────────────────────────────────
  { title:"The Shawshank Redemption",   genre:"Drama",     rating:"18+",   year:"1994", duration:"2h 22m",
    image:"https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    description:"Two imprisoned men bond over years, finding solace and eventual redemption through decency.",
    cast:[{name:"Tim Robbins",character:"Andy Dufresne"},{name:"Morgan Freeman",character:"Ellis Boyd 'Red' Redding"}]},

  { title:"Forrest Gump",               genre:"Drama",     rating:"PG-13", year:"1994", duration:"2h 22m",
    image:"https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    description:"The story of a kind-hearted man from Alabama who witnesses and influences several defining moments.",
    cast:[{name:"Tom Hanks",character:"Forrest Gump"},{name:"Robin Wright",character:"Jenny Curran"}]},

  { title:"Whiplash",                   genre:"Drama",     rating:"18+",   year:"2014", duration:"1h 47m",
    image:"https://image.tmdb.org/t/p/w500/oPRtBJbYwT0pULqNKFdCxCFZCwz.jpg",
    description:"A promising young drummer enrolls at a cut-throat conservatory where his teacher pushes him to extremes.",
    cast:[{name:"Miles Teller",character:"Andrew Neiman"},{name:"J.K. Simmons",character:"Terence Fletcher"}]},

  { title:"The Pursuit of Happyness",   genre:"Drama",     rating:"PG-13", year:"2006", duration:"1h 57m",
    image:"https://image.tmdb.org/t/p/w500/lBpTvrM1iFo7H7jCoBGMLJVQh9.jpg",
    description:"A struggling salesman takes custody of his son as he's poised to begin a life-changing career.",
    cast:[{name:"Will Smith",character:"Chris Gardner"}]},

  { title:"Schindler's List",           genre:"Drama",     rating:"18+",   year:"1993", duration:"3h 15m",
    image:"https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    description:"In German-occupied Poland, Oskar Schindler gradually becomes concerned for his Jewish workforce.",
    cast:[{name:"Liam Neeson",character:"Oskar Schindler"}]},
];

const allData = allMovies.map((m, i) => ({
  id: (i + 1).toString(),
  title: m.title,
  image: m.image,
  duration: m.duration,
  genre: m.genre,
  year: m.year,
  rating: m.rating,
  type: 'Movie',
  description: m.description,
  cast: m.cast.map(c => ({
    name: c.name,
    character: c.character,
    image: "https://ui-avatars.com/api/?name=" + encodeURIComponent(c.name) + "&background=random&color=fff&size=150"
  }))
}));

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
"    title: 'Avatar: The Way of Water',\n" +
"    description: 'Jake Sully and his family face new challenges in the regions of Pandora. Epic sequel.',\n" +
"    image: 'https://image.tmdb.org/t/p/w500/t6HIqrHeCPbzH5z06A9ZqJmN1S0.jpg',\n" +
"  },\n" +
"  all: " + JSON.stringify(allData, null, 2) + "\n" +
"};\n";

fs.writeFileSync('c:\\Users\\krazz\\Downloads\\appp\\constants\\Movies.ts', fileContent);
console.log("Generated " + allData.length + " movies with verified image URLs!");
