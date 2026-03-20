//string = "cadena de texto"
//number = "19"
//booleano = false

// var: alcance global 
//let: tiene menos alcance. VARIABLE
//const: constante, solo se puede definir 1
//null: se aclara que esta vacia, en otros lenguajes decir "Null" o Vacio/0 si afecta, pero en javascript esta bien dicho null es "Nulo o vacio"
//Nan: un ejemplo seria cuando intentas sumas un numero y un texto
//prompt(""): es un label en javascript

//document.write(numero): esta etiqueta es para escribir en la vista igual que rancio, pero en este caso son numeros  
//EJEMPLO: 
// let numero = 10;
// numero += 5;
// document.write(numero); // Esto mostrará 15 en la página web

// Ejemplo de concatenación
//numero1 = 53;
//numero2 = 8;
//frase = ""+numero1 + numero2;
//document.write(frase); // Esto mostrará "538" en la página web 

// prompt
// EJEMPLO:
// let nombre = prompt("Decime tu nombre");  
// alert(nombre); // Esto mostrará un cuadro de alerta con el nombre ingresado

//PRACTICA
//saludo= "¡Hola, pedro!";
//pregunta = "¿Como estas?";

//frase = saudo + pregunta;

//document.write(frase);

//PRACTICA DE CONCATENACION
//numero1 = 5;
//numero2 = 8;

 // frase = "" + numero1 + numero2;
// document.write(frase); // Esto mostrará "58" en la página web

//PRACTICA DE CONCATENACION CON BACKTICKS Y LA VARIABLE ENTRE ${}, el backtick es el acento grave (`)
//nombre = "Javi";
//frase = `Soy ${nombre} y estoy caminando`;
//document.write(frase); 

//PRACTICA DE EQUALITY (a == b)
// let numero = 23;
// let numero2 = 13;
//document.write(numero == numero2); // Esto mostrará false porque 23 no es igual a 13

//PRACTICA DE INEQUALITY (a != b)
//let text = "texto1";
//let text2 = "texto2";
//document.write(text != text2); // Esto mostrará true porque "texto1" no es igual a "texto2"

//PRACTICA DE IDENTITY (a === b)
//let numero = 23;
//let texto = "23";
//document.write(texto === numero); // Esto mostrará false porque "23" (string) no es estrictamente igual a 23 (number)

// PRACTICA DE INEQUALITY (a !== b)
// let numero = 23;
// let texto = "23";
// document.write(texto !== numero); // Esto mostrará true porque "23" (string) no es estrictamente igual a 23 (number)


//NOTA: AND ($$) lógico, OR (||) lógico, NOT (!)

//PRACTICA
//let valor = true;
//let valor2 = true;

//let resultado = valor && valor2;

//let resultado2 = valor || valor2;

//let resultado3 = !valor;

//document.write(resultado); // Esto mostrará true porque ambos valores son true
//document.write(resultado2); // Esto mostrará true porque al menos uno de los valores es true
//document.write(resultado3); // Esto mostrará false porque el valor original es true y se aplica NOT

//EJERCICIO

//num1 = 12;
//num2 = 24;

// afirmacion1 = num1 > num2;
// afirmacion2 = num1 != num2;

// document.write(afirmacion1 || afirmacion2); // Esto mostrará true porque num1 (12) no es mayor que num2 (24) pero sí son diferentes

//EJERCICIO2
//num1 = 12;
//num2 = 24;

// afirmacion1 = num1 > num2;
// afirmacion2 = num1 == num2;

// document.write(afirmacion 1 || afirmacion2); // Esto mostrará false porque num1 (12) no es mayor que num2 (24) y tampoco son iguales

//EJEMPLO PRACTICO LARGO

// num1 = 12;
// num2 = 24;
// num3 = 25;
// num4 = 92;
// num5 = 91;

// op = (num1 < num2 || num2 < num3) && (!num1 && num5 != num3);

// document.write(op); 

// LO MISMO


// num1 = 12;
// num2 = 24;
// num3 = 25;
// num4 = 92;
// num5 = 91;

// op = true && false;

// document.write(op);

// OTRO EJERCICIO 


// num1 = 12;
// num2 = 24;
// num3 = 25;
// num4 = 92;
// num5 = 91;

// op = true || true;

// document.write(op);

//CONDICIONALES

// nombre = "pedro";

// if (nombre == "Javi") {
//     alert("tu nombre es" + nombre);
// }

// else if (nombre == "Javier") {
//     alert ("tu nombre es" + nombre )    
// }

// else {
//     alert ("Tu nombre es otro");
// }


// 3 Chicos de 23 años perfectamente normales entran a una heladeria a comprar un helado pero hay un problema, los precios no estan al lado de cada estante con su respectivo helado.
//Ellos quieren comprar el helado mas caro que puedan con la plata que tienen, asi que..., veamos como podemos ayudarlos.

//Roberto tiene $1.5 USD
//Pedro tiene $1.7 USD
//Cofla tiene $3 USD

//Los precios de helados son los siguientes:
//Palito de helado de agua: $0.6 USD
//Palito de helado de crema: $1 USD
//Bombón helado marca haladix: $1.6 USD
//Bombón helado marca heladovich: $1.7 USD
//Bombón helado marca helardo : $1.8 USD
//Potecito de helado con confites: $2.9 USD
//Pote de 1/4 kg -> $2.9 USD

//CREAR SOLUCIONES:

//- Pedirles que ingresen el monto que tienen y mostrarles el helado mas caro que pueden comprar.
//- Si hay 2 o mas con el mismo precio, mostrar ámbos.
//-Confla quiere saber cuanto es el vuelto.

//EJERCICIO PRACTICO

// dineroCofla = promt ("¿cuanto dinero tienes cofla?");
// dineroRoberto = promt ("¿cuanto dinero tienes roberto?");
// dineroPedro = promt ("¿cuanto dinero tienes pedro?");

// dineroCofla = parseInt(dineroCofla);

// if(dineroCofla > 0.6 && dineroCofla < 1) {
//     alert("comprate el helado de agua");
//     alert ("y te sobran" + (dineroCofla - 0.6));
// }
// else if(dineroCofla >= 1 && dineroCofla < 1.6) {
//     alert("comprate el helado de crema");
//     alert ("y te sobran" + (dineroCofla - 1));
// }
// else if (dineroCofla >= 1.6 && dineroCofla < 1.7){
//     alert("comprate el helado de heladix");
//     alert ("y te sobran" + (dineroCofla - 1.6));
// }
// else if (dineroCofla >= 1.7 && dineroCofla < 1.8){
//     alert("comprate el helado de heladovich");
//     alert ("y te sobran" + (dineroCofla - 1.7));
// }
// else if (dineroCofla >= 1.8 && dineroCofla < 2.9){
//     alert("comprate el helado de helardo");
//     alert ("y te sobran" + (dineroCofla - 1.8));
// }

// else if (dineroCofla >= 2.9) {
//     alert("Cofla, comprate helado con confites o el pote de 1/4kg");
//     alert ("y te sobran" + (dineroCofla - 2.9));
// } else {
//     alert ("lo siento, no te alcanza para un helado.");
// }

// if (dineroRoberto > 0.6 && dineroRoberto < 1){
//     alert("comprate el helado de agua");
//     alert("y te sobran" + (dineroRoberto - 0.6));
// }
// else if (dineroRoberto >= 1 && dineroRoberto < 1.6){
//     alert ("comprate el helado de crema");
//     alert ("y te sobran" + (dineroRoberto - 1));
// }
// else if(dineroRoberto >= 1.6 && dineroRoberto < 1.7) {
//     alert ("comprate el helado de heladix");
//     alert ("y te sobran" + (dineroRoberto - 1.6));
// }
// else if (dineroRoberto >= 1.7 && dineroRoberto < 1.8){
//     alert ("comprate el helado de heladix");
//     alert ("y te sobran" + (dineroRoberto - 1.7));
// }
// else if (dineroRoberto >= 1.8 && dineroRoberto < 2.9) {
//     alert ("comprate el helado de helardo");
//     alert ("y te sobran" + (dineroRoberto - 1.8));
// }

// else if (dineroRoberto >= 2.9) {
//     alert("Roberto, comprate helado con confites o el pote de 1/4kg");
//     alert ("y t sobran" + (dineroRoberto - 2.9));
// } else {
//     alert ("lo siento, no te alcanza para un helado.");
// }

// if (dineroPedro > 0.6 && dineroPedro < 1){
//     alert("comprate el helado de agua");
//     alert("y te sobran" + (dineroPedro - 0.6));
// }
// else if (dineroPedro >= 1 && dineroPedro < 1.6){
//     alert ("comprate el helado de crema");
//     alert ("y te sobran" + (dineroPedro - 1));
// }
// else if(dineroPedro >= 1.6 && dineroPedro < 1.7) {
//     alert ("comprate el helado de heladix");
//     alert ("y te sobran" + (dineroPedro - 1.6));
// }
// else if (dineroPedro >= 1.7 && dineroPedro < 1.8){
//     alert ("comprate el helado de heladix");
//     alert ("y te sobran" + (dineroPedro - 1.7));
// }
// else if (dineroPedro >= 1.8 && dineroPedro < 2.9) {
//     alert ("comprate el helado de helardo");
//     alert ("y te sobran" + (dineroPedro - 1.8))
// }

// else if (dineroPedro >= 2.9) {
//     alert("Pedro, comprate helado con confites o el pote de 1/4kg");
//     alert ("y te sobran" + (dineroPedro - 2.9));
// } else {
//     alert ("lo siento, no te alcanza para un helado.");  
// }

//Lo mismo pero mas resumido

//const definirCompra = (n)=> {
//  let din = prompt('Dinero de ${n}');
//  if(din >= 0.6 && din < 1) retunr ('${n}: helado de agua');
//  if(din >= 1 && din < 1.6) return ('${n}: helado de crema');
//  if(din >= 1.6 && din < 1.7) return ('${n}: helado de heladix');
//  if(din >= 1.7 && din < 1.8) return ('${n}: helado de heladovich');
//  if(din >= 1.8 && din < 2.9) return ('${n}: helado de helardo');
//  if(din >= 2.9) return ('${n}: helado con confites o pote de 1/4kg');
//  else return ('${n}: no te alcanza para un helado');
//}
//Console.log(definir("Cofla"));
//Console.log(definir("Pedro"));
//Console.log(definir("Roberto"));

//CAPITULO 2 ARRAY

