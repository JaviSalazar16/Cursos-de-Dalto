//ATRIBUTOS GLOBALES

//- contenteditable - indica si el elemento puede ser modificable por el usuario (bool).

//- dir - indica la direccionalidad del texto.

//- hidden - indica si el elemento aún no es, o ya no es, relevante.

//- tabindex - indica si el eleemnto puede obtener un focus de input.

//- title - Contiene un texto con información relacionada al elemento al que pertenece.


//ATRIBUTO STYLE

//- Usos y ejemplos

//- propiedades Camel Case



//CONTENTEDITABLE

// const titulo = document.querySelector(".titulo");

// titulo.setAttribute("contentEditable", "true")

//Esto en pantalla se ve así:
//cuadro de texto editable.

//Si cambio esto titulo.setAttribute("contentEditable", "true") y le coloco false, solamente mostrara "Este es un TITULO" y dejara de ser eiditable. 


//DIR

//const titulo = document.querySelector(".titulo");

//titulo.setAttribute("dir", "ltr");

//ltr = left to right, esto alinea el texto de izquierda.

//rtl = right to left, esto alinea el texto de derecha.

//HIDDEN

//const titulo = document.querySelector(".titulo");

//titulo.setAttribute("hidden", "true"); //Esto oculta el elemento en pantalla.
//igualmente si coloco lo mismo pero en false, lo oculta igual.



//Esto se puede revertir con titulo.removeAttribute("hidden");

//Y coloco en el html el atributo hidden sin valor, y funciona igual, me lo va a ocultar.


//TABINDEX
//const titulo = document.querySelector(".titulo");

//titulo.setAttribute("tabindex", "0")

//Si en el html le cambio las etiquetas h1 por a, al cambiar el numero en el tabindex, se convierte en focus, el focus es tener un borde negro alrededor del elemento

//EJEMPLO
//Si yo en el html creo lo siguiente:
//<a class="titulo" tabindex="2">Este es un TITULO</a>
//<a class="titulo" tabindex="1">Este es un TITULO</a>
//<a class="titulo" tabindex="3">Este es un TITULO</a>

//y en el js comento la siguiente funcion: titulo.setAttribute("tabindex", "0"), en la pantalla me van a parecer los 3 "Este es un TIULO" y cada que le de "ENTER" me va a aparecer un focus segun el orden que estoy colocando en el html, REPITO el focus es un borde negro



//TITLE

//Digamos que en el html hago esto:

// <h1 class="titulo" title="titulo normal">Este es un TITULO</h1>

//Esto al pasarle el cursor por encima mostrara esto "titulo normal" o lo que le quieras colocar al titulo, dependiendo de lo que le coloques se mostrara en pantalla 


// - ATRIBUTOS DE INPUTS

// - className

//EJEMPLO CLASSNAME

//HTML

//Digamos que en el html le colocamos asi <input type="text" class="input-normal">

//JAVASCRIPT

// const input = document.querySelector(".input-normal");

// document.write(input)

//Esto en pantalla me mostrara un cuadro de texto, y al lado dice [object HTMLInputElement]

//OTRO EJEMPLO CLASSNAME


//Digamos que en el html le colocamos asi <input type="text" class="input-normal"> <br><br>

//JAVASCRIPT
// const input = document.querySelector(".input-normal");

// document.write(input)

//Esto en pantalla me mostrara un cuadro de texto, y al lado dice [object HTMLInputElement]


// - value

//EJEMPLO VALUE

//Digamos que en el html le colocamos asi <input type="text" class="input-normal" value="123"> <br><br>

// Esto en pantalla me mostrara un cuadro de texto con el valor 123 y un texto abajo de ese cuadro de texto aparece "1233"

//JAVASCRIPT

// const input = document.querySelector(".input-normal");

// document.write(input.className) //Esto en pantalla me mostrara "input-normal" que es la clase que le coloque en el html al input


// - type

//EJEMPLO TYPE
//EJEMPLO NUMBER

