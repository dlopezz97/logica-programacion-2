let celsius=Number(prompt("Dame una temperatura (celsius)"));
while(isNaN(celsius)){
    celsius=prompt("Error, dame una temperatura (celsius)");
}
let fahrenheit=(celsius*(9/5))+32;
let kelvin=Number(celsius+273.15);
console.log("Grados Kelvin: "+kelvin);
console.log("Grados Fahrenheit: "+fahrenheit);