// frutas = ["banana","manzana", "pera", 5, 9, "pedro"];

// document.write (frutas[1])

//ARRAY ASOCIATIVOS
//EJEMPLO 1
//let frutas = ["banana","manzana", "pera", 5, 9, "pedro"];

// document.write (frutas["nombre"])

//EJEMPLO 2
// let pc1 = {
//      nombre: "JaviPC",
//      procesador: "Intel Core I7",
//      ram: "16GB",
//      espacio: "1TB"
//};

// let nombre = pc1["nombre"];
// let procesador = pc1["procesador"];
// let ram = pc1["ram"];
// let espacio = pc1["espacio"];

// frase =  `el nombre de mi PC es: <b>$(nombre)</b> <br>
//         el procesador es: <b>$(procesador)</b> <br>
//         la memoria ram es: <b>$(procesador)</b> <br>
//         el espacio en disco es de  <b></b>$(espacio)</b>`;
        
// documentwrite(frase);

//BUCLES E ITERACIÓN

//SENTENCIA WHILE
// let numero = 0;

// while (numero < 6) {

//     numero++;

//     document.write(numero)
// }

//SENTENCIA DO WHILE

// let numero = 0;

// do {

//     numero++;

//     document.write(numero)
// }

// while (numero <=6)

//SENTENCIA BREAK

// while(numero < 100) {
//     numero++;
//     document.write(numero);
//     if (numero == 10) {
//         break;
//     }
// }
// document.write("fin")

//SENTENCIA FOR: Aca se muestra del 0 al 5

// for (let i = 0; i < 6; i++) {

//     document.write(i + "<br>")
// }

//OTRO EJEMPLO: Aca solamente se muestra el 6

// for (let i = 6; i >= 6; i--) {

//     document.write(i + "<br>")
// }

// //OTRO EJEMPLO: Aca se muestra del 6 al 0
// for (let i = 6; i >= 6; i--) {

//     document.write(i + "<br>")
// }

//OTRO EJEMPLO: en este caso se muestra hasta el numero 12

// for (let i = 0; i < 20; i++) {

//     document.write(i + "<br>");
//     if (i == 12){
//         break;
//     }
// }

//SENTENCIA CONTINUE

//Ejemplo: en este caso muestra del 0 al 20 y quiero saltarme el 12

// for (let i = 0; i < 20; i++) {

//     if (i == 12) {
//         continue;
//     }
//     document.write(i + "<br>")
// }

// //OTRO EJEMPLO en este caso es del 0 al 5 y se salta el 3

// for (let i = 0; i <= 5; i++) {

//     if(i ==3) {
//         continue;
//     }

//     document.write(i + "<br>")
// }

//SENTENCIA FOR IN Y FOR OF

// let animales = ["gato", "perro", "tiranosaurio rex"];

// animales.edad = 20; //En este caso mostrara solamente la edad
// //El for in agarra 1 por 1
// for (animal in animales){
//     document.write(animales[animal] + "<br>");
// }

// document.write("<br>");


// //El for of agarra todos los campos de los animales
// for (animal of animales) {
//     document.write(animal + "<br>")
// }

// //OTRO EJEMPLO

// let animales = ["gato", "perro", "tiranosaurio rex"];

// document.write(animales[0]) //Si cambio el numero, si coloco el numero 0 me sale "gato" si coloco el numero 1 me va a salir "perro", si coloco el numero 2 me va a salir "tiranosaurio rex"

// document.write(animales.edad)//En este caso me va a mostrar el numero 20

//OTRO EJEMPLO

// array1 = ["maria", "josefa", "roberta"];
// array2 = ["pedro","marcelo",array1];

// for (let array in array2) {
//     if(array == 2) {
//         for (let array of array1){
//             document.write(array + "<br>");
//         }
//     } else {
//         document.write(array2[array] + "<br>");
//     }
// }

//SENTENCIA LABEL

// array1 = ["maría","josefa","roberta"];
// array2 = ["pedro","marcelo",array1, "josefina"];

// //forRancio es el label, Sirve principalmente para:

// Salir de bucles anidados (break con label)
// Saltar a la siguiente iteración de un bucle externo (continue con label)
// Esto es útil cuando tienes bucles dentro de otros bucles y quieres romper o continuar un bucle más externo, no solo el más cercano.

// forRancio: 
// for (let array in array2) {
//     if (array == 2) {
//         for (let array of array1) {
//             document.write(array + "<br>");
//             break forRancio;

//         }
//     } else {
//         document.write(array2[array] + "<br>");
//     }
// }

//OTRO EJEMPLO
//*Sin la sentencia Label muestra los siguientes datos

// pedro
// marcelo
// josefa
// Roberta
// josefina

// *Con la sentencia Label muestra los siguientes datos

// pedro
// marcelo
// josefina

// array1 = ["maría","josefa","roberta"];
// array2 = ["pedro","marcelo",array1,"josefina"];

// forRancio:
// for (let array in array2) {
//     if (array == 2) {
//         for (let array of array1){

//             if (array == "maría") {
//                 continue forRancio;
//             }
            
//             document.write(array + "<br>");
//         }

//     } else {
//         document.write(array2[array] + "<br>");
//     }
// }

//FUNCIONES

//Ejemplo

// respuesta = prompt ("!Hola Javi! ¿Como fue tu día?");
// if (respuesta == "bien") {
//     alert ("me alegro")
// } else {
//     alert ("una pena")
// }

// //para optimizar esta funcion y sea mas facil hacerla, hacemos lo siguiente

// function saludar (){

// repuesta = prompt ("¡Hola Javi! ¿Como fue tu día?");
// if (respuesta == "bien") {
//     alert ("me alegro")
// } else {
//     alert("una pena")
// }


// }

// saludar ()

//RETURN

// function saludar () {
//     alert ("hola");
//     return "la funcion se ejecutó correctamente"
// }

// let saludo = saludar();

// document.write(saludo)

//PARAMETROS

//Este es un ejemplo de entendimiento, el ejercicio de parametro es el que esta en el OTRO EJEMPLO

// let num1 = 32;
// let num2 = 12;

// function suma(){
//     let res = num1 + num2;
//     document.write(res);
// }

// suma();

// //OTRO EJEMPLO

// function suma(num1, num2) {
//     let res = num1 + num2;
//     document.write(res);
//     document.write("<br>");
// }

// suma(12,32);

// suma(22,55);

//OTRO EJEMPLO

// function (num1, num2) {
//     document.write(num1);
// }
// suma(20);

//OTRO EJEMPLO

// function suma(num1,num2){
//     let res = num1 + num2;
//     return res;
// }

// let resultado = suma(20,25);

// document.write(resultado); 

//OTRO EJEMPLO

// function saludar(nombre){
// let frase = '¡Hola ${nombre}! ¿Como estas?';
// document.write(frase)
// }

// saludar("pedro")

//FUNCIONES FLECHA

// const saludar = function(nombre){
//     let frase = '¡Hola ${nombre}! ¿Como estas?';
//     document.write(frase)
// }

// saludar("pedro")

//OTRO EJEMPLO

// let frase = '¡Hola ${nombre}! ¿Como estas?';

// function saludar(nombre) {
//     document.write(frase);
// }

// const saludar = function(nombre){
//     document.write(frase);
// }

// const saludar = nombre => document.write(frase);


// saludar("pedro")

//OTRO EJEMPLO

// let frase = '¡Hola ${nombre}! ¿Como estas?';

// const saludar = (nombre)=> {
//     document.write("Hola como estas?" + nombre);
// }

// saludar ("pedro")



// FOREACH

//EJERCICIO

//Un joven muy afortunado logró ganar el primer premio de la lotería... exacto, estamos hablando del pobre al que cofla le dió una mano, este pobre decide hacer una fiesta para festejar que salió de la pobreza con este millonario, el compró una máquina que deja pasar solamente a los amyores de edad, estre otras cosas...

//- Dejar pasar solo a los mayores de edad
//- La primer persona que entre despues de las 2 AM, no paga.

// let free = false;

// const validarCliente = (time) => {

//     let edad = promt("¿Cual es tu edad?");
//     if (edad > 18) {

//         if(time >=  2 && time < 7 && free == false) {
//             alert ("podes pasar gratis por que eres la primera persona despues de las 2 AM");
//             free = true; 
//             //Tambien se podria colocar en esta linea if(time >= 2 && time < 7 !free) y funcionaria igual.
//         } else {
//             alert ('son las ${time}:00 Horas podes pasar y tenes que pagar la entrada');
//         }
//         } else {
//             alert ("Eres menor de edad por ende no vas a pasar");
//         }
        
// }

// validarCliente(23);
// validarCliente(24);
// validarCliente(0.2);
// validarCliente(0.6);
// validarCliente(1);
// validarCliente(2);
// validarCliente(2.4);
// validarCliente(3);

//OTRO EJEMPLO

//Crear un mini-sistema que nos permita registrar los alumnos que estan presentes (P) y ausentes (A) en clase.
//Pasados los 30 dias mostrar la situación final de todos los alumnos (Numero todal de presentes y ausentes).
//Se puede tener un maximod e 10% de ausencias por semnestre, si se tienen mas aclarar que está reporbado.

// let cantidad = promt ("¿Cuantos alumnos son?");
// let alumnosTotales = [];

// for (i = 0; i < cantidad; i++) {
//     alumnosTotales[i] = [promt("Nombre del alumno" + (i+1)),0];
// }

// const tomarAsistencia = (nombre,p) => {
//     let presencia = promt(nombre);
//     if (presencia == "p" || presencia == "P"){
//         alumnosTotales[p][1]++;
//     }
// }

// for (i = 0; i < 30; i++) {
//     for (alumno in alumnosTotales) {
//         tomarAsistencia(alumnosTotales[alumno][0],alumno);
//     }
// }

// for (alumno in alumnosTotales) {
//     let resultado = '${alumnosTotales[alumno][0]}:<br> ________ Presentes: <b>${alumnosTotales[alumno][1]}</b> <br> _______Ausencias: <b> ${30 - alumnosTotales[alumno] [1]}</b>';
//     if (30 - alumnosTotales[alumno][1] > 18 ) {
//         resultado == "<b style='color=red'>REPROBADO POR INASISTENCIAS </b><br>";
//     } else {
//         resultado == "<br><br>"
//     }
//     document.write(resultado);
// }

//OTRO EJEMPLO

//Crear una calculadora que nos simplifique el trabajo

// const sumar = (num1, num2)=> {
//     return parseInt(num1) + parseInt(num2);
// }