//Digamos que ene html le colocamos asi <input type="text" class="input-normal"> <br>br>

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//document.write(input.type = "number") //Esto en pantalla me mostrara un cuadro de texto, pero al colocarle type number, en el cuadro de texto solo me permitira colocar numeros, si coloco letras no me lo permitira.

//OTRO EJEMPLO RANGE

//Digamos que ene html le colocamos asi <input type="text" class="input-normal"> <br>br>

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//document.write(input.type = "range") //Esto muestra en pantalla un cuadro con una bolita deslizante la cual puedo mover de izquierda a derecha y viceversa.


//OTRO EJEMPLO COLOR

//Digamos que ene html le colocamos asi <input type="text" class="input-normal"> <br>br>

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.type = "color"

// - accept

//EJEMPLO ACCEPT

//Digamos que en el html le colocamos asi <input type="file" class="input-normal"> <br><br> //Esto en pantalla me mostrara un cuadro de texto el cual dira lo siguiente "Seleccionar Archivo" y al lado del cuadro, aparecera un testo "Ningún archivo seleccionado"

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.accept = "image/png" //Esto en pantalla me permitira seleccionar una imagen png, si selecciono otro tipo de imagen no me lo permitira.

//OTRO EJEMPLO

//Digamos que en el html le colocamos asi <input type="file" class="input-normal"> <br><br> //Esto en pantalla me mostrara un cuadro de texto el cual dira lo siguiente "Seleccionar Archivo" y al lado del cuadro, aparecera un testo "Ningún archivo seleccionado"

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.accept = "image/png" //Esto en pantalla me permitira seleccionar una imagen png, si selecciono otro tipo de imagen no me lo permitira.

//OTRO EJEMPLO

////Digamos que en el html le colocamos asi <input type="file" class="input-normal"> <br><br> //Esto en pantalla me mostrara un cuadro de texto el cual dira lo siguiente "Seleccionar Archivo" y al lado del cuadro, aparecera un testo "Ningún archivo seleccionado"

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.accept = "image/gif" 

//Esto en pantalla me permitira seleccionar una imagen gif, si selecciono otro tipo de imagen no me lo permitira.


// - form

//EJEMPLO FORM

//Digamos que en hmtl le colocamos de la siguiente manera:

//<form id="formulario">
//  <input type="text" name="">
//  <input type="submit" name=""> 
//</form>
//    <input type="submit" form="formulario">

//Esto en pantalla me mostrara un cuadro de texto y un boton que dira "Enviar"

//Digamos que lo que esta dentro de las etiquetas form manda un dato al servidor y si yo quiero que el boton que esta fuera de las etiquetas form envie ese mismo dato al servidor, para eso nos sirve colocar lo que esta fuera de form.

// - minlength

//EJEMPLO MINLENGTH

//En html colocamos de la siguiente manera:

//<input type="file" class="input-normal" value="1233"><br><br> 

//JAVASCRIPT

//const input = document.querySelector(".input-normal ");

//input.minlength = "43";

//Esto en pantalla me mostrara un cuadro de texto con el valor 1233, y si yo coloco menos de 43 caracteres no me lo permitira, pero si coloco 43 o mas caracteres si me lo permitira.

//OTRO EJEMPLO MINLENGTH

//En html colocamos de la siguiente manera:

//<form>
//    <input type="text" id="input.normal" minlength="4">
//    <input type="submit">
//</form>

//Esto en pantalla me mostrara un cuadro de texto y un boton que dira "Enviar", y si yo coloco menos de 4 caracteres no me lo permitira, pero si coloco 4 o mas caracteres si me lo permitira.

//JAVASCRIPT

//const input = document.querySelector(".input-normal")

//input.minLength = "4";

//OTRO EJEMPLO MINLENGTH

//En html colocamos de la siguiente manera:

//<form>
//    <input type="text" class="input-normal" minlength="4">
//    <input type="submit">
//</form>

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.setAttribute("minlength", "4")

// - placeholder

//EJEMPLO PLACEHOLDER


