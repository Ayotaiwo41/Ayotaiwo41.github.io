// Everything you are likely to edit lives in this file.

const SITE = {
  email: "ayotaiwo41@gmail.com",
  // Paste your Apps Script web app link here to turn on live calendar booking.
  // Setup steps are in booking/SETUP.md.
  bookingUrl: "",
};

// type is "personal" or "class". link is optional.
const PROJECTS = [
  {
    name: "Mend",
    type: "personal",
    date: "August 2026",
    art: "mend",
    text: "Tell it the shows and movies you love and it finds your next one. It gathers recommendations for every title you add, then ranks highest the ones that several of your picks agree on.",
    stack: ["Java", "Spring Boot", "Thymeleaf", "JavaScript", "TMDB API"],
    link: "https://github.com/Ayotaiwo41/mend",
  },
  {
    name: "C.L.O.A.K",
    type: "personal",
    date: "November 2025, hackathon",
    art: "cloak",
    text: "Upload photos of your clothes, choose a style such as streetwear or old money, and browse outfits put together from your own closet. Save the ones you like.",
    stack: ["Python", "Streamlit", "Pillow"],
    link: "https://github.com/Ayotaiwo41/C.L.O.A.K",
  },
  {
    name: "WaddleWorks",
    type: "class",
    date: "CS 1332 Project 3, Fall 2026",
    art: "waddle",
    text: "A city planning toolkit for roads and power lines. I built the graph behind it and wrote depth-first search, breadth-first search, Dijkstra, Prim and Kruskal. Those then route trucks around bad intersections, pick the best site for a power station, and rewire the grid with the least wire possible.",
    stack: ["Java", "Graphs", "Dijkstra", "Minimum spanning trees", "Disjoint sets"],
  },
  {
    name: "DaleDB",
    type: "class",
    date: "CS 1332 Project 2, Fall 2026",
    art: "dale",
    text: "A small database that tracks activity across many ponds, even when records arrive out of order. It runs on my own linear probing hash map and a tree map that balances itself, so any record is found in logarithmic time. It also pulls time ranges, finds peak occupancy, and evicts the ponds used least recently.",
    stack: ["Java", "Hash maps", "AVL trees", "LRU eviction"],
  },
  {
    name: "Quackify",
    type: "class",
    date: "CS 1332 Project 1, Fall 2026",
    art: "quack",
    text: "The engine for a music player. I built a circular array deque and a linked list that loops forever, then used only those two to run the playlist: add and remove songs, skip, jump to a random track, reverse the order, and undo or redo any change.",
    stack: ["Java", "Deques", "Linked lists", "Iterators"],
  },
  {
    name: "Football simulator",
    type: "class",
    date: "CS 2110 Project 4, Fall 2026",
    art: "football",
    text: "A football season in C. It manages rosters, benches and transfers players, runs practices that raise skill levels, plays games by team rating, and crowns a champion, all with structs, arrays and pointers.",
    stack: ["C", "Pointers", "Structs", "GDB"],
  },
  {
    name: "Programs in assembly",
    type: "class",
    date: "CS 2110 Project 3, Fall 2026",
    art: "asm",
    text: "Seven programs written directly in LC-3 assembly, working with registers and memory by hand. They build up from finding the longest streak in an array to scoring a Wordle guess and running a merge sort.",
    stack: ["LC-3 Assembly", "Recursion", "Memory"],
  },
  {
    name: "LC-3 processor",
    type: "class",
    date: "CS 2110 Project 2, Fall 2026",
    art: "chip",
    text: "I built registers and memory from logic gates, added missing pieces of the LC-3 computer's hardware, and wrote the microcode that tells it how to carry out most of its instructions.",
    stack: ["CircuitSim", "Microcode", "State machines"],
  },
  {
    name: "8-bit ALU",
    type: "class",
    date: "CS 2110 Project 1, September 2026",
    art: "alu",
    text: "The part of a processor that does the math, designed from the ground up in a circuit simulator. It starts with single logic gates, which become multiplexers and adders, which become the full 8-bit unit.",
    stack: ["CircuitSim", "Digital logic", "Karnaugh maps"],
  },
  {
    name: "Ranks",
    type: "class",
    date: "CS 1301, November 2025",
    art: "ranks",
    text: "A player ranking explorer built by a team of two. It pulls more than 1,000 entries from the Pointercrate API, and a Gemini chatbot answers questions using the live data.",
    stack: ["Python", "Streamlit", "Gemini API", "Pointercrate API"],
  },
  {
    name: "DataFlow",
    type: "class",
    date: "CS 1301, October 2025",
    art: "flow",
    text: "A survey app that records how people spend their hours, stores each answer as CSV and JSON, and turns the results into line, bar and scatter charts you can switch between.",
    stack: ["Python", "Streamlit", "CSV", "JSON"],
  },
  {
    name: "NBA Quiz",
    type: "class",
    date: "CS 1301, September 2025",
    art: "quiz",
    text: "My first web app. A short quiz on NBA players, champions and shooting records that marks each answer as you go.",
    stack: ["Python", "Streamlit"],
  },
];

// trailer is the video id from the official YouTube trailer.
const WATCH = [
  {
    kind: "Show",
    title: "Game of Thrones",
    trailer: "KPLWWIOCOOQ",
    look: "thrones",
    text: "This might be the best show of all time. The first few seasons are a little explicit, and that puts some people off. Stick with it, because watching the whole plot play out, twists and all, is amazing.",
  },
  {
    kind: "Anime",
    title: "Naruto",
    trailer: "-G9BqkgZXRA",
    look: "naruto",
    text: "My favorite anime, and the first one I ever watched. It's funny, but Naruto always has a goal and a purpose. Shippuden shows how far everyone has grown, and the fights are about tactics and strategy, not just big clashes of power.",
  },
  {
    kind: "Anime",
    title: "Classroom of the Elite",
    trailer: "a84AQbBnZGM",
    look: "elite",
    text: "Less action packed, but I love how it shows what strategic planning can do for you.",
  },
  {
    kind: "Movie",
    title: "Avengers: Infinity War",
    trailer: "6ZfuNTqbHE8",
    look: "infinity",
    text: "I liked seeing characters from across the MCU meet for the first time. Then they fell short of stopping Thanos, which shocked me and left me emotional.",
  },
];

const FOOD = [
  {
    place: "Chili's",
    order: "Triple Dipper",
    why: "Mainly because of the spring rolls.",
  },
  {
    place: "McDonald's",
    order: "McChicken or double cheeseburger",
    why: "It's the most affordable. I change it up every time, but it's usually one of these two.",
  },
];

const MUSIC = [
  {
    genre: "Afrobeats",
    artists: "Asake, Wizkid, etc.",
    text: "Asake is my favorite, with Wizkid right behind him.",
    id: "1PZVYfklL38EJjakPusq0L",
  },
  {
    genre: "R&B",
    artists: "Drake, PND, etc.",
    text: "Drake is my favorite, and I think he's the GOAT. PND is always in the mix too.",
    id: "2lUsNwXJ9fdVnxYSPDn3Ds",
  },
];