// const restar = (num1, num2)=> {
//     return parseInt(num1) - parseInt(num2);
// }

// const dividir = (num1, num2)=> {
//     return parseInt(num1) / parseInt(num2);
// }

// const multiplicar = (num1, num2)=> {
//     return parseInt(num1) * parseInt(num2);
// }

// alert("¿Qué operación deseas realizar?");
// operacion = promt("1: suma, 2: resta, 3: división 4:multiplicación");

// if (operacion == 1) {
//     let num1 = promt("primer número para sumar");
//     let num2 = promt("primer número para sumar");
//     resultado = sumar (numero1,numero2)
//     alert('tu resultado es ${resultado}');
// }
// else if (operacion == 2) {
//     let numero1 = promt("primer número para restar");
//     let numero2 = promt("segundo número para restar");
//     resultado = restar (numero1,numero2)
//     alert('tu resultado es ${resultado}');
// }
// else if (operacion == 3) {
//     let numero1 = promt("primer número para dividir");
//     let numero2 = promt("segundo número para dividir");
//     resultado = dividir(numero1,numero2)
//     alert('tu resultado es ${resultado}');
// }
// else if (operacion == 4) {
//     let numero1 = promt("primer número para multiplicar");
//     let numero2 = promt("segundo número para multiplicar");
//     resultado = multiplicar (numero1,numero2)
//     alert('tu resultado es ${resultado}');
// }
// else {
//     alert("no se ha encontrado la operación")
// }


//CAPITULO 3 PROGRAMACIÓN ORIENTADA A OBJETOS (POO)
//Conceptos básicos de Programación Orientada a Objetos (POO)

//EJERCICIO

// class animal {
//     constructor(especie,edad,color){
//         this.especie = especie;
//         this.edad = edad;
//         this.color = color
//         this.informacion = 'Soy &{this.especie}, tengo ${this.edad} años y soy de color ${this.color}';
//     }
// }


// let perro = new animal("perro", 5, "marron");
// let gato = new animal("gato", 5, "negro");
// let pajaro = new animal("pajaro", 5, "verde");



// document.write(perro.info + "<br>")
// document.write(gato.info + "<br>")
// document.write(pajaro.info + "<br>")

// console.log(perro)

//OTRO EJEMPLO

// class animal {
//     constructor(especie,edad,color){
//         this.especie = especie;
//         this.edad = edad;
//         this.color = color
//         this.informacion = 'Soy &{this.especie}, tengo ${this.edad} años y soy de color ${this.color}';
//     }
//     verInfo = (){
//         document.write(this.info + "<br>")
    
//     }
// }


// let perro = new animal("perro", 5, "marron");
// let gato = new animal("gato", 5, "negro");
// let pajaro = new animal("pajaro", 5, "verde");

// perro.verInfo();
// gato.verInfo();
// pajaro.verInfo();


//Caracteristicas de la Programación Orientada a Objetos (POO)
//Abstracción

//Modularidad

//Encapsulamiento

//Polimorfismo

//Otros coceptos de la Programación Orientada a Objetos (POO)

//Herencia

// class animal {
//     constructor(especie,edad,color) {
//         this.especie = especie;
//         this.edad = edad;
//         this.color
//         this.info = 'Soy ${this.especie}, tengo ${this.edad} años y soy de color ${this.color}';
//     }
//     verInfo() {
//         document.write(this.info + "<br>")
//     }
// }

// class Perro extends Animal {
//     constructor(especie,edad,color,raza){
//         super(especie,edad,color);
//         this.raza = raza;
//     }
//     ladrar(){
//         alert("¡wao!")
//     }
// }

// let perro = new Perro ("perro", 5, "marrón", "doberman");
// let gato = new Animal ("gato", 2, "negro");
// let pajaro = new Animal ("pajaro", 1, "verde");


// Perro.ladrar();
// gato.ladrar();
// pajaro.ladrar();


//Metodos estáticos



//Metodos Accesores (Getters, Setters) 
//Getter: Obtener un valor. 
//Setter:Son para modificarlo o definirlo.

//En la mayoría de los lenguajes, los getters y setters se utilizan para acceder a propiedades privadas o en caso de javascript, a datos encapsulados

// class animal {
//     constructor(especie,edad,color) {
//         this.especie = especie;
//         this.edad = edad;
//         this.color
//         this.info = 'Soy ${this.especie}, tengo ${this.edad} años y soy de color ${this.color}';
//     }
//     verInfo() {
//         document.write(this.info + "<br>")
//     }
// }

// class Perro extends Animal {
//     constructor(especie,edad,color,raza){
//         super(especie,edad,color);
//         this.raza = null;
//     }
//     //De esta forma podemos modificarlo
//     set setRaza(newName){
//         this.raza = newName;
//     }
//     //De esta forma tenemos un valor
//     get getRaza(){
//         return this.raza;
//     }
// }

// const perro = new Perro ("perro", 5, "marrón", "doberman");
// const gato = new Animal ("gato", 2, "negro");
// const pajaro = new Animal ("pajaro", 1, "verde");

// perro.setRaza = "Pedro";
// document.write(perro.raza)


//EJERCICIO

//Cofla entró a una tienda que vende celulares por que le pareció bastante bueno comprarse un nuevo celular. De todos los modelos que hay disponibles en esa tienda, a Cofla le llamaron la atencion 3 telefonos especificamente, El problema es que ningun vendedor sabe nada al respecto entonces no pueden recomendarle adsolutamente nada..., Pero claro: El antes de comprar esos celulares quiere ver las cualidades y comportamientos de cada uno para poder comprarlos, ahí entramos nosotros.

//CREAR SOLUCIONES

//- Crear un sistema para mostrarle a cofla las particularidades de los 3 celulares.
//- Cada celular debe tener color, peso, resolución de pantalla, resolución de camara y memoria ram.
//- Cada celular debe poder prender, reiniciar, apagar, tomar fotos y grabar.

// class Celular {
//     constructor(color,peso,tamaño,rdp,rdc,ram){
//         this.color = color;
//         this.peso = peso;
//         this.tamaño= tamaño;
//         this.resolucionDeCamara = rdc;
//         this.memoriaRam = ram;
//         this.encendido = false;
//     }
//     presionarBotonEncendido(){
//         if (this.encendido == false) {
//             alert ("celular prendido");
//             this.encendido = true;
//         }else {
//             alert ("celular apagado")
//             this.encendido = false; 
//         }
//     }
//     reiniciar () {
//         if (this.encendido == true) {
//             alert("reiniciando celular");
//         } else {
//             alert("el celular está apagado")
//         }
//     }
//         tomarFotos(){
//             alert ('foto tomada en una resolución de: ${this.resolucionDeCamara} ')
//         }
//         grabarVideo(){
//             alert('grabando video en ${this.resolucionDeCamara}')
//         }
//         mobileInfo(){
//             return 'Color: <b>$this.color</b><br> Peso: <b>$this.peso</b><br> Tamaño: <b>$this.tamaño</b><br> Resolución de Video: <b>$this.resolucionDeVideo</b><br> Memoria Ram:<b>$this.memoriaRam</b><br>';
//         }
//     }

    
// celular1 = new celular("rojo", "150g", "5'", "hd", "1GB");
// celular2 = new celular("negro", "155g", "5.4'", "full hd", "2GB");
// celular3 = new celular("blanco", "146g", "5.9'", "full hd", "2GB");

// document.write('${celular1.mobileInfo()}<br> ${celular2.mobileInfo()}<br> ${celular3.mobileInfo()}<br>');

//esto que esta aca abajo ya no nos sirve para este ejercicio
// celular1.presionarBotonEncendido();
// celular1.tomarFoto();
// celular1.grabarVideo();
// celular1.reiniciar();
// celular1.presionarBotonencendido();

//Otro ejercicio de COFLA
//Para que este segundo ejercicio funcione tengo que descomentar el ejercicio de arriba para que pueda hacer la herencia.
///-Implementar todas estas cualidades en los celulares de alta gama


// class Celular {
//     constructor(color,peso,tamaño,rdp,rdc,ram){
//         this.color = color;
//         this.peso = peso;
//         this.tamaño= tamaño;
//         this.resolucionDeCamara = rdc;
//         this.memoriaRam = ram;
//         this.encendido = false;
//     }
//     presionarBotonEncendido(){
//         if (this.encendido == false) {
//             alert ("celular prendido");
//             this.encendido = true;
//         }else {
//             alert ("celular apagado")
//             this.encendido = false; 
//         }
//     }
//     reiniciar () {
//         if (this.encendido == true) {
//             alert("reiniciando celular");
//         } else {
//             alert("el celular está apagado")
//         }
//     }
//         tomarFotos(){
//             alert ('foto tomada en una resolución de: ${this.resolucionDeCamara} ')
//         }
//         grabarVideo(){
//             alert('grabando video en ${this.resolucionDeCamara}')
//         }
//         mobileInfo(){
//             return 'Color: <b>$this.color</b><br> Peso: <b>$this.peso</b><br> Tamaño: <b>$this.tamaño</b><br> Resolución de Video: <b>$this.resolucionDeCamara</b><br> Memoria Ram:<b>$this.memoriaRam</b><br>';
//         }
//     }

//     class CelularAltaGama extends Celular {
//         constructor(color,peso,tamaño,rdc,ram,rdce){
//             super(color,peso,tamaño,rdc,ram);
//             this.resolucionDeCamaraExtra = rdce;
//         }
//         grabarVideoLento(){
//             alert("estas grabando en camara lenta");
//         }
//         reconocimientoFacial() {
//             alert("vamos a iniciar un reconocimiento facial")
//         }
//         infoAltaGama() {
//         return this.mobileInfo() + 'Resolución de Camara Extra: ${this.resolucionCamaraExtra}'
//         }
//     }

//     celular1 =  new CelularAltaGama("rojo","130g", "5.2", "4k", "3GB", "full hd" );
//     celular2 =  new CelularAltaGama("negro","142g", "6", "4k", "4GB", "hd" );

//     document.write('${celular1.infoAltaGama()}<br><br> ${celular2.infoAltaGama()}<br>');

// celular1 = new celular("rojo", "150g", "5'", "hd", "1GB");
// celular2 = new celular("negro", "155g", "5.4'", "full hd", "2GB");
// celular3 = new celular("blanco", "146g", "5.9'", "full hd", "2GB");


