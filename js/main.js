// function showMessage(){
//     alert("this message is out of function")
// }

// showMessage();

function sum(number1 , number2){
    return number1 + number2;
}
console.log(sum(25,5));

function toCelsius(f){
    return (5/9) * (f-32);
}
console.log(toCelsius(54));

// // arrow function
// var arrowfunction = () => alert ("Hello World");
// arrowfunction();

function dsFunction(){
    var localvar = "DigitalSchool";
    alert(localvar);
}
dsFunction();

// minutes to seconds
function toSeconds(m){
    return m*60;
}
console.log(toSeconds(5));

// objects
// var car = {
//     name:"Mercedes",
//     color:"red",
//     year:"2020",
//     kilometers:0,
//     startEngine : function(){
//         alert("Vrooommm!!!!!");
//     },
//     get getKilometers(){
//         return this.kilometers;
//     },
//     set setKilometers(km){
//         this.kilometers = km;
//     }

// };
// alert(car.name);
// alert(car('color'));
// car.startEngine();

// console.log(car.getKilometers);
// car.setKilometers = 100;
// console.log(car.getKilometers);

// --------------------------
// var computer = new Object();

// computer.name = "Lenovo";
// computer.CPU = "Intel core i7";
// computer.RAM = "16GB";
// computer.GPU = "Geforce GT730 2GB Dual DH HP";

// computer.type = function (){
//     return this.name + " , " +this.CPU + " , " + this.RAM + " , " + this.GPU;
// };

// delete computer.GPU;
// alert(computer.type());


function Computer(name,CPU,RAM,GPU){
    this.name = name;
    this.CPU = CPU;
    this.RAM = RAM;
    this.GPU = GPU;
}

var computer1 = new Computer("MacBook Pro" , "M1 8-core" , "8Gb" , "5600M GPU");

function Car(Type,Year,Engine,Km){
    this.Type = Type;
    this.Year = Year;
    this.Engine = Engine;
    this.Km = Km;
}

var Car1 = new Car("Audi" , "2022" , "4.0 Diesel" , "55xxx");

var Car2 = new Car("BMW" , "2020" , "3.5 Diesel" , "40xxx");

var Car3 = new Car("Mercedes" , "2024" , "3.0 Diesel" , "00");

console.log(Car1);
console.log(Car2);
console.log(Car3);



