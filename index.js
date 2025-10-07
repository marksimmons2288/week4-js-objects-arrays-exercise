// Declared pet object, with properties, and values
const pet = {
    name: "Hope",
    species: "dog",
    happiness: 50,
//    Assigned methods to the pet object with a function increasing the happiness property (e.g. this.happiness += 10). Return method with a string including varibles enclosed with `back tics`.
    play: function() {
        this.happiness += 10;
        return `You played with ${this.name}! Happiness is now ${this.happiness}.`;},
    
    feed: function() {
         this.happiness += 20;
        return `You fed ${this.name}! Happiness is now ${this.happiness}.`;},

    status: function() {
        return `Pet Name: ${this.name}, Species: ${this.species}, Happiness ${this.happiness}.`;
    },
//  Renamed the object name: Hope to name: Sparky
    reName: function() {
        const newName= "Sparky";
        this.name = newName;
        return `Your pet's new name is ${this.name}. `;},

};
// Display the output in the terminal
console.log(pet.status());
console.log(pet.play());
console.log(pet.status());
console.log(pet.feed());
console.log(pet.status());
// Bonus Task
console.log(pet.reName());
console.log(pet.status());

