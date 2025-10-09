function createPet(name, species, happiness, energy) {
    return{
name: name,
species: species,
happiness: 50,
energy: 100,
    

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
    return `Pet Name: ${this.name}, Species: ${this.species}, Happiness: ${this.happiness}, Energy: ${this.energy}.`
}
};
}

// Create Pets
 let pet1= createPet('Max','Dog');

console.log(pet1.status());
console.log(pet1.play());
console.log(pet1.status());
console.log(pet1.feed())
console.log(pet1.status());
 
let pet2= createPet
 ('Jake', 'Snake');

console.log(pet2.status());
console.log(pet2.play());
console.log(pet2.status());
console.log(pet2.feed())
console.log(pet2.status());
 
const pet3= createPet
 ('Fin', 'Shark');
 
console.log(pet3.status());
console.log(pet3.play());
console.log(pet3.status());
console.log(pet3.feed())
console.log(pet3.status());