//OTRO EJERCICIO
//Cofla ya tiene su nuevo celular y ahora está mirando las aplicaciones de la Play Store ya que quiere jguar juegos que sean muy populares, que tengan buena puntuación y que pesen poco, pero las 7 apps que llamaron su atención son un tanto similares y que sabe que si se descarga todas, probablemente juegue con todas, pero él se va a descargar solo 2 para tener perdidas innecesarias de tiempo ugando juegos con su celular, pero el problema viene cuando no puede decidirse cual de todas estas aplicaciones es la que va a descargar. 

//CREAR SOLUCIONES
//- Crear un sistema que ayude a cofla a decidirse cual app descargar.
//- La información de los instaladores debe contener la cantidad de descargas, la puntialidad y el peso.
//- Las Apps se deben poder instalar, abir, cerar y desinstalar.

// class App{
//     constructor(descargas,puntuacion,peso){
//         this.descargas = descargas;
//         this.puntuacion = puntuacion;
//         this.peso = peso;
//         this.iniciada = false;
//         thiis.instalada = false;
//     }
    
//     instalar(){
//         if(this.instalada == false){
//             this.instalada = true;
//             if (this.instalada == true)
//             alert("app instalada correctamente")
//         }
//     }
//     desinstalar(){
//         if(this.desinstalar == true) {
//             this.desinstalar = false;
//             alert("app desinstalada correctamente")
//         }
//     }
//     abrir(){
//         if(this.iniciado == false && this.instalada == true){
//             this.iniciada = true;
//             alert("app iniciada");
//         }
//     }
//     cerrar(){
//         if(this.iniciada == true && this.instalada == true){
//             this.iniciada = false;
//             alert("app cerrada");
//         }
//     }

//     appInfo(){
//         return 'Descargas: <b>$this.descargas</b><br> Puntuacion: <b>$this.puntuacion</b><br> Peso:<b>this.peso</b><br>'
//     }
// }

// app = new App("16.000", "5 estrellas", "900mb");
// app2 = new App("1.000", "4 estrellas", "400mb");
// app3 = new App("6.000", "4.5 estrellas", "100mb");
// app4 = new App("23.000", "4.8 estrellas", "1gb");
// app5 = new App("900", "5 estrellas", "250");
// app6 = new App("17", "3.7 estrellas", "522mb");
// app7 = new App("42.981", "2.9 estrellas", "723mb");

// app.appInfo()
// app2.appInfo()
// app3.appInfo()
// app4.appInfo()
// app5.appInfo()
// app6.appInfo()
// app7.appInfo()

// document.write('${app.appInfo()} <br> ${app2.appInfo()} <br> ${app3.appInfo()} <br> ${app4.appInfo()} <br> ${app5.appInfo()} <br> ${app6.appInfo()} <br> ${app7.appInfo()} <br>');


//CAPITULO 4

//Metodos de Cadenas

//- concat() - junta dos o mas cadenas y retorna una nueva

//- startsWith()- si una cadena comienza con los caracteres de otra cadena, devuelve true, sino devuelve false.

//- endsWith() - si una cadena termina con los caracteres de otra cadena, devuelve true, sino devuelve false.

//- includes() - si una cadena puede encontrarse dentro de otra cedena, devuelve true, sino devuelve false.

//- indexOF() - devuelve el indice del primer caracter de la cadena, si no existe devuelve -1

//- lastIndexOF() - devuelve el ultimo indice del primer caracter de la cadena, si no existe, devuelve -1

//- padStart() [propuesta de Estandar] - Rellenar cadena al principio con los caracteres deseados.

//- padEnd() [propuesta de ECMA] - Rellenar cadena al final con los caracteres edeseados.

//- repeat() - Devuelve la misma cadena pero repetida la cantidad que le indiquemos

//-split() - Divide la cadena como le pidamos

//- substring() - Nos retorna un pedazo de la cena que seleccionamos

//- toLowerCase() - Convierte una cadena minúcula

//- toUpperCase() -Convierte una cadena a mayúcula

//- toString() - método devuelve una cadena que representa al especificado

//- trim() - elimina los espacios en blanco al principio y a final de una cadena

//- trimEnd() - elimina los espacios en blanco al final de una cadena

//- trimStart() - elimina los espacios en balnco al comienzo de una cadena

// valueOF() - retorna el valor primitivo de un objeto string

//EJERCICIO

//CONCAT

//- añade otras cadenas, en lo que dice cadena de prueba y en lo que dice hola, pues el hola lo junta a cadena de prueba y se muestra en pantalla como: "cadena de prueba hola"

// let cadena = "cadena de prueba"

// resultado = cadena.concat(" hola")

// document.write(resultado)

//OTRO EJERCICIO DE CONCAT
// En este caso en la pantalla de muestra: "cadena de prueba cadena 2"

// let cadena = "cadena de prueba"
// let cadena2 = " cadena 2"

// resultado = cadena.concat(cadena2);

// document.write(resultado);

//OTRO EJERCICIO DE CONCAT
// let cadena = new String("cadena de prueba")
// let cadena2 = " cadena 2"

// resultado = cadena.concat(cadena2);

// document.write(resultado);

//STARTSWITH
// mostrara true, si la cadena comienza con "cadena de prueba" y false si no es asi, tiene que ser igual a lo que ponga, ejemplo, si coloco "perro acostado" y abajo coloco al principio "perro" me saldra true, y por que solo funcionara con lo primero que escriba.

// let cadena = "cadena de prueba";
// let cadena2 = "cadena";
// resultado  = cadena.startsWith("cadena2");
// document.write(resultado);

//ENDSWITH
//Lo mismo pasa con esta pero en esta, pero tengo que colocar lo ultimo que coloque al final, ejempo: "perro come" y abajo tengo que colocar "come" si coloco esto me saldra true, y si coloco otra cosa no funcionara saldra false

// let cadena = "sigo a javi en instagram";
// let cadena2 = "instagram";
// resultado = cadena.startsWith(cadena2);

// document.write(resultado); 

//INCLUDES
//El includes busca cadenas, en este caso puedes colocar cualquier parte del texto, ejemplo: "hola buenas tardes, ¿Como estan?" y abajo coloco cualquier parte de este primer texto, me saldra true, y si coloco otra cosa que no sea del texto, como un espacio o otra cosa, me saldra false

// let cadena = "hola como estas";
// let cadena2 = "como";
// resultado = cadena.includes(cadena2);
// document.write(resultado);

//INDEXOF
// En este caso me dira el indice del primer caracter de la cadena, si no existe, devuelve -1, ejemplo "hola como estas" y abajo coloco la letra "c" me mostrara el numeoro 5, dependiendo de la letra que busque relacionada con el texto, me arrojara un numero diferente, y si coloco algo q no tenga nada que ver con el texto, me saldra -1.

// let cadena = "hola como estas";
// let cadena2 = "";
// resultado = cadena.indexOf(cadena2);
// document.write(cadena[5]); //Esto me mostrara la letra "c" que es la que busque en el texto, si coloco otra letra, me mostrara esa letra, ejemplo: si coloco la letra "h" me mostrara la letra "h" y asi sucesivamente

//LASTINDEXOF
// Es lo mismo pero con la ultima letra, en este caso si coloco la letra "a" me mostrara el numero 12, que es el ultimo indice de la letra "a" en el texto, y si coloco una letra que no tenga nada que ver con el texto, me saldra -1

// let cadena = "pedro es una persona muy buena y inteligente";
// let cadena2 = "";
// resultado = cadena.lastIndexOf(cadena2);
// document.write(cadena[42] + cadena[43]); // Esto me muestra "te"

//PADSTART

// let cadena = "abc";
// let cadena2 = "";

// resultado = cadena.padStart(6, "a");
// document.write(resultado); // Esto me mostrara "aaabc", si coloco otro numero, por ejemplo 10, me mostrara "aaaaaaaabc", y si coloco un numero menor a 3, me mostrara "abc" porque no hay nada que rellenar.

//PADEND

// let cadena = "abc";
// let cadena2 = "";

// resultado = cadena.padendt(6, "a");
// document.write(resultado); // Esto me mostrara "abcaaa", si coloco otro numero, por ejemplo 10, me mostrara "abcaaaaaa", y si coloco un numero menor a 3, me mostrara "abc" porque no hay nada que rellenar.

//REPEAT

// let cadena = "123 ";
// let cadena2 = "";
// resultado = cadena.repeat(2);
// document.write(resultado); // Esto me mostrara "123 123", si coloco otro numero, por ejemplo 10, me mostrara "123 123 123 123 123 123 123 123", y si coloco un numero menor a 2, me mostrara "123" porque no hay nada que repetir.

//SPLIT

// let cadena = "hola, como, estas";
// resultado = cadena.split(",");
// document.write(resultado); // Esto me mostrara ["hola", "como", "estas"], si coloco otro caracter, por ejemplo "-", me mostrara ["hola, como, estas"] porque no hay nada que dividir, y si coloco un espacio, me mostrara ["hola,", "como,", "estas"] porque el espacio es un caracter.

//si cambio el document.write, y lo coloco asi document.write(resultado[0]); me mostrara "hola" porque es el primer elemento del array 

//si coloco document.write(resultado[1]);
// me mostrara "como" porque es el segundo elemento del array 

//y si coloco document.write(resultado[2]);
// me mostrara "estas" porque es el tercer elemento del array.

//Esto funcionara como si fuera un array.

//OTRO EJEMPLO

// let cadena = "Hola como estas";
// resultado = cadena.split("como");
// document.write(resultado); // Esto me mostrara en pantalla Hola ,  estas

//SUBSTRING

// let cadena = "ABCDEFG";
// resultado = cadena.substring("0,2");
// document.write(resultado); // Esto me mostrara "AB", si coloco otro numero, por ejemplo 3, me mostrara "ABC", y si coloco un numero mayor a 7, me mostrara "ABCDEFG" porque no hay nada que cortar.

//OTRO EJEMPLO
// let cadena = "ABCDEFG";
// resultado = cadena.substring("2, 3");
// document.write(resultado); // Esto me mostrara "C", si coloco otro numero, por ejemplo 4, me mostrara "CD", y si coloco un numero mayor a 7, me mostrara "ABCDEFG" porque no hay nada que cortar.

//TOLOWERCASE
//Este metodo convierte una cadena a minúscula, en este caso me mostrara "abcdefg", si coloco otra cadena, por ejemplo "Hola Mundo", me mostrara "hola mundo", y si coloco un numero, me mostrara el numero en minuscula.

