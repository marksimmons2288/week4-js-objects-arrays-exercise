// Create pet factory function that can return species

function createPet(species, happiness){
    return{
        species: species,
        happiness: 50,
// Feed method that increases the pet's happiness

feed: function() {
    this.happiness += 10;
}
    }
}
// Create 3 kennel arrays


let dogKennel = [];
let catKennel = [];
let fishTank = [];

// Populate each array with at least five species using the pet factory function(specify species)
dogKennel.push(createPet('Dog', 50));
catKennel.push(createPet('Cat', 50));
fishTank.push(createPet('Fish', 50));

// Write seperate for loops for each kennel( Set the varible (let i=0). Inside each loop, call the feed method for each pet in the kennel( call the method(i+=10), logging a message like, "Feeding Rover!"Happiness is now 80."()


