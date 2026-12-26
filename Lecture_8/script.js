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

function adjective(){
  let random = Math.floor(Math.random() * 3)+ 1;
 
  if (random === 1 ){
    return "Crazy";
  }
  else if (random === 2){
    return "Amazing";
  }
  else{
    return "Fire";
  }
} 

function shop_name(){
  let random= Math.floor(Math.random() * 3) + 1;

  if (random === 1 ){
    return "Engine";
  }

  else if (random === 2 ){
    return "food";
  }

  else{
    return "crarments";
  }
}

function another(){
  let random = Math.floor(Math.random() * 3 )+ 1;

  if (random===1){
    return "Brros"
  }

  else if (random === 3 ){
    return "Limited";
  }

  else{
    return "Hub"
  }
}

console.log(`${adjective()} ${shop_name()} ${another()}`)