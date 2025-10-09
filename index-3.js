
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

// Create 3 pets with parameters (specific name, specific species, and happiness levels.)

let pet1 = createPet('Bear', 'dog', 50);
let pet2 = createPet('Hope', 'tiger', 60);
let pet3 = createPet('Max', 'zebra', 70);
let pet4 = createPet('Champ', 'lion', 75);
let pet5 = createPet('Bella', 'cheetah', 80 );

// Initialze array named kennel
let kennel = [];
// Use .push to add pet objects to array
kennel.push('pet1');
kennel.push(pet2);
kennel.push(pet3);
kennel.push(pet4);
kennel.push(pet5);
console.log(kennel);
// Use bracket notation to add remaining pet objects to array
let pets = [];
pets[4] = {name:'Champ', species: 'lion', happiness: 75};
pets[5] = {name:'Champ', species: 'lion', happiness: 75};




