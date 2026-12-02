function convertCtoF(celsius){
  let fahrenheit = celsius * (9/5) + 32
  return fahrenheit;
}

let celsius = -32
console.log(convertCtoF(celsius))
