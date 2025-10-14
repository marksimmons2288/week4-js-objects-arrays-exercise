// Create pet factory function that can return species (species:species)

function createPet(name, species, happiness, energy){
    return{
        name: name,
        species: species,
        energy: 80,
        happiness: 50,
    
    // Feed method that increased pet's happiness

feed: function() {
    this.happiness +=20;
    return `Feeding ${this.name}! Happiness is now ${this.happiness}.`;
},

// Attempted Bonus: Play method that decreases the pet's energy.(set conditionals to differ each pet's energy )

play: function() {
    
    if (this.species === "Dog") this.energy -= 10;
    else if (this.species === "Cat") this.energy -= 8;
    else if (this.species === "Fish") this.energy -= 5;

    return `${this.name} played! Energy is now ${this.energy}.`;


},

status: function(){
    return `Pet Name: ${this.name}, Species: ${this.species}, Happiness: ${this.happiness}, Energy: ${this.energy}.`;
},

    
}
    };

// Create 3 kennel arrays


let dogKennel = [];
let catKennel = [];
let fishTank = [];

// Populate each array with at least five species using the pet factory function(specify species)
dogKennel.push(
    createPet("Hope", "Dog"),
    createPet("Bear", "Dog"),
    createPet("Max", "Dog"),
    createPet("Champ" , "Dog"),
    createPet("Bella" , "Dog"),
);

catKennel.push(
    createPet("Tom", "Cat"),
    createPet("Jerry", "Cat"),
    createPet("Felix", "Cat"),
    createPet("Alex", "Cat"),
    createPet("Bob", "Cat"),
);

fishTank.push(
    createPet("Nemo", "Fish"),
    createPet("Carl", "Fish"),
    createPet("Dan", "Fish"),
    createPet("Earl", "Fish"),
    createPet("Fin", "Fish"),
);


// Write seperate For loops for each array. let i=0 states start at the index 0 of the array; i< dogKennel.length states keep looping as long as i is less than the number of dogs or until the loop reaches the end of the array; dogKennel.length gives the number of dogs in the array. i++ means to move to the next dog in the array. 

// for loops with feed method for each array

        // Dog Kennel
for (let i=0; i< dogKennel.length; i++) {
    dogKennel[i].feed();
 
    // log the method to display
    console.log(dogKennel[i].feed());
    // log the status method to display
     console.log(dogKennel[i].status());

}
 
        // Cat Kennel
for (let i=0; i< catKennel.length; i++) {
    catKennel[i].feed();

    // log the method to display
      console.log(catKennel[i].feed());
     // log the status method to display
     console.log(catKennel[i].status());

}

        // Fish Tank
for (let i=0; i< fishTank.length; i++) {
    fishTank[i].feed();

    // log the method to display 
     console.log(fishTank[i].feed());
       // log the status method to display
     console.log(fishTank[i].status());
}

// For loop with Play Method for each array(Bonus task)

for (let i=0; i< dogKennel.length; i++) {
    dogKennel[i].play();
 
    // log the method to display
    console.log(dogKennel[i].play());

}
for (let i=0; i< catKennel.length; i++) {
    catKennel[i].play();
// log the method to display
      console.log(catKennel[i].play());

}
for (let i=0; i< fishTank.length; i++) {
    fishTank[i].play();

    // log the method to display
    console.log(fishTank[i].play());
}

// Log the status of the pets









