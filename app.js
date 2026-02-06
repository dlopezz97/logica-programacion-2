let celsius="";
while(typeof celsius!= "number"){
    celsius=prompt("Dame una temperatura (celsius)");
    celsius=celsius*1;
}
let fahrenheit=(celsius*(9/5))+32;
let kelvin=celsius+273.15;
console.log("Grados Kelvin: "+kelvin);
console.log("Grados Fahrenheit: "+fahrenheit);

