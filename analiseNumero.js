import entradaDados from "readline-sync";

let numero = entradaDados.questionInt("Digite um numero: ");

let tipoNumero;
let sinalNumero;

// Descobrir se é par ou impar
if (numero % 2 === 0) {
  tipoNumero = "par";
} else {
  tipoNumero = "impar";
}

// Descobrir se é positivo, negativo ou zero
if (numero > 0) {
  sinalNumero = "positivo";
} else if (numero < 0) {
  sinalNumero = "negativo";
} else {
  sinalNumero = "zero";
}

// Mostrar resultado
if (numero === 0) {
  console.log(`O número ${numero} é ${sinalNumero}`);
} else {
  console.log(`O número ${numero} é ${tipoNumero} e ${sinalNumero}`);
}

//Eu que fiz esse código
/*if (numero > 0) {
  if (numero % 2 === 0) {
    console.log(`O número ${numero} é par e positivo`);
  } else {
    console.log(`O número ${numero} é impar e positivo`);
  }
} else if (numero < 0) {
    if (numero % 2 === 0) {
        console.log(`O número ${numero} é par e negativo`);
    } else {
        console.log(`O número ${numero} é impar e negativo`);
    }
} else {
    console.log(`O número ${numero} é zero`);
}*/
