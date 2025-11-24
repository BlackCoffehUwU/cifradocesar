let texto = "hola mundo";
let desplazamiento = 3;
let abecedario = "abcdefghijklmnopqrstuvwxyz";
let resultado = "";

for (let i = 0; i < texto.length; i++) {
  let letra = texto[i];
  let encontrada = false;

  // Recorremos el abecedario para buscar la letra
  for (let j = 0; j < abecedario.length; j++) {
    if (letra === abecedario[j]) {
      // Si encontramos la letra, desplazamos
      let nuevoIndice = (j + desplazamiento) % 26;
      resultado += abecedario[nuevoIndice];
      encontrada = true;
      break;
    }
  }

  // Si no es una letra, la dejamos igual (espacio, signo, etc.)
  if (!encontrada) {
    resultado += letra;
  }
}

console.log("Texto original:  " + texto);
console.log("Texto cifrado:   " + resultado);