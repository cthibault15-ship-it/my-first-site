/*
  greeter.js: the "brain" of the phrase app.

  How it works, in four steps:
    1. A LIST of phrases. Each has the word {name} where your name goes.
    2. FIND the pieces on the page (the form, the name box, the answer area).
    3. LISTEN for the button click (or Enter key).
    4. When it happens: READ the name, PICK a random phrase, SWAP in the name,
       and SHOW the result on the page.

  To add your own phrase, copy any line in the list, change the words, keep the
  quotes and the comma at the end, save, and refresh.
*/

// ---------- 1. THE LIST OF PHRASES ----------
// Square brackets [ ] make a list. Each phrase is text in quotes, separated by commas.
const phrases = [
  "{name}, you've got more pressure behind you than a fresh frac stage. Go get 'em.",
  "Welcome to the patch, {name}. Coffee's hot, the pumpjacks are nodding, and they're nodding at you.",
  "{name} doesn't chase production. Production chases {name}.",
  "Breaking news: {name} just hit pay zone on the first try.",
  "{name}, your potential is like a good Wolfcamp well: way bigger than anyone forecast.",
  "Roses are red, crude is black, {name} drills straight and never looks back.",
  "Some people have bad days. {name} has scheduled maintenance.",
  "{name}, you're the kind of steady flow every pipeline dreams about.",
  "Safety first, {name} second, and everything else a distant third.",
  "{name}, if attitude were measured in barrels, you'd be an OPEC member.",
  "Tight rock, tight schedule, no problem. {name} is on location.",
  "{name}, you just automated the whole field and it's not even lunch yet."
];

// ---------- 2. FIND THE PIECES ON THE PAGE ----------
// getElementById looks up the HTML element with that id="..."
const form = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const phraseArea = document.getElementById("phrase");
const againButton = document.getElementById("again");

// Remembers the last phrase number, so "another one" never repeats it twice in a row
let lastIndex = -1;

// ---------- 3. LISTEN FOR THE BUTTON (OR ENTER KEY) ----------
// "submit" fires when the form's button is clicked or Enter is pressed in the box
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stops the browser from reloading the page (a form's default habit)
  showPhrase();
});

againButton.addEventListener("click", showPhrase);

// ---------- 4. READ, PICK, SWAP, SHOW ----------
function showPhrase() {
  // READ: get what was typed. trim() removes extra spaces at the start and end.
  const name = nameInput.value.trim();

  // If the box is empty, ask for a name instead
  if (name === "") {
    phraseArea.textContent = "Type your name first, then hit the button.";
    nameInput.focus();
    return; // stop here
  }

  // PICK: Math.random() gives a random decimal from 0 up to (not including) 1.
  // Multiply by the list length and round down to get a position in the list.
  // The loop re-rolls if we land on the same phrase as last time.
  let index;
  do {
    index = Math.floor(Math.random() * phrases.length);
  } while (index === lastIndex && phrases.length > 1);
  lastIndex = index;

  // SWAP: replace every {name} in the phrase with the actual name
  const finished = phrases[index].replaceAll("{name}", name);

  // SHOW: put the text on the page.
  // textContent (instead of innerHTML) shows exactly what was typed as plain text,
  // so nobody can sneak code into the page through the name box.
  phraseArea.textContent = finished;
  againButton.hidden = false;
}

// Footer year, same as the home page
document.getElementById("year").textContent = new Date().getFullYear();