//<form>
//    <input type="text" class="input-normal" minlength="4">
//    <input type="submit">
//</form>

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.placeholder = "Escribe aqui tu nombre"; //Esto en pantalla me mostrara un cuadro de texto y dentro del cuadro de texto aparecera un texto que dira "Escribe aqui tu nombre", y al darle click al cuadro de texto el texto desaparecera para que yo pueda escribir mi nombre.

//Tambien podemos colocarlo en el html de esta manera:


//<form>
//    <input type="text" class="input-normal" minlength="4" placeholder="Escribe aqui tu nombre">
//    <input type="submit">
//</form>


// - required

//EJEMPLO REQUIRED

//<form>
//    <input type="text" class="input-normal" placeholder="hola">
//    <input type="submit">
//</form>

//JAVASCRIPT

//const input = document.querySelector(".input-normal");

//input.required = ""; //Esto en pantalla me mostrara una alerta diciendo "Completa este campo", quiere decir que este campo es obligatorio y


// - ATRIBUTOS STYLE
// - usos y ejemplos
// - propiedades Camel Case

// EJEMPLO STYLE

//HTML

//h1 class="titulo">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

//titulo.style.color = "red";

//OTRO EJEMPLO STYLE

//const titulo = document.querySelector(".titulo");

//titulo.style.backgroundColor = "#32b";

//OTRO EJEMPLO STYLE

//const titulo = document.querySelector(".titulo");

//titulo.style.padding = "30px";
//titulo.style.backgroundColor = "#48e"

//Esto en pantalla me mostrara un cuadro azul con un texto que dira "Elemento a Modificar" y el cuadro tendra un padding de 30px

//Esto lo que hace es cambiar el color del texto a rojo, practicamente es aplicar CSS desde JavaScript



//Esto es para llamar una clase
//NOTA: Usamos element.style.nombrePropiedadCamelCase para modificar las propiedades CSS de un elemento HTML a través de JavaScript.


//Esto es para llamar un id
//NOTA: Usamos document.getElementById() para seleccionar el primer elemento que coincida con un selector CSS especificado.


// CLASES, classList Y METODOS DE classList

// - Definición y usos:
// - add() - añade una clase.

//EJEMPLO ADD

//HTML
// <h1 class="titulo">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

//titulo.classList.add("grande")

//Esto lo que hace es agregar la clase "grande" al h1 que ya tiene la clase "titulo" y quedaria asi: <h1 class="titulo grande">Elemento a Modificar</h1>, si nos fijamos en la consola del navegador, veremos la clase del h1 con esa clase.

//CSS

// body { 
//     color: #222;
//     font-family: sans-serif;
// }

// .grande {
//     font-size: 50px;
// }

//En la vista el texto "Elemento a Modificar" se vera mas grande.

//Esto funcionara si en el javascript le agregamos la clase "grande" en la funcion titulo.classList.add("grande"), y al agregar CSS, el CSS va a agarrar la clase "grande" y el texto se vera mas grande, es una conexion entre el javascript y el CSS.


// - remove() - remueve una clase.

// EJEMPLO REMOVE

//HTML

// <h1 class="titulo grande">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

//titulo.classList.remove("grande")

//Esto lo que hace es eliminar la clase "grande" del h1 que ya tiene la clase "titulo" y quedaria asi: <h1 class="titulo">Elemento a Modificar</h1>, si nos fijamos en la consola del navegador, veremos la clase del h1 sin esa clase.


// - item() - devuelve la clase del indice especificado.

//EJEMPLO ITEM

//HTML

// <h1 class="titulo grande rojo circular">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

//let valor = titulo.classList.item(1);

//document.write(valor)

//Esto en pantalla me mostrara "grande", porque es la clase que se encuentra en el indice 1, ya que el indice empieza a contar desde 0, entonces en el indice 0 esta la clase "titulo", en el indice 1 esta la clase "grande", en el indice 2 esta la clase "rojo" y en el indice 3 esta la clase "circular".

