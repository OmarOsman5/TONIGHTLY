let mood = "", company = "", time = "", lastPick = -1;
let nights = {
chill: [
    { title: "Lost in Translation", year: "2003", info: "1h 42m · Comedy · Drama", song: "Just Like Honey", artist: "The Jesus and Mary Chain", snack: "Popcorn", snackNote: "Simple and perfect", tip: "Let the night slow down", minutes: 102 },
    { title: "Before Sunrise", year: "1995", info: "1h 41m · Romance · Drama", song: "Come Here", artist: "Kath Bloom", snack: "Chocolate", snackNote: "Something sweet", tip: "Enjoy the conversation", minutes: 101 },
    { title: "Her", year: "2013", info: "2h 6m · Romance · Sci-Fi", song: "The Moon Song", artist: "Karen O", snack: "Ice Cream", snackNote: "Perfect for a quiet night", tip: "Put your phone away", minutes: 126 },
    { title: "Perfect Days", year: "2023", info: "2h 3m · Drama", song: "Perfect Day", artist: "Lou Reed", snack: "Tea & Biscuits", snackNote: "Keep it simple", tip: "Enjoy the little things", minutes: 123 }
],
hype: [
    { title: "The Dark Knight", year: "2008", info: "2h 32m · Action · Crime", song: "Why So Serious?", artist: "Hans Zimmer", snack: "Loaded Fries", snackNote: "Go all in", tip: "Turn the volume up", minutes: 152 },
    { title: "Mad Max: Fury Road", year: "2015", info: "2h · Action · Adventure", song: "Escape", artist: "M83", snack: "Nachos", snackNote: "Perfect for the chaos", tip: "Don't blink", minutes: 120 },
    { title: "Baby Driver", year: "2017", info: "1h 53m · Action · Crime", song: "Bellbottoms", artist: "The Jon Spencer Blues Explosion", snack: "Fries", snackNote: "Easy choice", tip: "Use good speakers", minutes: 113 },
    { title: "Whiplash", year: "2014", info: "1h 47m · Drama · Music", song: "Caravan", artist: "John Wasson", snack: "Popcorn", snackNote: "Classic", tip: "Tonight is about intensity", minutes: 107 }
],
funny: [
    { title: "Superbad", year: "2007", info: "1h 53m · Comedy", song: "Too Drunk to Fuck", artist: "Nouvelle Vague", snack: "Nachos", snackNote: "Perfect for sharing", tip: "Don't take it seriously", minutes: 113 },
    { title: "The Hangover", year: "2009", info: "1h 40m · Comedy", song: "Right Round", artist: "Flo Rida", snack: "Pizza", snackNote: "The safe choice", tip: "Good luck tomorrow", minutes: 100 },
    { title: "21 Jump Street", year: "2012", info: "1h 49m · Comedy · Action", song: "Party Rock Anthem", artist: "LMFAO", snack: "Fries", snackNote: "Easy choice", tip: "Expect nothing serious", minutes: 109 },
    { title: "The Grand Budapest Hotel", year: "2014", info: "1h 40m · Comedy · Drama", song: "Canto At The End Of A Film", artist: "Jarvis Cocker", snack: "Cake", snackNote: "Obviously", tip: "Enjoy the details", minutes: 100 }
],
romantic: [
    { title: "Before Sunrise", year: "1995", info: "1h 41m · Romance · Drama", song: "Come Here", artist: "Kath Bloom", snack: "Chocolate", snackNote: "Classic", tip: "Forget your phone", minutes: 101 },
    { title: "La La Land", year: "2016", info: "2h 8m · Romance · Drama", song: "City of Stars", artist: "Ryan Gosling & Emma Stone", snack: "Strawberries", snackNote: "Simple and sweet", tip: "Let the movie set the mood", minutes: 128 },
    { title: "Eternal Sunshine of the Spotless Mind", year: "2004", info: "1h 48m · Romance · Drama", song: "Mr. Blue Sky", artist: "Electric Light Orchestra", snack: "Ice Cream", snackNote: "It fits", tip: "This one might hit hard", minutes: 108 },
    { title: "About Time", year: "2013", info: "2h 3m · Romance · Comedy", song: "How Long Will I Love You", artist: "Ellie Goulding", snack: "Popcorn", snackNote: "Simple and comfortable", tip: "Appreciate the little moments", minutes: 123 }
],
emotional: [
    { title: "The Perks of Being a Wallflower", year: "2012", info: "1h 43m · Drama", song: "Asleep", artist: "The Smiths", snack: "Ice Cream", snackNote: "Classic comfort food", tip: "Sometimes a movie understands you", minutes: 103 },
    { title: "Manchester by the Sea", year: "2016", info: "2h 17m · Drama", song: "Adagio in D Minor", artist: "John Murphy", snack: "Chocolate", snackNote: "Comfort food", tip: "This one isn't easy", minutes: 137 },
    { title: "Aftersun", year: "2022", info: "1h 42m · Drama", song: "Under Pressure", artist: "Queen & David Bowie", snack: "Ice Cream", snackNote: "Perfect for the mood", tip: "Give it some time", minutes: 102 },
    { title: "A Silent Voice", year: "2016", info: "2h 10m · Animation · Drama", song: "Lit(var)", artist: "kessoku band", snack: "Chocolate", snackNote: "Something comforting", tip: "Give it your full attention", minutes: 130 }
],
feelgood: [
    { title: "The Intouchables", year: "2011", info: "1h 52m · Comedy · Drama", song: "Fly", artist: "Ludovico Einaudi", snack: "Popcorn", snackNote: "Simple and fun", tip: "Tonight is about feeling better", minutes: 112 },
    { title: "The Secret Life of Walter Mitty", year: "2013", info: "1h 54m · Adventure · Comedy", song: "Dirty Paws", artist: "Of Monsters and Men", snack: "Cookies", snackNote: "Something sweet", tip: "Try something new tomorrow", minutes: 114 },
    { title: "Paddington 2", year: "2017", info: "1h 44m · Comedy · Family", song: "Rainy Day", artist: "The Beta Band", snack: "Marmalade Toast", snackNote: "Paddington approved", tip: "It's hard to dislike this", minutes: 104 },
    { title: "Little Miss Sunshine", year: "2006", info: "1h 41m · Comedy · Drama", song: "Superfreak", artist: "Rick James", snack: "Popcorn", snackNote: "Classic", tip: "Perfect when you need something human", minutes: 101 }
],
mysterious: [
    { title: "Knives Out", year: "2019", info: "2h 10m · Mystery · Comedy", song: "Sweet Virginia", artist: "The Rolling Stones", snack: "Popcorn", snackNote: "Movie night classic", tip: "Solve it before the movie", minutes: 130 },
    { title: "Se7en", year: "1995", info: "2h 7m · Crime · Thriller", song: "Closer", artist: "Nine Inch Nails", snack: "Popcorn", snackNote: "Keep it simple", tip: "It gets darker", minutes: 127 },
    { title: "The Prestige", year: "2006", info: "2h 10m · Drama · Mystery", song: "Analyse", artist: "Thom Yorke", snack: "Chocolate", snackNote: "Something to keep you awake", tip: "Watch carefully", minutes: 130 },
    { title: "Shutter Island", year: "2010", info: "2h 18m · Mystery · Thriller", song: "On the Nature of Daylight", artist: "Max Richter", snack: "Popcorn", snackNote: "Classic", tip: "Don't trust everything", minutes: 138 }
],
spooky: [
    { title: "The Conjuring", year: "2013", info: "1h 52m · Horror · Mystery", song: "The Devil's Got a Hold of Me", artist: "The Nerve", snack: "Popcorn", snackNote: "Classic", tip: "Keep one light on", minutes: 112 },
    { title: "Hereditary", year: "2018", info: "2h 7m · Horror · Drama", song: "Reborn", artist: "Colin Stetson", snack: "Chocolate", snackNote: "You'll need it", tip: "Not a casual horror movie", minutes: 127 },
    { title: "Scream", year: "1996", info: "1h 51m · Horror · Mystery", song: "Red Right Hand", artist: "Nick Cave & The Bad Seeds", snack: "Chips", snackNote: "Easy choice", tip: "Guess the killer", minutes: 111 },
    { title: "A Quiet Place", year: "2018", info: "1h 30m · Horror · Thriller", song: "Harvest Moon", artist: "Neil Young", snack: "Popcorn", snackNote: "Easy choice", tip: "Try not to make noise", minutes: 90 }
],
 adventure: [
    { title: "The Lord of the Rings: The Fellowship of the Ring", year: "2001", info: "2h 58m · Adventure · Fantasy", song: "May It Be", artist: "Enya", snack: "Popcorn", snackNote: "You'll need a lot", tip: "Get ready for a journey", minutes: 178 },
    { title: "Indiana Jones and the Last Crusade", year: "1989", info: "2h 7m · Adventure · Action", song: "Raiders March", artist: "John Williams", snack: "Nachos", snackNote: "Perfect for the journey", tip: "Grab your bag and go", minutes: 127 },
    { title: "The Martian", year: "2015", info: "2h 24m · Sci-Fi · Adventure", song: "Starman", artist: "David Bowie", snack: "Pizza", snackNote: "The safest choice", tip: "Go somewhere without leaving", minutes: 144 },
    { title: "Spirited Away", year: "2001", info: "2h 5m · Animation · Fantasy", song: "Always With Me", artist: "Youmi Kimura", snack: "Candy", snackNote: "Something colorful", tip: "Get lost in the world", minutes: 125 }
],
dark: [
    { title: "Joker", year: "2019", info: "2h 2m · Crime · Drama", song: "Smile", artist: "Jimmy Durante", snack: "Dark Chocolate", snackNote: "Fits the mood", tip: "Definitely not a family movie", minutes: 122 },
    { title: "Nightcrawler", year: "2014", info: "1h 57m · Crime · Thriller", song: "Nightcall", artist: "Kavinsky", snack: "Popcorn", snackNote: "Classic", tip: "Perfect for late night", minutes: 117 },
    { title: "Taxi Driver", year: "1976", info: "1h 54m · Crime · Drama", song: "Ain't No Mountain High Enough", artist: "Marvin Gaye & Tammi Terrell", snack: "Coffee", snackNote: "Keep yourself awake", tip: "The city feels different at night", minutes: 114 },
    { title: "Fight Club", year: "1999", info: "2h 19m · Drama · Thriller", song: "Where Is My Mind?", artist: "Pixies", snack: "Popcorn", snackNote: "Classic", tip: "Wait for the ending", minutes: 139 }
],
cozy: [
    { title: "Paddington 2", year: "2017", info: "1h 44m · Comedy · Family", song: "Rainy Day", artist: "The Beta Band", snack: "Hot Chocolate", snackNote: "The cozy classic", tip: "Blanket recommended", minutes: 104 },
    { title: "Fantastic Mr. Fox", year: "2009", info: "1h 27m · Animation · Comedy", song: "Street Fighting Man", artist: "The Rolling Stones", snack: "Cookies", snackNote: "Perfect match", tip: "Short and sweet", minutes: 87 },
    { title: "The Grand Budapest Hotel", year: "2014", info: "1h 40m · Comedy · Drama", song: "Canto At The End Of A Film", artist: "Jarvis Cocker", snack: "Cake", snackNote: "Obviously", tip: "Enjoy the details", minutes: 100 },
    { title: "Kiki's Delivery Service", year: "1989", info: "1h 43m · Animation · Fantasy", song: "A Town with an Ocean View", artist: "Joe Hisaishi", snack: "Cookies", snackNote: "Simple and sweet", tip: "Perfect stay-at-home movie", minutes: 103 }
],
latenight: [
    { title: "After Hours", year: "1985", info: "1h 37m · Comedy · Thriller", song: "The Perfect Kiss", artist: "New Order", snack: "Instant Noodles", snackNote: "Late night classic", tip: "You probably shouldn't be awake", minutes: 97 },
    { title: "Drive", year: "2011", info: "1h 40m · Crime · Drama", song: "Nightcall", artist: "Kavinsky", snack: "Chips", snackNote: "Simple snack", tip: "Turn the lights down", minutes: 100 },
    { title: "Lost in Translation", year: "2003", info: "1h 42m · Comedy · Drama", song: "Just Like Honey", artist: "The Jesus and Mary Chain", snack: "Ramen", snackNote: "Late night essential", tip: "Better after midnight", minutes: 102 },
    { title: "The Social Network", year: "2010", info: "2h · Drama", song: "Hand Covers Bruise", artist: "Trent Reznor & Atticus Ross", snack: "Coffee", snackNote: "You need it", tip: "Perfect for a late night", minutes: 120 }
]
};
function pick(buttons, chosen) {
  buttons.forEach(b => b.classList.remove("selected"));
  chosen.classList.add("selected");
}
let moodBtns = document.querySelectorAll(".mood");
moodBtns.forEach(b => b.onclick = () => { pick(moodBtns, b); mood = b.dataset.mood; });
let companyBtns = document.querySelectorAll("[data-company]");
companyBtns.forEach(b => b.onclick = () => { pick(companyBtns, b); company = b.dataset.company; });
let timeBtns = document.querySelectorAll("[data-time]");
timeBtns.forEach(b => b.onclick = () => { pick(timeBtns, b); time = b.dataset.time; });