// let cadena = "ABCDEFG";
// resultado = cadena.toLowerCase();
// document.write(resultado); // Esto me mostrara "abcdefg"

//TOUPPERCASE
// let cadena = "abcdefg";
// resultado = cadena.toUpperCase();
// document.write(resultado); // Esto me mostrara "ABCDEFG"


//TOSTRING 
// let cadena = 50;
// let resultado = cadena;
// document.write(resultado * 2) // Esto me mostrara 100

//Otro ejemplo
// let cadena = 50;
// let resultado = cadena.toString();
// document.write(2 + resultado); // Esto me mostrara 250, porque al ser un string, el 2 se concatena con el 50 y me da 250

//Otro ejemplo
// let cadena= 50;
// let resultado = cadena.toString();
// document.write(2 + 50); //Esto me mostrara 52, porque al ser un numero, el 2 se suma con el 50 y me da 52

//Otro ejemplo
// let cadena = ["pedro", "matías"];
// let resultado = cadena.toString();
// document.write(resultado[0]); // Esto me mostrara "p", porque es el primer elemento del array convertido a string, si coloco resultado[1] me mostrara "m" porque es el segundo elemento del array convertido a string


//TRIM

//Ejercicio verdadero de trim

// let cadena = "  pedro  ";
// let resultado = cadena.trim();
// document.write(resultado); // Esto me mostrara "pedro", porque elimina los espacios en blanco al principio y al final de la cadena

//Otro ejemplo de TRIM
// let cadena = "  pedro  ";
// let resultado = cadena.trim();
// document.write(cadena.length); // Esto me mostrara 8, porque cuenta los espacios en blanco al principio y al final de la cadena

//Otro ejemplo de TRIM
// let cadena = "  pedro  ";
// let resultado = cadena.trim();
// document.write(resultado.length); // Esto mostrara 6 porque elimina los espacios en blanco al principio y al final de la cadena, y solo cuenta los caracteres de la palabra "pedro"

//Otro ejemplo
// let cadena = "  pedro  ";
// let resultado = cadena;
// document.write(resultado); // Esto me mostrara "pedro", porque elimina los espacios en blanco al principio y al final de la cadena

//Otro ejemplo
// let cadena = "  pedro  ";
// let resultado = cadena;
// document.write(resultado.length); // Esto me mostrara 8, porque cuenta los espacios en blanco al principio y al final de la cadena

//pero si le quiero los espacios en blanco al principio y al final de la cadena, esto me muestra el numeor de caracteres que tiene "pedro" que es 6

//TRIMEND

// let cadena = "  pedro  ";
// let resultado = cadena.trimEnd();
// document.write(resultado); // Esto me mostrara "  pedro", porque elimina los espacios en blanco al final de la cadena, pero deja los espacios en blanco al principio de la cadena y la cantidad de caracteres son 6

//TRIMSTART
// let cadena = "  pedro  ";
// let resultado = cadena.trimStart(); 
// document.write(resultado); // Esto me mostrara "pedro  ", porque elimina los espacios en blanco al principio de la cadena, pero deja los espacios en blanco al final de la cadena y la cantiddad de caracteres son 6

//METODOS DE ARRAYS

//POP: Elimina el último elemento de un array y lo devuelve.

// let nombres = ["pedro", "maria", "jorge"];
// let resultado = nombres.pop()
// document.write(resultado); // Esto me mostrara jorge, por que saca el ultimo elemento del array.

//Otro ejemplo

// let nombres = ["pedro", "maria", "jorge"];
// document.write(nombres + "<br>")
// let reusltado = nombres.pop()

// document.write(resultado + "<br>");

// document.write(nombres)

// Esto me mostrara asi, justo en este orden
//pedro,maria,jorge
//pedro
//pedro,maria
//Elimino a jorge

//let nombres = ["pedro", "maria", "jorge"];

// document.write("Array Original: <b>" +nombres + "</b><br>")
// let resultado = nombres.pop()

// document.write("Elemento removido: <b style= 'color:red'>" + resultado + "</b><br>");

// document.write("Resultado: <b>" + nombres + "</b>")

// Esto me mostrara en la pantalla asi:
//Array Original: pedro,maria,jorge
// Elemento removido: pedro
// Resultado: maria,jorge

//SHIFT: Elimina el primer elemento de un array y lo devuelve.

// let nombre = ["pedro", "maria", "jorge"];

// document.write(nombres + "<br>")

// let resultado = nombres.shift()

// document.write(resultado + "<br>");

// document.write(nombres)

// Esto me mostrara asi, justo en este orden
//pedro,maria,jorge
//pedro //Este es el que elimino
//maria,jorge

//Otro ejemplo

// let nombres = ["pedro", "maria", "jorge"];

// document.write("Array Original: <b>" +nombres + "</b><br>")
// let resultado = nombres.shift()

// document.write("Elemento removido: <b style= 'color:red'>" + resultado + "</b><br>");

// document.write("Resultado: <b>" + nombres + "</b>")

// Esto me mostrara en la pantalla asi:
//Array Original: pedro,maria,jorge
// Elemento removido: pedro
// Resultado: maria,jorge

//PUSH: Agrega un elemento al array al final de la lista.

// let nombres = ["pedro", "maria", "jorge"];

// document.write(nombres + "<br>");

// let resultado = nombres.push("juancito");

// document.write(resultado); 
// Esto me mostrara pedro,maria,jorge y luego me mostrara 4, por que agrego un elemento al final del array y ahora el array tiene 4 elementos.

//Otro ejemplo

// let nombres = ["pedro", "maria", "jorge"];

// document.write(nombres + "<br>");

// let resultado = nombres.push("juancito", "robert");

// document.write(nombres)

// Esto me mostrara en la pantalla asi:
//pedro,maria,jorge
//pedro,maria,jorge,juancito,robert

// let nombres = ["pedro", "maria", "jorge"];

// document.write(nombres + "<br>");

// let resultado = nombres.push("juancito", "robert");

// document.write(resultado)// Y si hago lo mismo y le cambio el doment.write(nombres) por document.write(resultado) me mostrara esto:
//pedro,maria,jorge
//5

//Y si se elimina robert en la linea 1444, me mostrara esto:
//pedro,maria,jorge
//4

//REVERSE: Invierte el orden de los elementos de un array.

// let numeros = ["1","2","3","4","5"];

// document.write(numeros + "<br>");

// let resultado = numeros.reverse();

// document.write(resultado)

// Esto me mostrara en la pantalla asi:
//1,2,3,4,5
//5,4,3,2,1


//UNSHIFT: Agrega uno o mas elementos al inicio del array, y de

// let numeros = ["1","2","3","4","5"];

// document.write(numeros + "<br>");

// numeros.unshift(1,3)

// document.write(numeros);

// Esto me mostrara en la pantalla asi:

//1,2,3,4,5
//1,3,1,2,3,4,5

//Otro ejemplo

// let numeros = ["1","2","3","4","5"];

// document.write(numeros + "<br>");

// numeros.unshift(0)

// document.write(numeros);

// Esto me mostrara en la pantalla asi:
//1,2,3,4,5
//0,1,2,3,4,5

//Otro ejemplo

// let numeros = ["1","2","3","4","5"];

// document.write(numeros + "<br>");

// numeros.unshift(0,1,2)

// document.write(numeros);

// Esto me mostrara en la pantalla asi:
//3,4,5
//0,1,2,1,2,3,4,5

//NOTA: push(): es el opuesto a pop()
//NOTA: unshift(): es el opuesto a shift()

//SORT: Ordena los elementos de un arreglo (array) localmente devuelve el arreglo ordenado.

// let numeros = [1,5,2,4,7,3,5];

// document.write(numeros + "<br>");

// numeros.sort();

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//1,5,2,4,7,3,5
//1,2,3,4,5,5,7

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.sort();

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,bobo,dedo,manzana,pedro

//SPLICE(): Cambia el contenido de un array eliminando elementos existentes y/o agregando nuevos elementos.

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.splice(1,3);

// document.write(numeros)

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,bobo

//Otro ejemplo

// let numeros = ["abecedeario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.splice(1,3,"roberto")

// document.write(numeros);


//Esto me mostrara en la pantalla asi:
//abecedeario,manzana,pedro,dedo,bobo
//abecedeario,roberto,bobo

//Otro ejemplo

// let numeros = ["abecedeario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.splice(1,3,"roberto", "maximo")

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//abecedeario,manzana,pedro,dedo,bobo
//abecedeario,roberto,maximo,bobo


//Otro ejemplo: En este caso es para agregar los nuevos al principio del array

// let numeros = ["abecedeario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.splice(0,0,"roberto", "maximo")

// document.write(numeros);


//Esto me mostrara en la pantalla asi:
//abecedeario,manzana,pedro,dedo,bobo
//roberto,maximo,abecedeario,manzana,pedro,dedo

//Otro ejemplo: En este caso es para agregar los nuevos al final del array

// let numeros = ["abecedeario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.splice(-1,0,"roberto", "gustavo","maximo")

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//abecedeario,manzana,pedro,dedo,bobo
//abecedeario,manzana,pedro,dedo,bobo,roberto,gustavo,maximo

//Otro ejemplo

// let numeros = ["abecedeario","manzana","pedro","dedo"];

// document.write(numeros + "<br>");

// numeros.splice(-1,1,"roberto", "gustavo","maximo","bobo")

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//abecedeario,manzana,pedro,dedo
//abecedeario,manzana,pedro,dedo,roberto,gustavo,maximo,bobo


//Otro ejemplo

// let numeros = ["abecedeario","manzana","pedro","dedo"];

// document.write(numeros + "<br>");

// numeros.splice("bobo",-1,0,"roberto", "gustavo","maximo","bobo")

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//abecedeario,manzana,pedro,dedo
//abecedeario,manzana,pedro,dedo,roberto,gustavo,maximo,bobo


//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// numeros.splice(3)

// document.write(numeros);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,manzana,pedro


//ACCESORES

//JOIN(): une todos los elementos de una matriz(u objeto similar) en una cadena y la devuelve.

// let numeros = ["abecedario","manzana","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.join();

// document.write(numeros);

//Esto lo que hace es convertir todo este array en una cadena de texto.
//Esto me mostrara en la pantalla asi:
//abecedario,manzana,dedo,bobo
//abecedario,manzana,dedo,bobo

//Como se comprueba asi:

// let numeros = ["abecedario","manzana","dedo","bobo"];

// document.write(numeros + "<br>");
// let resultado = numeros.join(" - ");

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,dedo,bobo
//abecedario - manzana - dedo - bobo

