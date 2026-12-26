/* Create a business name generator by combining list of adjectives and shop name and another word


Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub



*/




function getAdjective() {
    let random = Math.floor(Math.random() * 3) + 1;

    console.log(random);
  
    if (random === 1) {
        return "Crazy";
    } 
    else if (random === 2) {
        return "Amazing";
    } 
    else {
        return "Fire";
    }
}

function getShopName() {
    let random = Math.floor(Math.random() * 3) + 1;

  console.log(random);
  
    if (random === 1) {
        return "Engine";
    } 
    else if (random === 2) {
        return "Foods";
    } 
    else {
        return "Garments";
    }
}

function getAnotherWord() {
    let random = Math.floor(Math.random() * 3) + 1;

  console.log(random);
  
    if (random === 1) {
        return "Bros";
    } else if (random === 2) {
        return "Limited";
    } else {
        return "Hub";
    }
}

// Generate business name
function generateBusinessName() {
    let adjective = getAdjective();
    let shop = getShopName();
    let another = getAnotherWord();

    return adjective + " " + shop + " " + another;
}

console.log(generateBusinessName());
