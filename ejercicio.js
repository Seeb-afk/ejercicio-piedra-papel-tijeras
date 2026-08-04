alert("Esto es piedra, papel, tijeras");

let var1 = prompt("Jugador 1, elije: ").toLowerCase();
let var2 = prompt("Jugador 2, elije: ").toLowerCase();

function juego(var1, var2) {
  
  if (var1 == var2) {
    
    alert("Es un empate.");
  } else if ((var1 == "tijeras" && var2 =="papel") || (var1 == "papel" && var2 == "piedra") || (var1 == "piedra" && var2 == "tijeras")) {
    
    alert("Ha ganado el jugador 1.")
  } else if ((var2 == "tijeras" && var1 =="papel") || (var2 == "papel" && var1 == "piedra") || (var2 == "piedra" && var1 == "tijeras")) {
    
    alert("Ha ganado el jugador 2.")
  } else {

    alert("Las respuestas no son soportadas por este juego")
  }
}

juego(var1, var2);