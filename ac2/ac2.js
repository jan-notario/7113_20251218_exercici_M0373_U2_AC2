// 1. Saca por consola todo el contenido del body sin utilizar ningún método de document
console.log(this.innerHTML);

// 2. Saca por consola el texto del elemento #titulo sin utilizar ningún método de document
let elemento = document.querySelector('li:first-child');
console.log(document.body.children[0].innerText);

// 3. Saca el contenido del tercer li usando el método querySelector
console.log(document.querySelector('li:nth-child(3)').innerText);

// 4. Saca el contenido del tercer li usando el método querySelectorAll
console.log(document.querySelectorAll('li')[2].innerText);

// 5. Que ocurre cuando se ejecuta este comando. ¿Por qué?
// let elementos = document.querySelector('li');
// elementos[2].remove();
// R: No ocurre nada porque querySelector solo selecciona el primer elemento que coincide con el selector dado,


// 6. Que ocurre cuando se ejecuta este comando. ¿Por qué?
// let lista = document.querySelectorAll('ul');
// lista.remove();
// R: No ocurre nada porque querySelectorAll devuelve una NodeList de todos los elementos que coinciden con el selector dado, y las NodeLists no tienen un método remove().

// 7. Accede a la lista ul y borra el segundo de sus hijos, utilizando su propiedad children
let lista = document.querySelector('ul');
lista.children[1].remove();

// 8. Accede a la lista ul y borra el segundo de sus hijos, utilizando su propiedad childNodes
let lista2 = document.querySelector('ul');
lista2.childNodes[3].remove();

// 9. Completa este código para que se ponga de color azul el hermano siguiente al primer elemento de la lista
// let elemento = document.querySelector('li:first-child');
elemento.nextElementSibling.style.color = "blue";

// 10. Completa este código para que se pongan de color azul él y todos sus hermanos
// let elemento = document.querySelector('li:first-child');
// // elemento.parentElement.style.color = "blue";
let hermano = elemento;;
while (hermano) {
    hermano.style.color = "blue";
    hermano = hermano.nextElementSibling;
}

// 11. ¿Por qué no podemos acceder así al atributo 'tema' del #título?
// let titulo = document.querySelector('#titulo');
// console.log(titulo.tema);

// R: Porque los atributos personalizados no se pueden acceder directamente como propiedades del objeto DOM. En su lugar, debemos usar getAttribute para acceder a ellos.

// 12. Saca por consola el valor del atributo 'tema' del #título
let titulo = document.querySelector('#titulo');
console.log(titulo.getAttribute('tema'));

// 13. Añade al título el atributo 'cfgs' con valor 'daw'
titulo.setAttribute('cfgs', 'daw');


// 14. Cambia el id del h3 sin utilizar el método setAttribute
titulo.id = "nuevoTitulo";

// 15. ¿Este código añade correctamente la classe 'elem' a los elementos de la lista?
// let elementos = document.querySelectorAll('.item');
// for (let elemento of elementos){
//     console.log(elemento.className);
//     elemento.className = "elem";
//     console.log(elemento.className);
// }

// R: No, este código no añade correctamente la clase 'elem' a los elementos de la lista. En su lugar, reemplaza todas las clases existentes con 'elem'. Debería usar elemento.classList.add("elem") para añadir la clase sin eliminar las existentes.

// 16. Añade correctamente a los elementos de la lista la clase "item"
let elementos = document.querySelectorAll('.item');
for (let elemento of elementos) {
    elemento.classList.add("item");
}

// 17. ¿Es correcta la salida por consola?
// let primerElemento= document.querySelectorAll('.item')[0];
// primerElemento.classList.add("elem");
// console.log(primerElemento.className);

// R: Sí, la salida por consola es correcta. El primer elemento tendrá las clases "item elem" después de ejecutar el código.

// 18. Añade un Cuarto Elemento al final de la lista
// let lista = document.querySelector('ul');
let lista3 = document.querySelector('ul');
let cuartoElemento = document.createElement('li');
cuartoElemento.innerText = "Cuarto Elemento";
lista3.appendChild(cuartoElemento);

// 19. Añade un Elemento Cero al principio de la lista
// let lista = document.querySelector('ul');
let elementoCero = document.createElement('li');
elementoCero.innerText = "Elemento Cero";
lista3.insertBefore(elementoCero, lista3.firstChild);

// 20. Duplica el Tercer Elemento a continuación de éste en la lista
// let tercerElemento = document.querySelector("li:nth-child(3)");
let tercerElemento = document.querySelector("li:nth-child(3)");
let clonTercerElemento = tercerElemento.cloneNode(true);
lista3.insertBefore(clonTercerElemento, tercerElemento.nextSibling);

console.log(document.body.children[1].children[0].nextElementSibling)