//Esto se enumera como si fuera un array.

// - contains() - verifica si ese elemento posee o no, la clase especificada.

//EJEMPLO CONTAINS

//HTML

// <h1 class="titulo grande rojo circular">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

// nombreDeClase = "grande";
//let valor = titulo.classList.contains("nombreDeClase");

//Esto lo que hace es verificar si el h1 tiene la clase "grande", y en este caso si la tiene, entonces valor sera true, si no la tuviera, valor seria false.

//Esto en pantalla aparecera "true".

//PARA SER MAS ESPECIFICOS COLOCAMOS DE LA SIGUIENTE MANERA:

// if (valor) {
//     document.write('la clase "$(nombreDeClase)" existe')
// } else {


//     document.write('la clase "$(nombreDeClase)" NO existe')
// }

// Esto en pantalla aparecera "la clase "grande" existe", porque el h1 tiene la clase "grande".

// OTRO EJEMPLO

//HTML

// <h1 class="titulo grande rojo circular">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

// nombreDeClase = "grande";
//let valor = titulo.classList.contains("nombreDeClase");

//Esto lo que hace es verificar si el h1 tiene la clase "grande", y en este caso si la tiene, entonces valor sera true, si no la tuviera, valor seria false.

//Esto en pantalla aparecera "true".

//PARA SER MAS ESPECIFICOS COLOCAMOS DE LA SIGUIENTE MANERA:

// if (valor) {
//     titulo.classList.remove(nombreDeClase);
// } else {
//     titulo.classList.add(nombreDeClase);
// }

// Esto lo que hace es verificar si el h1 tiene la clase "grande", y en este caso si la tiene, entonces la elimina, si no la tuviera, la agrega. 

// - replace() - reemplaza una clase por otra.

//EJEMPLO REPLACE

//HTML

// <h1 class="titulo grande rojo circular">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

// let valor = titulo.classList.replace("grande", "chico");

// Esto lo que hace es reemplazar la clase "grande" por la clase "chico", y quedaria asi: <h1 class="titulo chico rojo circular">Elemento a Modificar</h1>, si nos fijamos en la consola del navegador, veremos la clase del h1 con esa clase.


// - toggle() - si no tiene la clase especificada, la agrega, si ya la tiene, la elimina.

//EJEMPLO TOGGLE

//HTML

// <h1 class="titulo grande rojo circular">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

// nombreDeClase = "grande";

//titulo.classList.toggle(nombreDeClase);

// Esto lo que hace es verificar si el h1 tiene la clase "grande", y en este caso si la tiene, entonces la elimina, si no la tuviera, la agrega.

// OTRO EJEMPLO TOGGLE

//HTML

// <h1 class="titulo grande rojo circular">Elemento a Modificar</h1>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

// nombreDeClase = "grande";

//titulo.classList.toggle("grande", true);

// Esto lo que hace es verificar si el h1 tiene la clase "grande", y en este caso si la tiene, entonces no hace nada, si no la tuviera, la agrega.

// Al agregar true, lo que hace es que si la clase ya existe, no hace nada, y si no existe, la agrega.

// En cambio si le quitamos el true, lo que hace es que si la clase ya existe, la elimina, y si no existe, la agrega.



// OBTENCIÓN Y MODIFICACION DE ELEMENTOS.

// - textContent - devuelve el texto de cualquier nodo.

//EJEMPLO textContent

//HTML

// <p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>

//JAVASCRIPT

// const titulo = document.querySelector (".titulo");

// let resultado = titulo.textContent;

//document.write(resultado)

//Esto en pantalla me mostrara "Elemento a Modificar", pero si nos fijamos en la consola del navegador, veremos que el texto "Modificar" esta dentro de las etiquetas <b>, pero al usar textContent, lo que hace es ignorar las etiquetas html y mostrar solo el texto.


// - innerText - devuelve el texto visible de un node element. NO USAR (innerText) PORQUE NO ES ESTANDAR.

//EJEMPLO innerText

