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
    title: 'Avatar: The Way of Water',
    description: 'Jake Sully and his family face new challenges in the regions of Pandora. Epic sequel.',
    image: 'https://image.tmdb.org/t/p/w500/t6HIqrHeCPbzH5z06A9ZqJmN1S0.jpg',
  },
  all: [
  {
    "id": "1",
    "title": "Mad Max: Fury Road",
    "image": "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    "duration": "2h 0m",
    "genre": "Action",
    "year": "2015",
    "rating": "18+",
    "type": "Movie",
    "description": "In a desert wasteland, Max helps a group escape a tyrant warlord.",
    "cast": [
      {
        "name": "Tom Hardy",
        "character": "Max",
        "image": "https://ui-avatars.com/api/?name=Tom%20Hardy&background=random&color=fff&size=150"
      },
      {
        "name": "Charlize Theron",
        "character": "Furiosa",
        "image": "https://ui-avatars.com/api/?name=Charlize%20Theron&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "2",
    "title": "The Dark Knight",
    "image": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "duration": "2h 32m",
    "genre": "Action",
    "year": "2008",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Batman battles the Joker, a criminal mastermind terrorizing Gotham.",
    "cast": [
      {
        "name": "Christian Bale",
        "character": "Batman",
        "image": "https://ui-avatars.com/api/?name=Christian%20Bale&background=random&color=fff&size=150"
      },
      {
        "name": "Heath Ledger",
        "character": "Joker",
        "image": "https://ui-avatars.com/api/?name=Heath%20Ledger&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "3",
    "title": "Gladiator",
    "image": "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    "duration": "2h 35m",
    "genre": "Action",
    "year": "2000",
    "rating": "18+",
    "type": "Movie",
    "description": "A Roman general becomes a gladiator to seek revenge against Emperor Commodus.",
    "cast": [
      {
        "name": "Russell Crowe",
        "character": "Maximus",
        "image": "https://ui-avatars.com/api/?name=Russell%20Crowe&background=random&color=fff&size=150"
      },
      {
        "name": "Joaquin Phoenix",
        "character": "Commodus",
        "image": "https://ui-avatars.com/api/?name=Joaquin%20Phoenix&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "4",
    "title": "John Wick",
    "image": "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    "duration": "1h 41m",
    "genre": "Action",
    "year": "2014",
    "rating": "18+",
    "type": "Movie",
    "description": "A retired assassin returns to the underworld after a personal tragedy.",
    "cast": [
      {
        "name": "Keanu Reeves",
        "character": "John Wick",
        "image": "https://ui-avatars.com/api/?name=Keanu%20Reeves&background=random&color=fff&size=150"
      },
      {
        "name": "Ian McShane",
        "character": "Winston",
        "image": "https://ui-avatars.com/api/?name=Ian%20McShane&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "5",
    "title": "Top Gun: Maverick",
    "image": "https://image.tmdb.org/t/p/w500/62HCnUTHOWord9oAPFObSYQqTEV.jpg",
    "duration": "2h 10m",
    "genre": "Action",
    "year": "2022",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Maverick returns to train a new generation of elite Top Gun pilots.",
    "cast": [
      {
        "name": "Tom Cruise",
        "character": "Maverick",
        "image": "https://ui-avatars.com/api/?name=Tom%20Cruise&background=random&color=fff&size=150"
      },
      {
        "name": "Miles Teller",
        "character": "Rooster",
        "image": "https://ui-avatars.com/api/?name=Miles%20Teller&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "6",
    "title": "Avengers: Endgame",
    "image": "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    "duration": "3h 1m",
    "genre": "Action",
    "year": "2019",
    "rating": "PG-13",
    "type": "Movie",
    "description": "The Avengers assemble for one final battle to undo Thanos' destruction across the universe.",
    "cast": [
      {
        "name": "Robert Downey Jr.",
        "character": "Iron Man",
        "image": "https://ui-avatars.com/api/?name=Robert%20Downey%20Jr.&background=random&color=fff&size=150"
      },
      {
        "name": "Chris Evans",
        "character": "Captain America",
        "image": "https://ui-avatars.com/api/?name=Chris%20Evans&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "7",
    "title": "Die Hard",
    "image": "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
    "duration": "2h 12m",
    "genre": "Action",
    "year": "1988",
    "rating": "18+",
    "type": "Movie",
    "description": "A police officer fights terrorists inside a skyscraper on Christmas Eve.",
    "cast": [
      {
        "name": "Bruce Willis",
        "character": "John McClane",
        "image": "https://ui-avatars.com/api/?name=Bruce%20Willis&background=random&color=fff&size=150"
      },
      {
        "name": "Alan Rickman",
        "character": "Hans Gruber",
        "image": "https://ui-avatars.com/api/?name=Alan%20Rickman&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "8",
    "title": "The Mask",
    "image": "https://image.tmdb.org/t/p/w500/nyBcGFR7GEEzLMbFoZuELCflb1s.jpg",
    "duration": "1h 41m",
    "genre": "Comedy",
    "year": "1994",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A man finds a magical mask that turns him into a wild cartoon-like character.",
    "cast": [
      {
        "name": "Jim Carrey",
        "character": "Stanley Ipkiss",
        "image": "https://ui-avatars.com/api/?name=Jim%20Carrey&background=random&color=fff&size=150"
      },
      {
        "name": "Cameron Diaz",
        "character": "Tina Carlyle",
        "image": "https://ui-avatars.com/api/?name=Cameron%20Diaz&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "9",
    "title": "Home Alone",
    "image": "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlC.jpg",
    "duration": "1h 43m",
    "genre": "Comedy",
    "year": "1990",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A boy defends his house from burglars after being accidentally left home alone.",
    "cast": [
      {
        "name": "Macaulay Culkin",
        "character": "Kevin McCallister",
        "image": "https://ui-avatars.com/api/?name=Macaulay%20Culkin&background=random&color=fff&size=150"
      },
      {
        "name": "Joe Pesci",
        "character": "Harry",
        "image": "https://ui-avatars.com/api/?name=Joe%20Pesci&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "10",
    "title": "The Hangover",
    "image": "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63bofl5avMKsm.jpg",
    "duration": "1h 40m",
    "genre": "Comedy",
    "year": "2009",
    "rating": "18+",
    "type": "Movie",
    "description": "Friends wake up with no memory after a wild bachelor party in Las Vegas.",
    "cast": [
      {
        "name": "Bradley Cooper",
        "character": "Phil",
        "image": "https://ui-avatars.com/api/?name=Bradley%20Cooper&background=random&color=fff&size=150"
      },
      {
        "name": "Ed Helms",
        "character": "Stu",
        "image": "https://ui-avatars.com/api/?name=Ed%20Helms&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "11",
    "title": "Superbad",
    "image": "https://image.tmdb.org/t/p/w500/yyckLguXz18cQOQxEQkS6I93WlI.jpg",
    "duration": "1h 53m",
    "genre": "Comedy",
    "year": "2007",
    "rating": "18+",
    "type": "Movie",
    "description": "Two high school friends on a wild quest to buy alcohol for a party.",
    "cast": [
      {
        "name": "Jonah Hill",
        "character": "Seth",
        "image": "https://ui-avatars.com/api/?name=Jonah%20Hill&background=random&color=fff&size=150"
      },
      {
        "name": "Michael Cera",
        "character": "Evan",
        "image": "https://ui-avatars.com/api/?name=Michael%20Cera&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "12",
    "title": "Mrs. Doubtfire",
    "image": "https://image.tmdb.org/t/p/w500/9X0qNPJVQKGbLvGGJOmVNXpPajI.jpg",
    "duration": "2h 5m",
    "genre": "Comedy",
    "year": "1993",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A divorced father disguises himself as a female housekeeper to spend time with his kids.",
    "cast": [
      {
        "name": "Robin Williams",
        "character": "Daniel Hillard",
        "image": "https://ui-avatars.com/api/?name=Robin%20Williams&background=random&color=fff&size=150"
      },
      {
        "name": "Sally Field",
        "character": "Miranda",
        "image": "https://ui-avatars.com/api/?name=Sally%20Field&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "13",
    "title": "Dumb and Dumber",
    "image": "https://image.tmdb.org/t/p/w500/rKB3JkQMdSmyOa7VPbg2f1FZqez.jpg",
    "duration": "1h 47m",
    "genre": "Comedy",
    "year": "1994",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Two lovably stupid friends go on a cross-country road trip.",
    "cast": [
      {
        "name": "Jim Carrey",
        "character": "Lloyd Christmas",
        "image": "https://ui-avatars.com/api/?name=Jim%20Carrey&background=random&color=fff&size=150"
      },
      {
        "name": "Jeff Daniels",
        "character": "Harry Dunne",
        "image": "https://ui-avatars.com/api/?name=Jeff%20Daniels&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "14",
    "title": "The Conjuring",
    "image": "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    "duration": "1h 52m",
    "genre": "Horror",
    "year": "2013",
    "rating": "18+",
    "type": "Movie",
    "description": "Paranormal investigators help a family terrorized by dark supernatural forces.",
    "cast": [
      {
        "name": "Vera Farmiga",
        "character": "Lorraine Warren",
        "image": "https://ui-avatars.com/api/?name=Vera%20Farmiga&background=random&color=fff&size=150"
      },
      {
        "name": "Patrick Wilson",
        "character": "Ed Warren",
        "image": "https://ui-avatars.com/api/?name=Patrick%20Wilson&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "15",
    "title": "It (2017)",
    "image": "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GkVComRqn3X.jpg",
    "duration": "2h 15m",
    "genre": "Horror",
    "year": "2017",
    "rating": "18+",
    "type": "Movie",
    "description": "A group of kids in a small town face a terrifying shape-shifting clown named Pennywise.",
    "cast": [
      {
        "name": "Bill Skarsgård",
        "character": "Pennywise",
        "image": "https://ui-avatars.com/api/?name=Bill%20Skarsg%C3%A5rd&background=random&color=fff&size=150"
      },
      {
        "name": "Finn Wolfhard",
        "character": "Richie",
        "image": "https://ui-avatars.com/api/?name=Finn%20Wolfhard&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "16",
    "title": "Get Out",
    "image": "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    "duration": "1h 44m",
    "genre": "Horror",
    "year": "2017",
    "rating": "18+",
    "type": "Movie",
    "description": "A young Black man uncovers disturbing secrets while visiting his white girlfriend's family.",
    "cast": [
      {
        "name": "Daniel Kaluuya",
        "character": "Chris Washington",
        "image": "https://ui-avatars.com/api/?name=Daniel%20Kaluuya&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "17",
    "title": "A Quiet Place",
    "image": "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    "duration": "1h 30m",
    "genre": "Horror",
    "year": "2018",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A family must live in near total silence to survive creatures that hunt by sound.",
    "cast": [
      {
        "name": "Emily Blunt",
        "character": "Evelyn Abbott",
        "image": "https://ui-avatars.com/api/?name=Emily%20Blunt&background=random&color=fff&size=150"
      },
      {
        "name": "John Krasinski",
        "character": "Lee Abbott",
        "image": "https://ui-avatars.com/api/?name=John%20Krasinski&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "18",
    "title": "The Exorcist",
    "image": "https://image.tmdb.org/t/p/w500/4eJFMEQfEclMj0uxfivaNEi6bKT.jpg",
    "duration": "2h 2m",
    "genre": "Horror",
    "year": "1973",
    "rating": "18+",
    "type": "Movie",
    "description": "A priest performs a dangerous exorcism on a 12-year-old who appears to be possessed by a demon.",
    "cast": [
      {
        "name": "Ellen Burstyn",
        "character": "Chris MacNeil",
        "image": "https://ui-avatars.com/api/?name=Ellen%20Burstyn&background=random&color=fff&size=150"
      },
      {
        "name": "Linda Blair",
        "character": "Regan",
        "image": "https://ui-avatars.com/api/?name=Linda%20Blair&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "19",
    "title": "Titanic",
    "image": "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    "duration": "3h 14m",
    "genre": "Romance",
    "year": "1997",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Two people from different social classes fall in love aboard the ill-fated ocean liner.",
    "cast": [
      {
        "name": "Leonardo DiCaprio",
        "character": "Jack Dawson",
        "image": "https://ui-avatars.com/api/?name=Leonardo%20DiCaprio&background=random&color=fff&size=150"
      },
      {
        "name": "Kate Winslet",
        "character": "Rose DeWitt",
        "image": "https://ui-avatars.com/api/?name=Kate%20Winslet&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "20",
    "title": "The Notebook",
    "image": "https://image.tmdb.org/t/p/w500/rCOR2ej3SuC2PNr47NTPQ3OGa7v.jpg",
    "duration": "2h 3m",
    "genre": "Romance",
    "year": "2004",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A poor young man courts a rich young woman against the wishes of her parents.",
    "cast": [
      {
        "name": "Ryan Gosling",
        "character": "Noah Calhoun",
        "image": "https://ui-avatars.com/api/?name=Ryan%20Gosling&background=random&color=fff&size=150"
      },
      {
        "name": "Rachel McAdams",
        "character": "Allie Hamilton",
        "image": "https://ui-avatars.com/api/?name=Rachel%20McAdams&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "21",
    "title": "La La Land",
    "image": "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rt0.jpg",
    "duration": "2h 8m",
    "genre": "Romance",
    "year": "2016",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A jazz musician and an aspiring actress fall in love while pursuing their Hollywood dreams.",
    "cast": [
      {
        "name": "Ryan Gosling",
        "character": "Sebastian Wilder",
        "image": "https://ui-avatars.com/api/?name=Ryan%20Gosling&background=random&color=fff&size=150"
      },
      {
        "name": "Emma Stone",
        "character": "Mia Dolan",
        "image": "https://ui-avatars.com/api/?name=Emma%20Stone&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "22",
    "title": "Pride & Prejudice",
    "image": "https://image.tmdb.org/t/p/w500/mq0KPfMbPqz6iEZTOXHVY0cD7j8.jpg",
    "duration": "2h 9m",
    "genre": "Romance",
    "year": "2005",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Sparks fly when spirited Elizabeth Bennet meets single, rich Mr. Darcy.",
    "cast": [
      {
        "name": "Keira Knightley",
        "character": "Elizabeth Bennet",
        "image": "https://ui-avatars.com/api/?name=Keira%20Knightley&background=random&color=fff&size=150"
      },
      {
        "name": "Matthew Macfadyen",
        "character": "Mr. Darcy",
        "image": "https://ui-avatars.com/api/?name=Matthew%20Macfadyen&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "23",
    "title": "Interstellar",
    "image": "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    "duration": "2h 49m",
    "genre": "Sci-Fi",
    "year": "2014",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A team of explorers travels through a wormhole in space to save humanity.",
    "cast": [
      {
        "name": "Matthew McConaughey",
        "character": "Cooper",
        "image": "https://ui-avatars.com/api/?name=Matthew%20McConaughey&background=random&color=fff&size=150"
      },
      {
        "name": "Anne Hathaway",
        "character": "Dr. Brand",
        "image": "https://ui-avatars.com/api/?name=Anne%20Hathaway&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "24",
    "title": "The Matrix",
    "image": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    "duration": "2h 16m",
    "genre": "Sci-Fi",
    "year": "1999",
    "rating": "18+",
    "type": "Movie",
    "description": "A computer hacker learns reality is a simulated world controlled by machines.",
    "cast": [
      {
        "name": "Keanu Reeves",
        "character": "Neo",
        "image": "https://ui-avatars.com/api/?name=Keanu%20Reeves&background=random&color=fff&size=150"
      },
      {
        "name": "Laurence Fishburne",
        "character": "Morpheus",
        "image": "https://ui-avatars.com/api/?name=Laurence%20Fishburne&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "25",
    "title": "Inception",
    "image": "https://image.tmdb.org/t/p/w500/8Z8dptJW9OEG4OtbwF4tY48nZgP.jpg",
    "duration": "2h 28m",
    "genre": "Sci-Fi",
    "year": "2010",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A thief plants ideas into people's minds by entering their dreams.",
    "cast": [
      {
        "name": "Leonardo DiCaprio",
        "character": "Cobb",
        "image": "https://ui-avatars.com/api/?name=Leonardo%20DiCaprio&background=random&color=fff&size=150"
      },
      {
        "name": "Elliot Page",
        "character": "Ariadne",
        "image": "https://ui-avatars.com/api/?name=Elliot%20Page&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "26",
    "title": "Avatar: The Way of Water",
    "image": "https://image.tmdb.org/t/p/w500/t6HIqrHeCPbzH5z06A9ZqJmN1S0.jpg",
    "duration": "3h 12m",
    "genre": "Sci-Fi",
    "year": "2022",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Jake Sully lives with his new family on Pandora and faces new challenges ahead.",
    "cast": [
      {
        "name": "Sam Worthington",
        "character": "Jake Sully",
        "image": "https://ui-avatars.com/api/?name=Sam%20Worthington&background=random&color=fff&size=150"
      },
      {
        "name": "Zoe Saldana",
        "character": "Neytiri",
        "image": "https://ui-avatars.com/api/?name=Zoe%20Saldana&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "27",
    "title": "Arrival",
    "image": "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    "duration": "1h 56m",
    "genre": "Sci-Fi",
    "year": "2016",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A linguist works with the military to communicate with alien lifeforms after ships land worldwide.",
    "cast": [
      {
        "name": "Amy Adams",
        "character": "Dr. Louise Banks",
        "image": "https://ui-avatars.com/api/?name=Amy%20Adams&background=random&color=fff&size=150"
      },
      {
        "name": "Jeremy Renner",
        "character": "Ian Donnelly",
        "image": "https://ui-avatars.com/api/?name=Jeremy%20Renner&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "28",
    "title": "Blade Runner 2049",
    "image": "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    "duration": "2h 44m",
    "genre": "Sci-Fi",
    "year": "2017",
    "rating": "18+",
    "type": "Movie",
    "description": "A blade runner discovers a long-buried secret that threatens to destabilize society.",
    "cast": [
      {
        "name": "Ryan Gosling",
        "character": "K",
        "image": "https://ui-avatars.com/api/?name=Ryan%20Gosling&background=random&color=fff&size=150"
      },
      {
        "name": "Harrison Ford",
        "character": "Rick Deckard",
        "image": "https://ui-avatars.com/api/?name=Harrison%20Ford&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "29",
    "title": "Avatar",
    "image": "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    "duration": "2h 42m",
    "genre": "Sci-Fi",
    "year": "2009",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A paraplegic marine dispatched to Pandora falls in love and fights to protect the planet.",
    "cast": [
      {
        "name": "Sam Worthington",
        "character": "Jake Sully",
        "image": "https://ui-avatars.com/api/?name=Sam%20Worthington&background=random&color=fff&size=150"
      },
      {
        "name": "Zoe Saldana",
        "character": "Neytiri",
        "image": "https://ui-avatars.com/api/?name=Zoe%20Saldana&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "30",
    "title": "The Lord of the Rings",
    "image": "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
    "duration": "3h 28m",
    "genre": "Fantasy",
    "year": "2001",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A hobbit and his companions embark on a dangerous quest to destroy a powerful ring.",
    "cast": [
      {
        "name": "Elijah Wood",
        "character": "Frodo Baggins",
        "image": "https://ui-avatars.com/api/?name=Elijah%20Wood&background=random&color=fff&size=150"
      },
      {
        "name": "Ian McKellen",
        "character": "Gandalf",
        "image": "https://ui-avatars.com/api/?name=Ian%20McKellen&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "31",
    "title": "Harry Potter and the Sorcerer's Stone",
    "image": "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    "duration": "2h 32m",
    "genre": "Fantasy",
    "year": "2001",
    "rating": "Kids",
    "type": "Movie",
    "description": "An orphan boy discovers he is a wizard and attends the Hogwarts School of Witchcraft.",
    "cast": [
      {
        "name": "Daniel Radcliffe",
        "character": "Harry Potter",
        "image": "https://ui-avatars.com/api/?name=Daniel%20Radcliffe&background=random&color=fff&size=150"
      },
      {
        "name": "Emma Watson",
        "character": "Hermione Granger",
        "image": "https://ui-avatars.com/api/?name=Emma%20Watson&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "32",
    "title": "Pan's Labyrinth",
    "image": "https://image.tmdb.org/t/p/w500/p6PDaTCMKEhSkzb2DPAG1GONpAq.jpg",
    "duration": "1h 58m",
    "genre": "Fantasy",
    "year": "2006",
    "rating": "18+",
    "type": "Movie",
    "description": "A girl discovers a mysterious magical labyrinth in post-war Spain.",
    "cast": [
      {
        "name": "Ivana Baquero",
        "character": "Ofelia",
        "image": "https://ui-avatars.com/api/?name=Ivana%20Baquero&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "33",
    "title": "Chronicles of Narnia",
    "image": "https://image.tmdb.org/t/p/w500/qQDXQSj5G9oZDn9vHvFZSNrTtsc.jpg",
    "duration": "2h 23m",
    "genre": "Fantasy",
    "year": "2005",
    "rating": "Kids",
    "type": "Movie",
    "description": "Four siblings enter a wardrobe and discover a magical world called Narnia.",
    "cast": [
      {
        "name": "Georgie Henley",
        "character": "Lucy Pevensie",
        "image": "https://ui-avatars.com/api/?name=Georgie%20Henley&background=random&color=fff&size=150"
      },
      {
        "name": "Tilda Swinton",
        "character": "White Witch",
        "image": "https://ui-avatars.com/api/?name=Tilda%20Swinton&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "34",
    "title": "Se7en",
    "image": "https://image.tmdb.org/t/p/w500/69Sns8WoET6CfaYlIkHbla4l7nC.jpg",
    "duration": "2h 7m",
    "genre": "Thriller",
    "year": "1995",
    "rating": "18+",
    "type": "Movie",
    "description": "Two detectives hunt a cunning serial killer who uses the seven deadly sins as his MO.",
    "cast": [
      {
        "name": "Brad Pitt",
        "character": "Detective Mills",
        "image": "https://ui-avatars.com/api/?name=Brad%20Pitt&background=random&color=fff&size=150"
      },
      {
        "name": "Morgan Freeman",
        "character": "Detective Somerset",
        "image": "https://ui-avatars.com/api/?name=Morgan%20Freeman&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "35",
    "title": "Gone Girl",
    "image": "https://image.tmdb.org/t/p/w500/fHL2TOAahiMgGP3naFt9IFyFMhF.jpg",
    "duration": "2h 29m",
    "genre": "Thriller",
    "year": "2014",
    "rating": "18+",
    "type": "Movie",
    "description": "A man becomes the prime suspect when his wife mysteriously disappears.",
    "cast": [
      {
        "name": "Ben Affleck",
        "character": "Nick Dunne",
        "image": "https://ui-avatars.com/api/?name=Ben%20Affleck&background=random&color=fff&size=150"
      },
      {
        "name": "Rosamund Pike",
        "character": "Amy Dunne",
        "image": "https://ui-avatars.com/api/?name=Rosamund%20Pike&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "36",
    "title": "Shutter Island",
    "image": "https://image.tmdb.org/t/p/w500/kfRBWEEKqhQXeHg2cFJx0nEdmYT.jpg",
    "duration": "2h 18m",
    "genre": "Thriller",
    "year": "2010",
    "rating": "18+",
    "type": "Movie",
    "description": "A U.S. Marshal investigates the disappearance of a killer from a hospital for criminally insane.",
    "cast": [
      {
        "name": "Leonardo DiCaprio",
        "character": "Teddy Daniels",
        "image": "https://ui-avatars.com/api/?name=Leonardo%20DiCaprio&background=random&color=fff&size=150"
      },
      {
        "name": "Mark Ruffalo",
        "character": "Chuck Aule",
        "image": "https://ui-avatars.com/api/?name=Mark%20Ruffalo&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "37",
    "title": "Parasite",
    "image": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    "duration": "2h 12m",
    "genre": "Thriller",
    "year": "2019",
    "rating": "18+",
    "type": "Movie",
    "description": "A poor family schemes to become employed by a wealthy family and infiltrate their household.",
    "cast": [
      {
        "name": "Song Kang-ho",
        "character": "Ki-taek",
        "image": "https://ui-avatars.com/api/?name=Song%20Kang-ho&background=random&color=fff&size=150"
      },
      {
        "name": "Choi Woo-shik",
        "character": "Ki-woo",
        "image": "https://ui-avatars.com/api/?name=Choi%20Woo-shik&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "38",
    "title": "The Silence of the Lambs",
    "image": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    "duration": "1h 58m",
    "genre": "Thriller",
    "year": "1991",
    "rating": "18+",
    "type": "Movie",
    "description": "An FBI trainee seeks the help of a manipulative cannibal killer to catch another serial killer.",
    "cast": [
      {
        "name": "Jodie Foster",
        "character": "Clarice Starling",
        "image": "https://ui-avatars.com/api/?name=Jodie%20Foster&background=random&color=fff&size=150"
      },
      {
        "name": "Anthony Hopkins",
        "character": "Hannibal Lecter",
        "image": "https://ui-avatars.com/api/?name=Anthony%20Hopkins&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "39",
    "title": "Toy Story",
    "image": "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    "duration": "1h 21m",
    "genre": "Animation",
    "year": "1995",
    "rating": "Kids",
    "type": "Movie",
    "description": "A cowboy toy is profoundly threatened when a new spaceman toy becomes the top toy.",
    "cast": [
      {
        "name": "Tom Hanks",
        "character": "Woody",
        "image": "https://ui-avatars.com/api/?name=Tom%20Hanks&background=random&color=fff&size=150"
      },
      {
        "name": "Tim Allen",
        "character": "Buzz Lightyear",
        "image": "https://ui-avatars.com/api/?name=Tim%20Allen&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "40",
    "title": "Frozen",
    "image": "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
    "duration": "1h 42m",
    "genre": "Animation",
    "year": "2013",
    "rating": "Kids",
    "type": "Movie",
    "description": "When the kingdom of Arendelle is stuck in eternal winter, young Anna must find her sister Elsa.",
    "cast": [
      {
        "name": "Kristen Bell",
        "character": "Anna",
        "image": "https://ui-avatars.com/api/?name=Kristen%20Bell&background=random&color=fff&size=150"
      },
      {
        "name": "Idina Menzel",
        "character": "Elsa",
        "image": "https://ui-avatars.com/api/?name=Idina%20Menzel&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "41",
    "title": "Finding Nemo",
    "image": "https://image.tmdb.org/t/p/w500/2urFPTLqKZMJPnFdBNhDC2ks2sU.jpg",
    "duration": "1h 40m",
    "genre": "Animation",
    "year": "2003",
    "rating": "Kids",
    "type": "Movie",
    "description": "After his son is taken by a diver, a clownfish sets out to find him across the ocean.",
    "cast": [
      {
        "name": "Albert Brooks",
        "character": "Marlin",
        "image": "https://ui-avatars.com/api/?name=Albert%20Brooks&background=random&color=fff&size=150"
      },
      {
        "name": "Ellen DeGeneres",
        "character": "Dory",
        "image": "https://ui-avatars.com/api/?name=Ellen%20DeGeneres&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "42",
    "title": "Spider-Man: Into the Spider-Verse",
    "image": "https://image.tmdb.org/t/p/w500/ywMpXAbnyY5j0XhE47sXHJDkgJO.jpg",
    "duration": "1h 57m",
    "genre": "Animation",
    "year": "2018",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Teen Miles Morales becomes Spider-Man and must work with other spider-heroes from parallel universes.",
    "cast": [
      {
        "name": "Shameik Moore",
        "character": "Miles Morales",
        "image": "https://ui-avatars.com/api/?name=Shameik%20Moore&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "43",
    "title": "The Lion King",
    "image": "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    "duration": "1h 28m",
    "genre": "Animation",
    "year": "1994",
    "rating": "Kids",
    "type": "Movie",
    "description": "A young lion prince flees his kingdom after a murder blamed on him by his uncle.",
    "cast": [
      {
        "name": "Matthew Broderick",
        "character": "Simba",
        "image": "https://ui-avatars.com/api/?name=Matthew%20Broderick&background=random&color=fff&size=150"
      },
      {
        "name": "James Earl Jones",
        "character": "Mufasa",
        "image": "https://ui-avatars.com/api/?name=James%20Earl%20Jones&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "44",
    "title": "Coco",
    "image": "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    "duration": "1h 45m",
    "genre": "Animation",
    "year": "2017",
    "rating": "Kids",
    "type": "Movie",
    "description": "A young boy accidentally enters the Land of the Dead and must find his great-great-grandfather.",
    "cast": [
      {
        "name": "Anthony Gonzalez",
        "character": "Miguel Rivera",
        "image": "https://ui-avatars.com/api/?name=Anthony%20Gonzalez&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "45",
    "title": "Moana",
    "image": "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    "duration": "1h 47m",
    "genre": "Animation",
    "year": "2016",
    "rating": "Kids",
    "type": "Movie",
    "description": "A Polynesian teenager sails across the ocean to save her people with help from a demigod.",
    "cast": [
      {
        "name": "Auli'i Cravalho",
        "character": "Moana",
        "image": "https://ui-avatars.com/api/?name=Auli'i%20Cravalho&background=random&color=fff&size=150"
      },
      {
        "name": "Dwayne Johnson",
        "character": "Maui",
        "image": "https://ui-avatars.com/api/?name=Dwayne%20Johnson&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "46",
    "title": "Inside Out",
    "image": "https://image.tmdb.org/t/p/w500/zSqJ1qFq8NXFfi7JeIYMlzyR0dx.jpg",
    "duration": "1h 35m",
    "genre": "Animation",
    "year": "2015",
    "rating": "Kids",
    "type": "Movie",
    "description": "The emotions inside an 11-year-old girl's mind navigate life changes after a move.",
    "cast": [
      {
        "name": "Amy Poehler",
        "character": "Joy",
        "image": "https://ui-avatars.com/api/?name=Amy%20Poehler&background=random&color=fff&size=150"
      },
      {
        "name": "Mindy Kaling",
        "character": "Disgust",
        "image": "https://ui-avatars.com/api/?name=Mindy%20Kaling&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "47",
    "title": "The Godfather",
    "image": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLe1rjPU8nRY.jpg",
    "duration": "2h 55m",
    "genre": "Crime",
    "year": "1972",
    "rating": "18+",
    "type": "Movie",
    "description": "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
    "cast": [
      {
        "name": "Marlon Brando",
        "character": "Vito Corleone",
        "image": "https://ui-avatars.com/api/?name=Marlon%20Brando&background=random&color=fff&size=150"
      },
      {
        "name": "Al Pacino",
        "character": "Michael Corleone",
        "image": "https://ui-avatars.com/api/?name=Al%20Pacino&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "48",
    "title": "Scarface",
    "image": "https://image.tmdb.org/t/p/w500/iQ5ztdjvteGeboxtmRdXEChJOHh.jpg",
    "duration": "2h 50m",
    "genre": "Crime",
    "year": "1983",
    "rating": "18+",
    "type": "Movie",
    "description": "A Cuban immigrant rises to become a powerful drug lord in Miami.",
    "cast": [
      {
        "name": "Al Pacino",
        "character": "Tony Montana",
        "image": "https://ui-avatars.com/api/?name=Al%20Pacino&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "49",
    "title": "Goodfellas",
    "image": "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
    "duration": "2h 26m",
    "genre": "Crime",
    "year": "1990",
    "rating": "18+",
    "type": "Movie",
    "description": "The story of Henry Hill and his life in the mob from teenager to informant.",
    "cast": [
      {
        "name": "Ray Liotta",
        "character": "Henry Hill",
        "image": "https://ui-avatars.com/api/?name=Ray%20Liotta&background=random&color=fff&size=150"
      },
      {
        "name": "Robert De Niro",
        "character": "Jimmy Conway",
        "image": "https://ui-avatars.com/api/?name=Robert%20De%20Niro&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "50",
    "title": "The Departed",
    "image": "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq8LBaIh8jLM.jpg",
    "duration": "2h 31m",
    "genre": "Crime",
    "year": "2006",
    "rating": "18+",
    "type": "Movie",
    "description": "An undercover cop and a mole in the police attempt to identify each other while infiltrating a mob.",
    "cast": [
      {
        "name": "Leonardo DiCaprio",
        "character": "Billy Costigan",
        "image": "https://ui-avatars.com/api/?name=Leonardo%20DiCaprio&background=random&color=fff&size=150"
      },
      {
        "name": "Matt Damon",
        "character": "Colin Sullivan",
        "image": "https://ui-avatars.com/api/?name=Matt%20Damon&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "51",
    "title": "Pulp Fiction",
    "image": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    "duration": "2h 34m",
    "genre": "Crime",
    "year": "1994",
    "rating": "18+",
    "type": "Movie",
    "description": "The lives of two mob hitmen, a boxer and others intertwine in four tales of violence and redemption.",
    "cast": [
      {
        "name": "John Travolta",
        "character": "Vincent Vega",
        "image": "https://ui-avatars.com/api/?name=John%20Travolta&background=random&color=fff&size=150"
      },
      {
        "name": "Samuel L. Jackson",
        "character": "Jules",
        "image": "https://ui-avatars.com/api/?name=Samuel%20L.%20Jackson&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "52",
    "title": "Indiana Jones: Raiders",
    "image": "https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFU403Wc3AHRys.jpg",
    "duration": "1h 55m",
    "genre": "Adventure",
    "year": "1981",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Archaeologist Indiana Jones races to find the Ark of the Covenant before the Nazis.",
    "cast": [
      {
        "name": "Harrison Ford",
        "character": "Indiana Jones",
        "image": "https://ui-avatars.com/api/?name=Harrison%20Ford&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "53",
    "title": "Jurassic Park",
    "image": "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    "duration": "2h 7m",
    "genre": "Adventure",
    "year": "1993",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Scientists clone dinosaurs and create a theme park that quickly spirals out of control.",
    "cast": [
      {
        "name": "Sam Neill",
        "character": "Dr. Alan Grant",
        "image": "https://ui-avatars.com/api/?name=Sam%20Neill&background=random&color=fff&size=150"
      },
      {
        "name": "Laura Dern",
        "character": "Dr. Ellie Sattler",
        "image": "https://ui-avatars.com/api/?name=Laura%20Dern&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "54",
    "title": "Pirates of the Caribbean",
    "image": "https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvmvl.jpg",
    "duration": "2h 23m",
    "genre": "Adventure",
    "year": "2003",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A roguish pirate captain teams with a blacksmith to rescue a governor's daughter.",
    "cast": [
      {
        "name": "Johnny Depp",
        "character": "Jack Sparrow",
        "image": "https://ui-avatars.com/api/?name=Johnny%20Depp&background=random&color=fff&size=150"
      },
      {
        "name": "Orlando Bloom",
        "character": "Will Turner",
        "image": "https://ui-avatars.com/api/?name=Orlando%20Bloom&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "55",
    "title": "Jumanji: Welcome to the Jungle",
    "image": "https://image.tmdb.org/t/p/w500/bXrZ5iHBEjH7WMidbUDQ0U2xbmr.jpg",
    "duration": "1h 59m",
    "genre": "Adventure",
    "year": "2017",
    "rating": "PG-13",
    "type": "Movie",
    "description": "Four teenagers are sucked into a magical video game and must play roles to find their way home.",
    "cast": [
      {
        "name": "Dwayne Johnson",
        "character": "Dr. Smolder Bravestone",
        "image": "https://ui-avatars.com/api/?name=Dwayne%20Johnson&background=random&color=fff&size=150"
      },
      {
        "name": "Kevin Hart",
        "character": "Franklin Finbar",
        "image": "https://ui-avatars.com/api/?name=Kevin%20Hart&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "56",
    "title": "The Shawshank Redemption",
    "image": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    "duration": "2h 22m",
    "genre": "Drama",
    "year": "1994",
    "rating": "18+",
    "type": "Movie",
    "description": "Two imprisoned men bond over years, finding solace and eventual redemption through decency.",
    "cast": [
      {
        "name": "Tim Robbins",
        "character": "Andy Dufresne",
        "image": "https://ui-avatars.com/api/?name=Tim%20Robbins&background=random&color=fff&size=150"
      },
      {
        "name": "Morgan Freeman",
        "character": "Ellis Boyd 'Red' Redding",
        "image": "https://ui-avatars.com/api/?name=Morgan%20Freeman&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "57",
    "title": "Forrest Gump",
    "image": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    "duration": "2h 22m",
    "genre": "Drama",
    "year": "1994",
    "rating": "PG-13",
    "type": "Movie",
    "description": "The story of a kind-hearted man from Alabama who witnesses and influences several defining moments.",
    "cast": [
      {
        "name": "Tom Hanks",
        "character": "Forrest Gump",
        "image": "https://ui-avatars.com/api/?name=Tom%20Hanks&background=random&color=fff&size=150"
      },
      {
        "name": "Robin Wright",
        "character": "Jenny Curran",
        "image": "https://ui-avatars.com/api/?name=Robin%20Wright&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "58",
    "title": "Whiplash",
    "image": "https://image.tmdb.org/t/p/w500/oPRtBJbYwT0pULqNKFdCxCFZCwz.jpg",
    "duration": "1h 47m",
    "genre": "Drama",
    "year": "2014",
    "rating": "18+",
    "type": "Movie",
    "description": "A promising young drummer enrolls at a cut-throat conservatory where his teacher pushes him to extremes.",
    "cast": [
      {
        "name": "Miles Teller",
        "character": "Andrew Neiman",
        "image": "https://ui-avatars.com/api/?name=Miles%20Teller&background=random&color=fff&size=150"
      },
      {
        "name": "J.K. Simmons",
        "character": "Terence Fletcher",
        "image": "https://ui-avatars.com/api/?name=J.K.%20Simmons&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "59",
    "title": "The Pursuit of Happyness",
    "image": "https://image.tmdb.org/t/p/w500/lBpTvrM1iFo7H7jCoBGMLJVQh9.jpg",
    "duration": "1h 57m",
    "genre": "Drama",
    "year": "2006",
    "rating": "PG-13",
    "type": "Movie",
    "description": "A struggling salesman takes custody of his son as he's poised to begin a life-changing career.",
    "cast": [
      {
        "name": "Will Smith",
        "character": "Chris Gardner",
        "image": "https://ui-avatars.com/api/?name=Will%20Smith&background=random&color=fff&size=150"
      }
    ]
  },
  {
    "id": "60",
    "title": "Schindler's List",
    "image": "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    "duration": "3h 15m",
    "genre": "Drama",
    "year": "1993",
    "rating": "18+",
    "type": "Movie",
    "description": "In German-occupied Poland, Oskar Schindler gradually becomes concerned for his Jewish workforce.",
    "cast": [
      {
        "name": "Liam Neeson",
        "character": "Oskar Schindler",
        "image": "https://ui-avatars.com/api/?name=Liam%20Neeson&background=random&color=fff&size=150"
      }
    ]
  }
]
};