//Otro ejemplo

// let numeros = ["abecedario","manzana","dedo","bobo"];

// document.write(numeros + "<br>");
// let resultado = numeros.join("<br>elemento:");

// document.write("elemento:"+ resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,dedo,bobo
//elemento:abecedario
//elemento:manzana
//elemento:dedo
//elemento:bobo



//SLICE(): devuelve una parte del array dentro de un nuevo array empezando por inicio hata fin (fin no incluido).

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.slice(0,2);

// document.write(resultado);

//Solamente me va a mostar el orden de los arrays que le coloque en el resultado.
//Esto me mostrara en la pantalla asi: 
//abecedario,manzana,pedro,dedo,bobo
//abecedario,manzana

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.slice(0,4);

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,manzana,pedro,dedo

//Otro ejemplo


// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.slice(0,-1);

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,manzana,pedro,dedo

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.slice(0,-2);

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,manzana,pedro

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.slice(0,-3);

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//abecedario,manzana

//Metodos ya vistos en cadenas: toString(), indexOf(), lastIndexOF(), incluides()

//INCLUDES()

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.includes("pedro");

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//true

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// document.write(numeros + "<br>");

// let resultado = numeros.includes("pedaaaaaro");

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//false

//INDEXOF()

//let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

//document.write(numeros + "<br>");

//let resultado = numeros.indexOf("pedro");

//document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//2

//Otro ejemplo

//let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

//document.write(numeros + "<br>");

//let resultado = numeros.indexOf("ssss");

//document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,dedo,bobo
//-1


//De Repetición

//FILTER(): crea un nuevo array con todos los elementos que cumplan la condificon.

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// numeros.filter(numero => document.write(numero + "<br>"));

//Esto me mostrara en la pantalla asi:
//abecedario
//manzana
//pedro
//dedo
//bobo

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// numeros.filter((numero) =>{document.write(numero + "<br>")});

//Esto me mostrara en la pantalla asi:
//abecedario
//manzana
//pedro
//dedo
//bobo

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo"];

// numeros.filter(function(numero) {document.write(numero + "<br>")});

//Esto me mostrara en la pantalla asi:
//abecedario
//manzana
//pedro
//dedo
//bobo

//OTRO EJEMPLO FILTER

// let numeros = ["abecedario","manzana","pedro","dedo","bobo", "pedro"];

// resultado = numeros.filter(numero => numero.length > 4);

// document.write(resultado);

//Esto me mostrara en la pantalla asi:
//abecedario,manzana,pedro,pedro

//Otro ejemplo

// let numeros = ["abecedario","manzana","pedro","dedo","bobo", "pedro"];

// resultado = numeros.filter(numero => numero.length > 5);

// document.write(resultado);

// Esto me mostrara en la pantalla asi:
//abecedario,manzana

//forEach(): ejecuta la función indicada una vez por cada elemento del array.


// let numeros = ["abecedario","manzana","pedro","dedo","bobo", "pedro"];

// resultado = numeros.forEach(numero => numero.length > 5);

// document.write(resultado);

//Esto me mostrara en la pantalla asi: por que el forEach no devuelve nada.

//undefined



// Objeto Math - Básico

// METODOS

//SQRT(): Devuelve la raíz cuadrada positiva de un número.

// numero = Math.sqrt(25);

// document.write(numero); // Esto me mostrara 5, que es la raiz cuadrada de 25

//CBRT(): Devuelve la raíz cúbica de un número.

// numero = Math.cbrt(25);

// document.write(numero);
// Esto me mostrara 2.924017738212866, que es la raiz cubica de 25

//Otro ejemplo

// numero = Math.cbrt(27);

// document.write(numero);

// Esto me mostrara 3, que es la raiz cubica de 27

//MAX(): Devuelve el mayor de cero o más números.

// numero = Math.max(4,1,6,12,63,243,90);

// document.write(numero); // Esto me mostrara 243, que es el numero mayor

//MIN(): Devuelme el más pequeño de cero o más números.

// numero = Math.min(4,1,6,12,63,243,90);

// document.write(numero);
// Esto me mostrara 1, que es el numero menor

//RANDOM(): Devuelve un número pseudoaleatorio entre 0 y 1.

// numero = Math.random()

// document.write(numero); // Esto me mostrara un numero aleatorio entre 0 y 1

//Otro ejemplo

// numero = Math.random() * 10

// document.write(numero); // Esto me mostrara un numero aleatorio entre 0 y 10

//Otro ejemplo: Este ejercicio me suelta un numero bajo con un punto, entonces le tengo que colocar un if

// numero = Math.random() * 100;
// numero = numero.toString();
// num = numero[0] + numero[1];
// if(numero[1] == ".") {
//     num= numero[0];
// }

// document.write(num); // Esto me mostrara un numero aleatorio entre 0 y 100

//ROUND(): Devuelve la representación flotante de proxisión simple más cercana de un número.

// let numero = Math.random() * 100;
// numero = Math.round(numero);

// document.write(numero); // Esto me mostrara un numero aleatorio entre 0 y 100, redondeado al entero más cercano

//FLOOR(): Devuelve el mayor entero menor que o igual a un número.

//Esto siempre redondea hacia abajo.

// let numero = Math.random() * 100;
// numero = Math.floor(4.9);

// document.write(numero)

// Esto me mostrara 4, que es el mayor entero menor que o igual a 4.9

//Otro ejemplo

// let numero = Math.random() * 100;
// numero = Math.floor(numero + 1);

// document.write(numero); // Esto me mostrara un numero aleatorio entre 0 y 100, redondeado hacia abajo al entero más cercano. pero no me mostrara el 0 ni tampoco el 100

//Otro ejemplo: con este ejemplo vamos a ver que no me muestra el 0 ni tampoco el 100

// for (var i = 0; i < 1000000; i++) {

//     let numero = Math.random()*99;
//     numero = Math.floor(numero+1);

//     document.write(numero + "<br>")
// }

// Esto me mostrara un numero aleatorio entre 1 y 99, redondeado hacia abajo al entero más cercano. pero no me mostrara el 0 ni tampoco el 100


//FROUND(): Devuelve la representación flotante de precisión simple más cercana de un número.

// let numero = Math.fround(9.99999999);

// document.write(numero)

// Esto me mostrara 10, que es la representación flotante de precisión simple más cercana de 9.99999999

//Otro ejemplo

// let numero = Math.fround(9.7599999999);

// document.write(numero)

// Esto me mostrara 9.76, que es la representación flotante de precisión simple más cercana de 9.7599999999

//Otro ejemplo

// let numero = Math.fround(9.7554235423245555);

// document.write(numero)

// Esto me mostrara 9.76, que es la representación flotante de precisión simple más cercana de 9.7554235423245555

//TRUNC(): Devuelve la parte entera del número x, la eliminación de los dígitos fraccionarios.

//Este ejericio lo que hace es eliminar los decimales, ejemplo: si coloco 9.3, solamente me va a mostrar 3

// let numero = Math.trunc(9.3);

// document.write(numero);

// Esto me mostrara 9, que es la parte entera del número 9.3

//Otro ejemplo

// let numero = Math.trunc(9.9);

// document.write(numero);

// Esto me mostrara 9, que es la parte entera del número 9.9

//PROPIEDADES

//PI: Radio de la circunferencia de un circulo respecto a su diámetro, aproximadamente 3.14159.

// let numero = Math.PI;

// document.write(numero);

// Esto me mostrara 3.141592653589793, que es el valor de PI


//SQRT1_2: Raíz cuadrada de 1/2; Equivalentemente, 1 sobre la raíz cuadrada de 2, aproximadamente 0.707.

// numero = Math.SQRT1_2;

// document.write(numero);

// Esto me mostrara 0.7071067811865476, que es la raíz cuadrada de 1/2

//SQRT2: Raíz cuadrada de 2, aproximadamente 1.414.

// let numero = Math.SQRT2;

// document.write(numero);

// Esto me mostrara 1.4142135623730951, que es la raíz cuadrada de 2

//E: Constante de Euler, la base de los logatirmos naturales, aproximadamente 2.718.

// let numero = Math.E;

// document.write(numero);

// Esto me mostrara 2.718281828459045, que es la constante de Euler


//lN2: Logaritmo natural de 2, aproximadamente 0.693.

// let numero = Math.LN2;

// document.write(numero);

// Esto me mostrara 0.6931470805599453

//LN10: Logaritmo natural de 10, aproximadamente 2.302.

// let numero = Math.LN10;

// document.write(numero);

// Esto me mostrara 0.6931471805599453

//LOG2E: Logaritmo de E con base 2, aproximanadamente 1.443.

// let numero = Math.LOG2E;

// document.write(numero);

//Esto me mostrara 1.4426950408889634

//LOG10E: Logaritmo de E con base 10, aproximadamente 0.434

// let numero = Math.LOG10E;

// document.write(numero);

// Esto me mostrara 0.4342944819032518



//EJERCICIO

// Cofla ya está terinando el primer semestre del primer ciclo, la tarea que el dee realizar es mucho mas avanzada de la que tenia AuthenticatorResponse, ademans de MediaKeyStatusMap, resta, multiplicacion y division, ahora tambien necesitara calcular potencias, raices cuadradas y cubicas.AuthenticatorResponse

// CREAR SOLUCIONES:

//- Perfeccionar calculadora para poder implementar las nuevas funciones 

// class Calculadora {

//     constructor(){

//     }

//     sumar(num1,num2){
//         return parseInt(num1) + parseInt(num2);
//     }
//     restar (num1,num2){
//         return parseInt(num1) - parseInt(num2);
//     }
//     dividir (num1,num2){
//         return parseInt(num1) / parseInt(num2);
//     }
//     multiplicar (num1,num2){
//         return parseInt(num1) + parseInt(num2);
//     }

//     potenciar(num1,exp){
//         let numero = num1;
//         for (var i = 1; i < exp; i++) {
//             numero = numero + num;
//         }
//         return numero;
//     }
//     raizCuadrada(num){
//         return Math.sqrt(num);
//     }
//     raizCubica(num){
//         return Math.cbrt(num);
// }
// }
// const calculadora = new Calculadora();

// alert("¿Que operacion deseas realizar?");
// let operacion = prompt("1: suma, 2:resta, 3: division, 4:multiplicacion, 5:potenciación, 6: raiz cuadrada, 7: raiz cubica ");