//HTML

// // <p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>

//JAVASCRIPT

// const titulo = document.querySelector (".titulo");

// let resultado = titulo.innerText;

// document.write(resultado)

//Esto en pantalla me mostrara "Elemento a", porque el texto "Modificar" esta dentro de las etiquetas <b> y tiene la propiedad visibility: hidden, lo que hace es ocultar el texto, pero no elimina el espacio que ocupa, entonces al usar innerText, lo que hace es mostrar solo el texto visible, y como "Modificar" esta oculto, no lo muestra y queda asi: "Elemento a".

// - outerText - devuelve el texto que se encuentra en las etiquetas html. NO USAR (outerText) PORQUE NO ES ESTANDAR.

//EJEMPLO outerText

//HTML

// // <p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>


//JAVASCRIPT

// const titulo = document.querySelector(".titulo");

// let resultado = titulo.outerText;

// document.write(resultado)

//Esto en pantalla me mostrara "Elemento a Modificar", pero si nos fijamos en la consola del navegador, veremos que el texto "Modificar" esta dentro de las etiquetas <b>, pero al usar outerText, lo que hace es ignorar las etiquetas html y mostrar solo el texto.

// - innerHTML - devuelve el contenido html de un elemento.

//EJEMPLO innerHTML

//HTML

// <p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

//let resultado = titulo.innerHTML;

//alert(resultado)

// Esto en pantalla me mostrara una alerta que dira "Esta página dice " y abajito aparece lo siguiente: "Elemento a <b style="visibility: hidden;">Modificar</b>", es decir que innerHTML me muestra el contenido html que esta dentro de las etiquetas <p> y </p>.


// - outerHTML - devuelve el codigo HTML completo del elemento.

//EJEMPLO outerHTML

//HTML

// <p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>

//JAVASCRIPT

//const titulo = document.querySelector(".titulo");

//let resultado = titulo.outerHTML;

//alert(resultado)

// Esto en pantalla me mostrara una alerta que dira "Esta página dice " y abajito aparece lo siguiente: "<p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>", es decir que outerHTML me muestra el codigo html completo del elemento, incluyendo las etiquetas <p> y </p>.

// EJEMPLO DE LOS 3 JUNTOS

//HTML

// <p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>

//JAVASCRIPT

// const titulo = document.querySelecto(".titulo");

// let resultado = titulo.textContent;
// let resultado1 = titulo.innerHTML;
// let resultado2 = titulo.outerHTML;

// alert(resultado);
// alert(resultado1);
// alert(resultado2);


//TEXTCONTENT

// Esto en pantalla nos mostrara una alerta que dira "Esta página dice" y abajito nos mostrara lo siguiente: "Elemento a Modificar"

//INNERHTML

// Esto en pantalla nos mostrara una alerta que dira "Esta página dice" y abajito nos mostrara lo siguiente: "Elemento a <b style="visibility: hidden;">Modificar>/b>"

//OUTERHTML

// Esto en pantalla nos mostrara na alerta que dira "Esta página dice" y abajito nos mostrara lo siguiente: "<p class="titulo">Elemento a <b style="visibility: hidden;">Modificar</b></p>"

// CREACIÓN DE ELEMENTOS.

// - createElement()

// - createTextNode()

//En html lo colocamos de la siguiente manera:

//<!DOCTYPE html>
//<html lang="en">
//<head>
//    <meta charset="UTF-8">
//    <meta name="viewport" content="width=device-width, initial-scale=1.0">
//    <title>Document</title>
//</head>
//<body>
//    <div class="contenedor"></div>
//</body>
//</html>

//En javascript lo colocamos de la siguiente manera:

//const contenedor = document.querySelector('.contenedor');

//const item = document.createElement("LI");

//document.writeitem(item);


// - createTextNode()

//EJEMPLO createElement

//HTML

//<div class="contenedor"></div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

//const item = document.createElement("LI")

//const textDelItem = document.createTextNode("Este es un item de la lista");