function getMovie() {
  let movies = nights[mood];
  let matches = movies.filter(m =>
    (time === "short" && m.minutes < 90) ||
    (time === "medium" && m.minutes >= 90 && m.minutes <= 120) ||
    (time === "long" && m.minutes > 120)
  );
  if (matches.length === 0) matches = movies;

  let i = Math.floor(Math.random() * matches.length);
  while (matches.length > 1 && i === lastPick) i = Math.floor(Math.random() * matches.length);
  lastPick = i;
  return matches[i];
}
let companyTitles = { alone: "A night for yourself", friends: "A night with the boys", partner: "A night for two", family: "Family night" };

function set(id, text) { document.getElementById(id).textContent = text; }

function showResult() {
  let movie = getMovie();
  set("movie-name", movie.title);
  set("movie-info", movie.info + " · " + movie.year);
  set("song-name", movie.song);
  set("song-info", movie.artist);
  set("snack-name", movie.snack);
  set("snack-info", movie.snackNote);
  set("tip-title", "Make it a good one");
  set("tip-info", movie.tip);
  set("result-title", companyTitles[company]);
  set("result-description", "We picked something that matches your " + mood + " vibe");

  let result = document.getElementById("result");
  result.classList.add("show");
  result.scrollIntoView({ behavior: "smooth" });
}
document.getElementById("generate-button").onclick = () => {
  let error = document.getElementById("error-message");
  if (!mood || !company || !time) {
    error.textContent = "Please choose your vibe, company and available time";
    return;
  }
  error.textContent = "";
  lastPick = -1;
  showResult();
};
document.getElementById("another-button").onclick = () => {
  if (mood) showResult();
};