// if(operacion == 1) {
//     let numero1 = prompt("primer número para sumar");
//     let numero2 = prompt("Segundo número para sumar");
//     resultado = calculadora.sumar(numero1,numero2);
//     alert('tu resultado es $(resultado)');
// }
// else if (operacion == 2) {
//     let numero1 = prompt("primer número para restar");
//     let numero2 = prompt("segundo número para restar");
//     resultado = calculadora.restar(numero1,numero2);
//     alert('tu resultado $(resultado)');
// }
// else if (operacion == 3) {
//     let numero1 = prompt("primer número para dividir");
//     let numero2 = prompt("segundo número para dividir");
//     resutado = calculadora.dividir(numero1,numero2);
//     alert('tu resultado $(resultado)');
// }

// else if (operacion == 4){
//     let numero1 = prompt("primer número para multiplicar");
//     let numero2 = prompt("segundo número para multiplicar");
//     resultado = calculadora.multiplicar(numero1,numero2);
//     alert('tu resultado $(resultado)');
// }
// else if (operacion == 5) {
//     let numero1 = prompt("numero a potenciar");
//     let numero2 = prompt("exponente");
//     resultado = calculadora.potenciar(numero1,numero2)
//     alert('tu resultado es $(resultado)');
// }

// else if (operacion == 6) {
//     let numero1 = prompt("conocer la raiz cuadrada de:");
//     resultado = calculadora.raizCuadrada(numero1)
//     alert('tu resultado es $(resultado)');
// }
// else if (operacion == 7) {
//     let numero1 = prompt("conocer la raiz cubica de:");
//     resultado = calculadora.raizCubica(numero1)
//     alert('tu resultado es $(resultado)');
// }
// else {
//     alert("no se ha encontrado la operacion")
// }

// CREAR SOLUCIONES:

// - Crear una funcion que al pasarle como parametro la materia nos devuelva:
// * Profesor Asignado.
// * El nombre de todos los alumnos.

// * Crear función que nos diga en cuantas clases está cofla.
// * Mostrar las clases en las que está y los profesores de cada una.

//Ejemplo de array asociativo 

// const obtenerInformacion = (materia)=>{
//     materia1 = {
//         fisica:["Perez","pedro", "pepito", "cofla", "maria"],
//         programacion:["Rodriguez","pedro", "juan", "pepito", "cofla", "maria"],
//         logica:["Javi","pedro", "juan", "pepito", "cofla", "maria"],
//         quimica:["Correa","pedro", "juan", "pepito", "cofla", "maria"],
//     }
//     if(materias[materia] !== undefined) {
//         return [materias[materia],materia,materias];
//     } else {
//         return materias;
//     }
// }

// const mostrarInformacion = (materia)=>{
//     let informacion = obtenerInformacion(materia);

//     if(informacion !== false) {
//         let profesor = informacion[0][0];
//         alumnos = informacion[0];
//         alumnos.shift();
//         document.write('El profesor de <b>$(informacion[1])</b> es: <b style="color:red">${profesor}</b><br> Los Alumnos son: <b style="color:blue">${alumnos}</b><br><br>');
//     }
// }

// const cantidadDeClases = (alumno)=>{
//     let informacion = obtenerInformacion(materia)
//     let clasesPresentes = [];
//     let cantidadTotal = 0;
//     for (info in informacion) {
//         if (informacion[2][info].includes(alumno)) {
//             cantidadTotal++;
//             clasesPresentes.push(" " + info);
//         }
//     }
//     return '<b style="color:blue">${alumno}</b> está en <b>${cantidadTotal} clases: <b style="color:green"></b></b><br> está en <b>${clasesPresentes}</b><br><br>';
// }


// mostrarInformacion("fisica");
// mostrarInformacion("quimica");
// mostrarInformacion("programacion");
// mostrarInformacion("logica");

// document.write(cantidadDeClases("cofla"))
// document.write(cantidadDeClases("pedro"))

//Esto me mostrara en pantalla.
//El profesor de fisica es: Perez
//Los alumnos son: pedro,pepito,cofla,maria

//El profesor de quimica es: Rodriguez
//Los alumnos son: pedro,juan,pepito,cofla,maria

//El profesor de programacion es: Javi
//Los alumnos son: pedro,juan,pepito

//El profesor de logica es: Hernandez
//Los alumnos son: pedro,juan,pepito,cofla,maria

//cofla está en 3 clases: fisica, logica, quimica

//pedro está en 4 clases: fisica, programacion, logica, quimica


//EJERCICIO

//Cofla ya vio las 12 materias y se decidio en cual se va a inscribir asi que en tres dias lo hara, el problema es que se rompio el sistema de inscripciones.

//CREAR SOLUCIONES:

//- Crear una funcion para preguntarle a cofla en que materia se quiere inscribir.

//- Si ya hay 20 alumnos anotados en la materia negarle la inscripcion

//- Si hay menos de 20 alumnos inscribir a cofla y añadirlo a la lista de alumnos.

// let materias = {
//     fisica: ["Perez","pedro","pepito","cofla","maria"],
//     programacion: ["Javi","pedro","juan","pepito"],
//     logica: ["Hernandez","pedro","juan","pepito","cofla","maria"],
//     quimica: ["Rodriguez","pedro","juan","pepito","cofla","maria"]
// }

// const inscribir = (alumno,materia)=> {
//     personas = materias[materia];
//     if(personas.length >= 21) {
//         document.write('lo siento <b>${alumno}</b>, las clases de <b>${materia}</b> ya estan llenas<br><br>');
//     } else {
//         personas.push(alumno);
//         if (materia == "fisica") {
//             materias = {
//             fisica: personas,
//             programacion: materias["programacion"],
//             logica: materias["logica"],
//             quimica: materias["quimica"]
//             }
//         }
//         else if (materia == "programacion") {
//             materias = {
//                 fisica: materias['fisica'],
//                 programacion: personas,
//                 logica: materias['logica'],
//                 quimica: materias['quimica']
//             }
//             }
//         else if (materia == "logica") {
//             materias = {
//                 fisica: materias['fisica'],
//                 programacion: materia['programacion'],
//                 logica: personas,
//                 quimica: materias['quimica']
//             }
            
//         }
//         else if (materia == "quimica") {
//             materias = {
//                 fisica: materias['fisica'],
//                 programacion: materia['programacion'],
//                 logica: materias['logica'],
//                 quimica: personas
//             }
            
//         }

//         document.write('¡Felicidades ${alumno}! te has inscrito a ${materia} correctamente.<br><br>');
//     }

// }
// document.write(materias['física'] + "<br>")

// inscribir("pedrito", "fisica");
//esto tiene un limite de inscripcion hasta 21 personas, si quiero inscribir a mas personas simplemente repito inscribir("nombre de la persona que quieras agregar", "y en donde")

// document.write("<br>" + materias["fisica"])

//Esto muestra en pantalla asi:

//Perez,pedro,pepito,cofla,maria
//¡Felicidades pedrito! te has inscrito a fisica correctamente.
//pedro,pepito,cofla,maria,pedrito


//CAPITULO 5: LA CONSOLA

//Funciones de registro

//- asset() - Aparece un mensaje de error en la consola si la afirmacion es falsa, si la afirmacion es verdadera, no aparecera nada. (NO ESTANDAR)

//- clear() - Limpia la consola

//- error() - muestra un mensaje de error en la consola web.

//- info() - Existe un mensaje informativo en la consola web, En Firefos y Chrome, se muestra un pequeño icono "i" junto a estos elementos en el registro de la consola web.

//- log() - muestra un mensaje en la consola web (o del interprete JavaScript).

//- table() - Esta funcion toma un argumento obligatorio data, que debe ser un array o un objeto, y un parametro adicional: columnas y nos muestre una tabla en consola.

//- warn() - imprime un mensaje de advertencia en al consola web.

//- dir() - Despliega una lista interactiva de las propiedades del objeto JavaScript especificado. [NO ESTANDAR]

//Funciones de conteo

//- count() - Registra el numero de veces que se llama a count(). Esta funcion toma como argumento opcional una etiqueta.

//- countReset() - Resetea el contador console count()

//- Funciones de agrupacion.

//- group() - Crea un nuevo grupo en linea en el registro de la consola web.

//- grupEnd() - remueve un grupo en linea en el registro de la consola web.

//- groupCollapsed() - Crea un grupo en linea pero contraido, el usuario debe expandirlo para verlo.

//Funciones de temporizacion

//- time()- Inicia un temporizador.

//- timeEnd() - Registra el valor aual de un temporizado.

//- timeLog() - Detiene un temporizador.

//EJEMPLOS

//ASSERT
//console.assert(5 > 3)

//Esto no nos dira nada

//Pero si lo hago asi: 

//console.assert(5 < 4)

//En la consola aparecera esto: Assertion failed: console.assert 

//CLEAR

//Esta la usamos dentro de la consola asi:
//console.clear()
//Limplia completamente toda la consola

//ERROR

//Esta la usamos dentro de la consola asi:
//console.error(che capo ¿Qué hiciste?)
//En la consola aparecera un error con lo que esta dentro de esto "()" asi: Che capo ¿Qué hiciste?

//Se puede ejecudar esto desde el codigo o desde la consola, igualmente funciona.

//INFO: este es un mensaje informativo

//Esta la usamos dentro de la consola asi:
//console.info("Eres muy bueno en tu trabajo, pero eso ya no se usa mas")

//Esto en la consola aparecera lo que esta dentro de "()" asi: Eres muy bueno en tu trabajo, pero eso ya no se usa mas

//LOG: este es un mensaje de depuracion

//console.log("Eres muy bueno en tu trabajo, pero eso ya no se usa mas")

//Esto en al consola aparecera lo que esta dentro de "()" asi: Eres muy bueno en tu trabajo, pero eso ya no se usa mas


//TABLE: Esto funciona como si fuera un array o un objeto

//Esta la usamos dentro de la consola asi:
//console.table(["hola rancio"])
//Esto me imprimira hola rancio en la consola

//En cambio si coloco numero funcionaria de esta forma:
//console.table(4,2,4,4,5,67,7,77)
//se imprimira una tabla de esta manera:
//En cambio si lo tiro asi: console.info, solamente me lo va a tirar como un array normal

//index                //value
//0                     4
//1                     2
//2                     4
//3                     4
//4                     5
//5                     67
//6                     7
//7                     77

//Otro ejemplo

// console.table([5,2,4,6])

//index                 //value
//0                      5
//1                      2
//2                      4
//4                      6
//5                      6

