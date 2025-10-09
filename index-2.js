// Define the function createPet and defined (3) properties with values

function createPet(name, species, happiness, energy) {
    return{
name: name,
species: species,
happiness: 50,
energy: 100,
    
// Add methods to the createPet object with "(.this)" referencing the object, followed by the property name to return a value.
play: function(){
    this.energy -=20,
    this.happiness +=10;
    return `You played with ${this.name}! Happiness is now ${this.happiness} and energy is now ${this.energy}. `; 
},
feed: function(){
    this.happiness +=20,
    this.energy +=20;
    return `You fed ${this.name}! Happiness is now ${this.happiness}, and energy is now ${this.energy}.`;
},
status: function(){
    return `Pet Name: ${this.name}, Species: ${this.species}, Happiness: ${this.happiness}, Energy: ${this.energy}.`;
},
rest: function(){
    this.energy=100;
    return `${this.name} has rested. Energy is now fully restored to ${this.energy}.`;
},

};
}

// Create, define, and log multiple pets using the createPet methods.(Not forgetting to add the extra parentheses to display the output in the console) 
 
let pet1= createPet('Max','Dog');

 pet1.status();
console.log(pet1.status());
console.log(pet1.play());
console.log(pet1.status());
console.log(pet1.feed())
console.log(pet1.status());
 
let pet2= createPet('Jake', 'Snake');

 pet2.status();
console.log(pet2.status());
console.log(pet2.play());
console.log(pet2.status());
console.log(pet2.feed())
console.log(pet2.status());
 
const pet3= createPet ('Fin', 'Shark');
 pet3.status();
console.log(pet3.status());
console.log(pet3.play());
console.log(pet3.status());
console.log(pet3.feed())
console.log(pet3.status());

// bonus task
pet1.status();
console.log(pet1.rest());