//item.innerHTML = textDelItem;

//console.log(item)

// Coloco console.log(item) para ver en la consola del navegador el elemento que acabo de crear, y en este caso es un elemento <li>[object.Text]</li>.

// En cambio si coloco console.log(textDelItem), en la consola del navegador me aparecera "Este es un item de la lista", que es el texto que le acabo de colocar al elemento <li>.

// - appendChild()

//EJEMPLO appendChild (HIJO)

//HTML

//<div class="contenedor">
//    <p></p>
//</div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

//const item = document.createElement("LI")

//const textDelItem = document.createTextNode("Este es un item de la lista");

//item.appendChild = (textDelItem);

// contenedor.appendChild(item);

//console.log(item)

//Esto lo que hace es que al div que tengo en html le agregue lo que tengo aca en el javascript que es el "li" y quedaria de la siguiente manera:

// <div class="contenedor"></div>
//    <p></p>
//    <li>Este es un item de la lista</li>
//</div>

// Y esto en pantalla nos muestra el "li" con el siguiente texto "Este es un item de la lista".

// Y si le quitamos la item.appendChild(textDelItem); simplemente aparecera el punto del "li" pero no aparecera el texto "Este es un item de la lista".


// OTRO EJEMPLO

//HTML

//<div class="contenedor">
//    <p></p>
//</div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

//const item = document.createElement("LI")

//item.innerHTML.innerHTML = "Este es un item de la lista"

// contenedor.appendChild(item);

//console.log(item)

//Esto lo que hace es que al div que tengo en html le agregue lo que tengo aca en el javascript que es el "li" y quedaria de la siguiente manera:

// <div class="contenedor"></div>
//    <p></p>
//    <li>Este es un item de la lista</li>
//</div>

// Y esto en pantalla nos muestra el "li" con el siguiente texto "Este es un item de la lista".


// OTRO EJEMPLO, EN ESTE CASO VAMOS A AGREGAR MULTIPLES "li"

//NO ES PRACTICO USAR ESTA MANERA, CONSUME MUCHOS RECURSOS

//HTML

//<div class="contenedor">
//    <p></p>
//</div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

// for (i = 0; i < 20; i++) {


// const item = document.createElement("LI");

// item.innerHTML = "Este es un item de la lista ";

// contenedor.appendChild(item)
// }

// console.log(item)

// - createDocumentFragment()

// ESTA ES LA MANERA CORRECTA PARA NO CONSUMIR TANTOS RECURSOS

//EJEMPLO createDocumentFragment

//HTML

//<div class="contenedor">
//    <p></p>
//</div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

//const fragmento = document.createDocumentFragment();

//for (i = 0; i < 20; i++) {
//    const item = document.createElement("LI");

//    item.innerHTML = "Este es un item de la lista";

//    fragmento.appendChild(item);
//}

// contenedor.appendChild(fragmento);

// OBTENCIÓN Y MODIFICACIÓN DE CHILDS (HIJOS)

// - firstChild

//EJEMPLO firstChild

//HTML

//<div class="contenedor"><h2>Un h2 común</h2>
//    <h4>Un h4 común</h4>
//    <p>Un párrafo</p>
//</div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

//const primerHijo = contenedor.firstChild;

//console.log(primerHijo)


// - lastChild

//EJMPLO lastChild

//HTML

//<div class="contenedor"><h2>Un h2 común</h2>
//    <h4>Un h4 común</h4><p>Un párrafo</p>
//</div>

//JAVASCRIPT

//const contenedor = document.querySelector(".contenedor");

//const primerHijo = contenedor.lastChild;

//console.log(primerHijo)

// - firstElementChild

// - lastElementChild

// - childNodes

// - children

// METODOS DE childs (HIJOS)

// - replaceChild()

// - removeChild()

// - hasChildNodes()

// PROPIEDADES DE PARENTS (PADRES)

// - parentElement

// - parentNode

// PROPIEDADES DE SIBLINGS (HERMANOS)

// - nextSibling



























