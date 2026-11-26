// Objects worksheet: warm-up for the Piggy Banks assignment
// Run it with:  node objects-worksheet.js
//
// ----- Quick reminders -----

const pet = { name: "Rex", age: 3 };

// Reading a key that's stored in a variable:
const key = "age";
console.log(pet[key]); // 3

// Checking whether a key exists:
console.log("name" in pet); // true
console.log("color" in pet); // false

// Making a NEW object that copies another one and changes
// one key (the original stays the same):
const olderPet = { ...pet, age: 4 };
console.log(olderPet); // { name: 'Rex', age: 4 }
console.log(pet); // { name: 'Rex', age: 3 }

// The key can come from a variable too, using [ ]:
const newPet = { ...pet, [key]: 5 };
console.log(newPet); // { name: 'Rex', age: 5 }

// ===================================================
// Part 1: A flat object
// ===================================================

const stock = { apples: 5, bananas: 0, cherries: 12 };

// Exercise 1: The fruit we care about is stored in a
// variable. Print how many of that fruit are in stock.
let numberOfFruit = 0;
for (const key of Object.entries(stock)) {
  numberOfFruit += 1;
}
console.log(`number of fruits is ${numberOfFruit}`);

const fruit1 = "cherries";
// Expected: 12
for (let [key,value] of Object.entries(stock)) {
   if (key==="cherries") {
    console.log(`${value}`);
    
   }
}

// Exercise 2: Print whether "mango" is a key in stock, then
// whether "bananas" is a key in stock.
// Careful: there are 0 bananas, but the key is still there!
// Expected:
// false
// true
 let mango = false;
 let bananas = false;

for (let [key] of Object.entries(stock)) {
  if (key==="mango") {
     mango = true;
  } else{
    mango = false;
  }
  if (key==="bananas") {
    bananas = true;
  } else{
     bananas = false;
  } 
}
console.log(mango);
console.log(bananas);

// Exercise 3: Make a new object where apples is 9. Print the
// new object, then print stock to show it didn't change.
// Expected:
// { apples: 9, bananas: 0, cherries: 12 }
// { apples: 5, bananas: 0, cherries: 12 }
const oldStock = stock;
for(let [key,value] of Object.entries(stock)){
  if (key === "apples") {
    value = 5;
  }
}
console.log(oldStock)
console.log(stock);

// Exercise 4: Make a new object where the fruit in fruit4
// goes UP by amount4. Don't type "bananas" or 6 anywhere;
// use the variables.
// Expected: { apples: 5, bananas: 6, cherries: 12 }
const fruit4 = "bananas";
const amount4 = 6;
const newFruitObj = new Object({fruit4,amount4});

console.log(newFruitObj);


// ===================================================
// Part 2: Reading a message
// ===================================================

// This is shaped like what Supabase gives your handler:
const message = {
  type: "broadcast",
  event: "score",
  payload: {
    player: "Ben",
    points: 15,
    reason: "Found a gem",
  },
};
// Exercise 5: Store player, points and reason in three
// variables, then print one sentence using all three.
// Expected: Ben got 15 points: Found a gem
const player = message.payload.player;
const points = message.payload.points;
const reason = message.payload.reason;
console.log(`${player} got ${points} points : ${reason}`);

// ===================================================
// Part 3: An object of objects
// ===================================================

const players = {
  Ava: { score: 40, last: "No points yet" },
  Ben: { score: 25, last: "No points yet" },
  Cleo: { score: 5, last: "No points yet" },
};

// Exercise 6: The player's name is stored in a variable.
// Print that player's score.
const name6 = "Cleo";
// Expected: 5
const player1 = players.Cleo.score;;
console.log(player1);

// Exercise 7: Make a new object where Ben's score goes up
// by 15 and his last becomes "+15 Found a gem". Ava and Cleo
// must stay the same, and so must players.
// Expected:
// {
//   Ava: { score: 40, last: 'No points yet' },
//   Ben: { score: 40, last: '+15 Found a gem' },
//   Cleo: { score: 5, last: 'No points yet' }
// }
// does it works with new Object?
const gameOf3Player = {Ava:{},Ben:{},Cleo:{}};

gameOf3Player.Ava.score = 40;
gameOf3Player.Ava.last ='No points yet';

gameOf3Player.Ben.score = 40;
gameOf3Player.Ben.last = '+15 Found a gem';

gameOf3Player.Cleo.score = 5;
gameOf3Player.Cleo.last = 'No points yet';

console.log(gameOf3Player);



// Exercise 8: Write a function addPoints(prev, player,
// points, reason) that returns a new object with that
// player's score raised and their last text set, like in
// Exercise 7. If the player isn't in prev, return prev
// itself, unchanged.
//
// console.log(addPoints(players, "Ben", 15, "Found a gem"));
// Expected: same as Exercise 7
//
// const result = addPoints(players, "Dan", 50, "Cheat code");
// console.log(result === players);
// Expected: true
 function addPoints(prev, player, points, reason){
  for (let [key] of Object.entries(prev)){
    if (!key=="Ava"||!key=="Ben"||!key=="Cleo") {
      prev.key = player;
      prev.score = points;
      prev.last = reason;
    }
    if (key=="Ava"||key=="Ben"||key=="Cleo") {
      prev.score = prev.score + points;
    }
  }
 }
 console.log(addPoints(gameOf3Player, "Ben", 15, "Found a gem"));
 const result = addPoints(gameOf3Player, "Dan", 50, "Cheat code");

// Exercise 9: Write a function removePoints(prev, player,
// points, reason) that lowers the score and sets last to
// e.g. "-10 Hit by a trap". It ignores unknown players AND
// ignores it if the player doesn't have enough points.
//
// console.log(removePoints(players, "Ava", 10, "Hit by a trap"));
// Expected: Ava is { score: 30, last: '-10 Hit by a trap' }
//
// console.log(removePoints(players, "Cleo", 20, "Fell in lava"));
// Expected: nothing changed (Cleo only has 5)
function removePoints(player,points, reason){

  for (let [key] of Object.entries(gameOf3Player)){
    if (key== player) {
      key.score = key.score - points;
      key.last = reason
      reason = `-${points} Hit by a trap `;
    }
  }
}
console.log(removePoints(players, "Ava", 10, "Hit by a trap"));



// ===================================================
// Boss: Replay a list of messages
// ===================================================

const messages = [
  {
    event: "score",
    payload: { player: "Ben", points: 15, reason: "Found a gem" },
  },
  {
    event: "penalty",
    payload: { player: "Ava", points: 10, reason: "Hit by a trap" },
  },
  {
    event: "penalty",
    payload: { player: "Cleo", points: 20, reason: "Fell in lava" },
  },
  {
    event: "score",
    payload: { player: "Dan", points: 50, reason: "Cheat code" },
  },
  {
    event: "score",
    payload: { player: "Cleo", points: 10, reason: "Saved a cat" },
  },
];

// Start from players and go through the messages in order.
// A "score" message adds points, a "penalty" message removes
// them (reuse your functions from Exercises 8 and 9).
// Print the final object, then print players to show it
// didn't change.
//
// Expected:
// {
//   Ava: { score: 30, last: '-10 Hit by a trap' },
//   Ben: { score: 40, last: '+15 Found a gem' },
//   Cleo: { score: 15, last: '+10 Saved a cat' }
// }

//for (let [key]of Object.entries(messages)) {
  //console.log(messages.key , message.key.score , message.key.last);
//}