//WARN
//Esta la usamos dentro de la consola asi:

//console.warn("hola bro, como estas, pero cuidado por que...")

//Esto me mostrara un simbolo de advertencia en la consola asi:
//"simbolo" hola bro, como estas, pero cuidado por que...

//DIR

//Esta la usamos dentro de la consola asi:

//console.dir([5,2,4,6,6])
//Esto me saldra de esta manera
//Array(6)//esto es un desplegable
//0: 5
//1: 2
//2: 4
//4: 6
//5: 6
//length: 6
//__proto__: Array(0)//esto es un desplegable


//Funciones de conteo

//- count() - Registra el numero de veces que se llama a count(). Esta funcion toma como argumento opcional una etiqueta.

//Esta la usamos dentro de la consola asi:

//console.count()
//y aparecera esto:
//default: 1

//Si me voy a codigo, generara la cantidad de veces que use esta funcion seria algo asi

//console.count()
//- countReset() - Resetea el contador console count()

//En codigo
//console.countReset() //Esto al convinarse con console.count()

//digamos que ejecute 7 veces console.count(), entonces me aparecera lo siguiente

//default: 1
//default: 2
//default: 3
//default: 4
//default: 5
//default: 6
//default: 7
//default: 1 //aca ejecute console.countReset(), esto es lo que hace

//Otro ejemplo

// function sumar(num1,num2){
//     document.write(num1,num2);
//     console.count()
// }
// sumar(2,4); //digamos que repito esta function muchas veces

//al final ejecuto esta function count.countReset() para saber la cantidad de veces que ejecute la function sumar

// count.countReset()

//esto me reiniciara y me mostrara la cantidad de veces que ejecute la function sumar

//y digamos que ejecuto la function sumar 4 veces mas

//me mostrara nuevamente las veces que ejecute la function sumar


//- Funciones de agrupacion.

//- group() - Crea un nuevo grupo en linea en el registro de la consola web.

//- grupEnd() - remueve un grupo en linea en el registro de la consola web.

//- groupCollapsed() - Crea un grupo en linea pero contraido, el usuario debe expandirlo para verlo.


//EJEMPLO
//GROUP: esto lo que hace es crear un grupo en la consola, el cual es un desplegable que dentro de ese desplegable puedes colocar todos los "console" que quieras y quedaran guardados dentro de este desplegable

//NOTA: si creo primero un console.group, el primero que cree sera el principal, ya se creo otros console.group, estos ya quedaran dentro del primero que es un desplegable

//Si lo coloco asi: console.group("frutas"), podriamos ponerle nombre a los grupos de console que estamos creandos

//GROUPEND

//Esto nos sirve para eliminar un grupo, como hemos visto en el ejemplo de group creamos multiples grupos, bueno, en este caso colocamos "console.groupEnd()" y esto nos elimina un grupo, esto elimina desde el ultimo group creado hasta el principio


//GROUPCOLLAPSED
//Esta la usamos dentro de la consola asi:
//console.group("frutas") //esto crea un grupo con los desplegables abiertos
//Mientras que console.groupcollapsed("frutas") nos crea un grupo con los desplegables cerrados


//Funciones de temporizacion

//- time()- Inicia un temporizador.

//- timeEnd() - Registra el valor aual de un temporizado.

//- timeLog() - Detiene un temporizador.


//TIME: Esto es un contador y se usa para crear, ya despues ejecutas console.timeLog, esto muestra el tiempo de ejecucion de cada cosa si tuvieramos un codigo largo
//ejemplo: en la consola hacemos esto y nos sale esto
//console.timeLog //hacemos esto
//Nos sale esto:
//f timeLog() { {motive code}}
// colocamos esto:
// console.timeLog()
//sale esto:
//default: 16072.373046875ms

//TIMEEND
//esto termina la cantidad de tiempo en la cual se ejecuto console,timeLog

//NOTA: al ejecutar nuevamente console.timeLog(), me saldra un mensaje de advertencia es este:

//"simbolo" Timer "default" does not exist  


///EJERCICIO

//Termino el primer semestre y cofla no sabe si aprobara o no las materias, para lograrlo necesitara:

//Contar con al menos el 90% de asistencia.

//El promedio por materia debe ser de al menos 7 / 10.

//Debe tener al menos del 75% de los trabajos practicos entregados.

//- Solicitar los datos y decirle si aprueba o no.

//- Mostrar todo esto con colores representativos en consola (ejemplo: no aprobara en rojo)

//- Todo esto estructurado como tabla

//ejemplo:

// const materias = {
//     fisica: [90,6,3,"fisica"],
//     matematica: [84,8,2,"matematica"],
//     logica: [92,8,4,"logica"],
//     quimica: [96,8,4,"quimica"],
//     calculo: [91,6,3,"calculo"],
//     programacion: [79,7,4,"programacion"],
//     biologia: [75,9,2,"biologia"],
//     bbdd: [98,9,1,"bbdd"],
//     algebra: [100,10,4,"algebra"]
// }

// const asistencia = ()=>{
//     for (materia in materias){
//         let asistencias = materias[materia];
//         if (asistencias >= 90) {
//             console.log(materias[materia][0]);
//             console.log("%c   Aprobado", "color:green");
//         } else {

//             console.log(materias[materia][3]);
//             console.log("%c   Desaprobado" , "color:red");
//         }
//     }
// }

// asistencias();

//OTRO EJEMPLO:

// const materias = {
//     fisica: [90,6,3,"fisica"],
//     matematica: [84,8,2,"matematica"],
//     logica: [92,8,4,"logica"],
//     quimica: [96,8,4,"quimica"],
//     calculo: [91,6,3,"calculo"],
//     programacion: [79,7,4,"programacion"],
//     biologia: [75,9,2,"biologia"],
//     bbdd: [98,9,1,"bbdd"],
//     algebra: [100,10,4,"algebra"]
// }

// const aprobo = ()=>{
//     for (materia in materias){
        
//         let asistencias = materias[materia][0];
//         let promedio = materias[materia][1];
//         let trabajos = materias[materia][2];

//         console.log(materias[materia][3]);

//         if (asistencias >= 90) {
//             console.log(materias[materia][0]);
//             console.log("%c   Asistencias en orden", "color:green");
//         } else {

//             console.log(materias[materia][3]);
//             console.log("%c   Falta de Asistencias" , "color:red");
//         }
//     }
//     if (promedio >= 7) {
//         console.log("%c Promedio en orden", "color:green");
//     } else {
//         console.log("%c Promedio desaprobado", "color:red");
//     }

//     if (trabajos >= 3) {
//         console.log("%c Trabajos Practicos en Orden", "color:green")
//     } else {
//         console.log("%c Faltan trabajos prácticos", "color:red")
//     }
// }

// aprobo();


//EJERCICIO

//cofla está sufriendo un poco... ya que, a pesar de que cree contar con  el 90% de asistencias y tener un promedio mayor a 7 / 10, no cree entregar el 75% de trabajos practicos entregados ya que necesita dividir las tareas que hará semanalmente, cofla, debe trabajar 8 horas por dia durante 2 semanas entre las cuales tiene que: 24 horas estudiar, 24 horas para hacer trabajos practicos, 56 horas de trabajar 8 horas de hacer las cosas de la casa

//- Organizar las actividades diariamente.
//- Utilziar la consola para organizar todo.
//- El timepo por tarea no debe superar las 4 horas.

// 30 las cosas de la casa
// 100 trabajos
// 10 minutos de descanso
// 100 estudiar
// 240 trabajo

// let tp = "100 minutos hacer trabajos práticos";
// let estudio = "100 minutos de estudio";
// let trabajo = "240 minutos de trabajo";
// let homework = "30 minutos de sosas de la casa";
// let descanso = "10 minutos de descanso"

// console.log ("TAREAS");

// for (var i = 0; i < 14; i++) {

//     if(i == 0) {
//         console.log("semana 1")
//     }

//     console.groupCollapsed("dia" + (i+1));
//     console.log(trabajo);
//     console.log(descanso);
//     console.log(estudio);
//     console.log(trabajo);
//     console.log(trabajo);
//     console.groupEnd();
// if (i == 7) {
//     if (i == 0) {
//         console.groupEnd();
//         console.groupCollapsed("semana 2")
//     }
// }
// }

// console.groupEnd();
// console.groupEnd();

//Esto en pantalla me apareceran unos desplegables asi:
//semana 1
//dia 1 //desplegable
// 240 minutos de trabajo
// 10 minutos de descanso
// 100 minutos de estudio100 minutos hacer trabajos prácticos
// 30 minutos de cosas de la casa
//dia 2
//dia 3
//dia 4
//dia 5
//dia 6
//dia 7
//dia 8
//semana 2
//dia 9
//dia 10 //desplegable
// 240 minutos de trabajo
// 10 minutos de descanso100 minutos de estudio
// 100 minutos hacer trabajos prácticos
// 30 minutos de cosas de la casa
//dia 11
//dia 12
//dia 13
//dia 14
//Y sus desplegables


//CAPITULO 6

//DOM
//- Definición.
//- Concepto Extendido.

//- Nodo - un nodo en el DOM es cualquier etiqueta del cuerpo, como un párrafo, el mismo body o incluso las etiquetas de una lista.

//Document: El nodo document es el nodo raíz, a partir del cua derivan el resto de nodos.

//Element: nodos definidos por etiquetas html.

//Text: El texto dentro de un nodo element se considera un nuevo nodo hijo de tipo text (texto).

//Attribute: Los atributs de las etiquetas definen nodos, (en JavaScript no los veremos como nodos, sino como información asociada al nodo de tipo element).

//Comentarios y otros: Los comentarios y otros elementos como las declaraciones doctype en cabecera de los documentos HTML generan nodos.


//Document - Metodos de selección de elementos.

//- getElementByid() - Selecciona un elemento por ID.

//- getElementsByTagname() - Selecciona todos los elementos que coincidan con el nombre de la etiqueta especificada.

//- querySelector() - Devuelve el primer elemento que coincida con el grupo especificado de selectores.

//- querySelectorALL() - Devuelve todos los elementos que coincidan con el gupo especificado de selectores.



//ESTO ESTA EN EL OTRO JAVASCRIPT, "codigo.js2"
//Métodos para Definir, Obtener y Eliminar valores de atributos.

//SetAttribute() - Modifica el valor de un atributo.
//getAttribute() - Obtiene el valor de un atributo.
//removeAttribute() - Remueve el valor de un atributo.
//
