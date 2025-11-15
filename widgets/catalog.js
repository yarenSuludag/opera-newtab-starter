// widgets/catalog.js
// 20 Ghibli-like anime films
const GHIBLI_FILMS = [
  { title: "Spirited Away",               quote: "Once you've met someone, you never forget.",         image: "assets/ghibli/01.jpg" },
  { title: "My Neighbor Totoro",          quote: "Trees and people used to be good friends.",         image: "assets/ghibli/02.jpg" },
  { title: "Howl's Moving Castle",        quote: "A heart is a heavy burden.",                        image: "assets/ghibli/03.jpg" },
  { title: "Princess Mononoke",           quote: "Life is suffering. It is hard.",                    image: "assets/ghibli/04.jpg" },
  { title: "Kiki’s Delivery Service",     quote: "We each need to find our own inspiration.",         image: "assets/ghibli/05.jpg" },
  { title: "The Wind Rises",              quote: "The wind is rising. We must try to live.",          image: "assets/ghibli/06.jpg" },
  { title: "Ponyo",                        quote: "Ponyo loves Sosuke!",                              image: "assets/ghibli/07.jpg" },
  { title: "The Tale of Princess Kaguya", quote: "Let me be at peace.",                               image: "assets/ghibli/08.jpg" },
  { title: "Whisper of the Heart",        quote: "Work hard enough, dreams come true.",               image: "assets/ghibli/09.jpg" },
  { title: "Porco Rosso",                  quote: "I'd rather be a pig than a fascist.",              image: "assets/ghibli/10.jpg" },
  { title: "Nausicaä of the Valley",      quote: "Fear and anger only make it grow.",                 image: "assets/ghibli/11.jpg" },
  { title: "Castle in the Sky",            quote: "The world cannot live without love.",              image: "assets/ghibli/12.jpg" },
  { title: "When Marnie Was There",        quote: "I’m a stranger to myself.",                        image: "assets/ghibli/13.jpg" },
  { title: "The Secret World of Arrietty", quote: "Sometimes we must be brave.",                      image: "assets/ghibli/14.jpg" },
  { title: "From Up on Poppy Hill",        quote: "I’ll be waiting on the hill.",                     image: "assets/ghibli/15.jpg" },
  { title: "Only Yesterday",               quote: "Memories are the most precious things we own.",    image: "assets/ghibli/16.jpg" },
  { title: "Ocean Waves",                  quote: "I can hear the sea.",                              image: "assets/ghibli/17.jpg" },
  { title: "The Cat Returns",              quote: "Believe in yourself.",                             image: "assets/ghibli/18.jpg" },
  { title: "Grave of the Fireflies",       quote: "Why must fireflies die so young?",                 image: "assets/ghibli/19.jpg" },
  { title: "The Boy and the Heron",        quote: "Live. Live. Live.",                                image: "assets/ghibli/20.jpg" }
];

// 20 anime series (AOT-like vibe)
const ANIME_SERIES = [
  { title: "Attack on Titan",          quote: "If you win, you live. If you lose, you die.",     image: "assets/anime/01.jpg" },
  { title: "Fullmetal Alchemist: BH",  quote: "Equivalent exchange.",                             image: "assets/anime/02.jpg" },
  { title: "Demon Slayer",             quote: "Set your heart ablaze.",                           image: "assets/anime/03.jpg" },
  { title: "Jujutsu Kaisen",           quote: "I don't want to regret my choices.",               image: "assets/anime/04.jpg" },
  { title: "Death Note",               quote: "I am justice!",                                    image: "assets/anime/05.jpg" },
  { title: "Naruto",                   quote: "Believe it!",                                      image: "assets/anime/06.jpg" },
  { title: "One Piece",                quote: "I'm gonna be King of the Pirates!",                image: "assets/anime/07.jpg" },
  { title: "Hunter × Hunter",          quote: "An apology is a promise to change.",               image: "assets/anime/08.jpg" },
  { title: "Tokyo Ghoul",              quote: "I'm not the monster you think.",                   image: "assets/anime/09.jpg" },
  { title: "Code Geass",               quote: "Only those ready to die should kill.",             image: "assets/anime/10.jpg" },
  { title: "Bleach",                   quote: "If I don’t wield the sword, I can’t protect you.", image: "assets/anime/11.jpg" },
  { title: "Vinland Saga",             quote: "You have no enemies.",                             image: "assets/anime/12.jpg" },
  { title: "My Hero Academia",         quote: "Go beyond! Plus Ultra!",                           image: "assets/anime/13.jpg" },
  { title: "Chainsaw Man",             quote: "All I want is a normal life.",                     image: "assets/anime/14.jpg" },
  { title: "Dr. Stone",                quote: "Get excited!",                                     image: "assets/anime/15.jpg" },
  { title: "Black Clover",             quote: "Surpass your limits!",                             image: "assets/anime/16.jpg" },
  { title: "Fate/Zero",                quote: "Are you my Master?",                               image: "assets/anime/17.jpg" },
  { title: "Neon Genesis Evangelion",  quote: "I mustn't run away.",                              image: "assets/anime/18.jpg" },
  { title: "Steins;Gate",              quote: "El Psy Kongroo.",                                  image: "assets/anime/19.jpg" },
  { title: "Haikyuu!!",                quote: "Fly!",                                             image: "assets/anime/20.jpg" }
];

// 20 Western animation (Disney/Pixar/etc.)
const WESTERN_ANIM = [
  { title: "Toy Story",            quote: "To infinity... and beyond!",            image: "assets/west/01.jpg" },
  { title: "Finding Nemo",         quote: "Just keep swimming.",                   image: "assets/west/02.jpg" },
  { title: "Up",                   quote: "Adventure is out there!",               image: "assets/west/03.jpg" },
  { title: "The Incredibles",      quote: "No capes!",                             image: "assets/west/04.jpg" },
  { title: "Inside Out",           quote: "Take her to the moon for me.",          image: "assets/west/05.jpg" },
  { title: "Coco",                 quote: "Remember me.",                          image: "assets/west/06.jpg" },
  { title: "Moana",                quote: "The ocean chose me.",                   image: "assets/west/07.jpg" },
  { title: "Frozen",               quote: "Let it go.",                            image: "assets/west/08.jpg" },
  { title: "Tangled",              quote: "Best. Day. Ever!",                      image: "assets/west/09.jpg" },
  { title: "Zootopia",             quote: "Anyone can be anything.",               image: "assets/west/10.jpg" },
  { title: "Ratatouille",          quote: "Anyone can cook.",                      image: "assets/west/11.jpg" },
  { title: "Monsters, Inc.",       quote: "Kitty!",                                image: "assets/west/12.jpg" },
  { title: "WALL·E",               quote: "Directive?",                            image: "assets/west/13.jpg" },
  { title: "Soul",                 quote: "Spark isn’t your purpose.",             image: "assets/west/14.jpg" },
  { title: "Turning Red",          quote: "I’m my own person.",                    image: "assets/west/15.jpg" },
  { title: "Luca",                 quote: "Silenzio, Bruno!",                      image: "assets/west/16.jpg" },
  { title: "Big Hero 6",           quote: "Ba-la-la-la-la.",                       image: "assets/west/17.jpg" },
  { title: "Encanto",              quote: "We don’t talk about Bruno.",            image: "assets/west/18.jpg" },
  { title: "Brave",                quote: "Our fate lives within us.",             image: "assets/west/19.jpg" },
  { title: "The Lion King",        quote: "Hakuna Matata.",                        image: "assets/west/20.jpg" }
];
