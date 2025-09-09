// -----------------------------------------------------
// Variables

// Creación de un array de productos (simulando su obtención de una base de datos)
const baseDeDatos = [
    {
        id: 1,
        nombre: 'Pizza Quesitos',
        precio: 20,
        imagen: 'images/f1.png',
        info: 'Esta pizza esta fabricada con los productos recien venidos de la mejor fabrica de ratones donde hacen los mejores quesos , no preguntes alguno ni ellos mismo dicen de donde vienen',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 2,
        nombre: 'Burger TOP',
        precio: 15,
        imagen: 'images/f2.png',
        info: 'Pruba nuestra Top burguer con su carne madurada, macerada, cortada, tratada, mimada del mundo se te derretira en tu boca comela si o si',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 3,
        nombre: 'Pizza Secret',
        precio: 17,
        imagen: 'images/f3.png',
        info: 'Pizza de receta espelcial siempre entrara un ingrediente nuevo, solamente para los atrevidos con productos top',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 4,
        nombre: 'Pasta Fresquisima',
        precio: 18,
        imagen: 'images/f4.png',
        info: 'Pasta fresca con los producos del himalaya y recien hechos, no puede estar mas fresca porque es imnposible',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 5,
        nombre: 'Patatuelis',
        precio: 10,
        imagen: 'images/f5.png',
        info: 'Las patatas que piensas que son como las de siempre, pues si son las de siempre',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 6,
        nombre: 'Pizza Torres',
        precio: 15,
        imagen: 'images/f6.png',
        info: 'La pizza numero uno con hortalizas de primera calidad del gran pueblo Torres de la Alameda',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 7,
        nombre: 'Burguer Pollo Rebozado',
        precio: 12,
        imagen: 'images/f7.png',
        info: 'El mejor rebozado hecho por los monjes Sikitarus en Indonesia con esto vuelas',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 8,
        nombre: 'Burger Pollo Marinado',
        precio: 14,
        imagen: 'images/f8.png',
        info: 'Pollo marinado de 200 dias por el chef Viktorino increibleee',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    },
    {
        id: 9,
        nombre: 'Pasta MiaMama',
        precio: 10,
        imagen: 'images/f9.png',
        info: 'La pasta que comes como si estuvieras en la casa de la MiaMama sabrosona',
        categorias: ['All', 'Burguer', 'Pizza', 'Pasta', 'Fries']
    }

];

let carrito = []; //carrito que guarda los id de las unidades compradas
const divisa = '€';

//observa el html y pon los selectores adecuados
const DOMitems = document.querySelector('#items');
const DOMcarrito = document.querySelector('#cart_items');
const DOMtotal = document.querySelector('#cart_total_price');
const DOMbotonVaciar = document.querySelector('#empty_cart_button');



// -----------------------------------------------------

// Funciones

/**
 * Dibuja todos los productos a partir de la base de datos. 
 * Son los productos a vender.
 * No confundir con el carrito
 */
function renderizarProductos() {

    baseDeDatos.forEach((info) => {

        // PISTA 1
        // Observa la captura del div correspondiente a cada producto y construye dinámicamente el correspondiente código HTML
        
        // Crear el elemento del producto
        const column = document.createElement('div');
        // La categoría principal es el segundo elemento en la lista de categorías (info.categorias[1])
        column.classList.add('col-sm-6', 'col-lg-4', 'all');

        const box = document.createElement('div');
        box.classList.add('box');

        const innerDiv = document.createElement('div');

        const imgBox = document.createElement('div');
        imgBox.classList.add('img-box');

        const img = document.createElement('img');
        img.src = info.imagen;
        img.alt = info.nombre;

        const detailBox = document.createElement('div');
        detailBox.classList.add('detail-box');

        const title = document.createElement('h5');
        title.textContent = info.nombre;

        // Agregar la clase 'hidden' a la descripción
        const description = document.createElement('p');
        description.textContent = info.info;
        description.classList.add('hidden');

         // Agregar eventos "mouseover" y "mouseout" a la imagen del producto.ESTA FORMA SERIA LA ADECUADA PERO NO ME GUSTA COMO QUEDA SI ES CON PROGRAMACION HAY QUE UTILIZAR LA TECNICA DEBOUNCING
         /*img.addEventListener('mouseover', () => {
            description.style.opacity = '1';
            description.style.display = 'flex';
        });
        img.addEventListener('mouseout', () => {
            description.style.opacity = '0';
            description.style.display = 'none';
        });*/


        const options = document.createElement('div');
        options.classList.add('options');

        const price = document.createElement('h6');
        price.textContent = `${info.precio}${divisa}`;

        const addButton = document.createElement('a');
        addButton.href = '#';
        
        const cartIcon = document.createElement('i');
        cartIcon.classList.add('fas', 'fa-shopping-cart');
        cartIcon.setAttribute('marcador',info.id);
        
        // Asignar evento al icono del carrito en lugar del botón
        cartIcon.addEventListener('click', anyadirProductoAlCarrito);

        // Armar la estructura
        imgBox.appendChild(img);
        imgBox.appendChild(description); // Añadir la descripción al imgBox
        innerDiv.appendChild(imgBox);

        options.appendChild(price);
        addButton.appendChild(cartIcon); // Aún necesitas agregar el icono del carrito al botón
        options.appendChild(addButton);

        detailBox.appendChild(title);
        
        detailBox.appendChild(options);
        innerDiv.appendChild(detailBox);

        box.appendChild(innerDiv);
        column.appendChild(box);
        
        DOMitems.appendChild(column);
    });
}




/**
 * Evento para añadir un producto al carrito de la compra
 */
function anyadirProductoAlCarrito(evento) {
    carrito.push(evento.target.getAttribute('marcador'));
    renderizarCarrito();
}



/**
 * Dibuja todos los productos guardados en el carrito
 */


function renderizarCarrito() {
    // Limpia los hijos HTML del ul (que es el carrito)
    DOMcarrito.innerHTML = '';

    // Colección de id de productos no duplicados
    const carritoSinDuplicados = new Set(carrito);

    carritoSinDuplicados.forEach((idProducto) => {
        // Buscar el producto por id y obtener el objeto producto
        const producto = getItem(idProducto);

        // Obtener el número de unidades compradas del producto
        const numUnidadesProducto = getNumUnidades(idProducto);

        // Creamos el nodo del item del carrito <li>
        const miNodo = document.createElement('li');
        miNodo.classList.add('list-group-item', 'text-right', 'mx-2');

        // Crear y agregar imagen del producto
        const imgCarrito = document.createElement('img');
        imgCarrito.src = producto.imagen;
        imgCarrito.alt = producto.nombre;
        imgCarrito.classList.add('product-image');
        imgCarrito.style.width = '50px'; // Ajustar el tamaño de la imagen aquí
        imgCarrito.style.height = '50px'; // Ajustar el tamaño de la imagen aquí
        imgCarrito.style.marginRight = '10px'; // Ajustar el margen derecho aquí
        

        miNodo.textContent = `${numUnidadesProducto} x ${producto.nombre} - ${producto.precio}${divisa}`;

        const btnDisminuir = document.createElement('button');
        btnDisminuir.textContent = '-';
        btnDisminuir.classList.add('btn', 'btn-warning', 'mx-2');
        btnDisminuir.dataset.idProducto = idProducto;
        btnDisminuir.addEventListener('click', () => cambiarCantidad(idProducto, false));

        const btnIncrementar = document.createElement('button');
        btnIncrementar.textContent = '+';
        btnIncrementar.classList.add('btn', 'btn-info', 'mx-2');
        btnIncrementar.dataset.idProducto = idProducto;
        btnIncrementar.addEventListener('click', () => cambiarCantidad(idProducto, true));

        const miBoton = document.createElement('button');
        miBoton.classList.add('btn', 'btn-danger', 'mx-5');
        miBoton.textContent = 'X';
        miBoton.style.marginLeft = '1rem';
        miBoton.dataset.idProducto = idProducto;
        miBoton.addEventListener('click', borrarItemCarrito);

        miNodo.append(imgCarrito);
        miNodo.append(btnDisminuir);
        miNodo.append(btnIncrementar);
        miNodo.append(miBoton);
        DOMcarrito.append(miNodo);
    });

    // Muestra el total en el DOM
    DOMtotal.textContent = `${calcularTotal()}${divisa}`;

    // Guarda el carrito en el LocalStorage
    guardarCarritoEnLocalStorage();
}



//Aumentar y diminuir cantidad en el carrito con el boton mas y menos

function cambiarCantidad(id, incrementar) {
    if (incrementar) {
        carrito.push(id);
    } else {
        const index = carrito.indexOf(id);
        if (index > -1) {
            carrito.splice(index, 1);
        }
    }
    renderizarCarrito();
}




/**
 * Devuelve el item del carrito
 */
function getItem(id) {
    const producto = baseDeDatos.find((info) => info.id == id);
    if (!producto) {
        console.error(`No se encontró un producto con el ID ${id}`);
    }
    return producto;
}



/**
 * Devuelve el número de unidades de un mismo producto en el carrito
 */
function getNumUnidades(id){

    return carrito.filter(itemId => itemId == id).length;
}


/**
 * Evento para borrar un elemento del carrito
 */
function borrarItemCarrito(evento) {
    const id = evento.target.dataset.idProducto;

    // Filtrar todos los elementos que no coincidan con el id
    carrito = carrito.filter(itemId => itemId !== id);

    renderizarCarrito();
}




/**
 * Calcula el precio total teniendo en cuenta los productos repetidos
 */
function calcularTotal() {
    let total = 0;
    for(const id of carrito){
        const objProducto = getItem(id);
        total += objProducto.precio;
        //total = total + objProducto.precio;
    }

    return total.toFixed(2);
}


/**
 * Varia el carrito y vuelve a dibujarlo
 */
function vaciarCarrito() {
    carrito = [];
    renderizarCarrito();
}

//CATEGORIAAAAAAAAAAAAAAAAAAS

// Función para agregar categorías dinámicamente
/*function agregarCategorias() {
    let categorias = [];
    baseDeDatos.forEach((producto) => {
      producto.categorias.forEach((categoria) => {
        if (!categorias.includes(categoria)) {
          categorias.push(categoria);
        }
      });
    });
  
    const filtersMenu = document.getElementById("filters_menu");
    categorias.forEach((categoria) => {
      const li = document.createElement("li");
      li.textContent = categoria;
      li.dataset.filter = categoria.toLowerCase();
      if (categoria === "All") {
        li.classList.add("active");
      }
      filtersMenu.appendChild(li);
    });
  }*/
  
  
  
// Filtrar productos por categoría seleccionada
document.getElementById("filters_menu").addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        document.querySelector(".filters_menu .active").classList.remove("active");
        e.target.classList.add("active");
        const categoriaSeleccionada = e.target.dataset.filter;
        const items = document.getElementById("items");
        items.innerHTML = "";

        if (categoriaSeleccionada === "all") {
            renderizarProductos();
        } else {
            const categoriasSeleccionadas = {
                "pizza": [1, 3, 6], // Aquí colocas los ID de los productos Pizza
                "pasta": [4, 9],    // Aquí colocas los ID de los productos Pasta
                "fries": [5],       // Aquí colocas los ID de los productos Fries
                "burguer": [2, 7, 8] // Aquí colocas los ID de los productos Burger
            };
        
            baseDeDatos.forEach((producto) => {
                if (categoriasSeleccionadas[categoriaSeleccionada].includes(producto.id)) {
                    agregarProductoAlContenedor(producto);
                }
            });
        }
        
    }
});



function agregarProductoAlContenedor(producto) {
    // Copia el contenido de la función renderizarProductos y reemplaza el forEach con el código correspondiente para un único producto
    // Asegúrate de reemplazar "info" con "producto"
    const column = document.createElement('div');
    column.classList.add('col-sm-6', 'col-lg-4', 'all');

    const box = document.createElement('div');
    box.classList.add('box');

    const innerDiv = document.createElement('div');

    const imgBox = document.createElement('div');
    imgBox.classList.add('img-box');

    const img = document.createElement('img');
    img.src = producto.imagen;
    img.alt = producto.nombre;

    const detailBox = document.createElement('div');
    detailBox.classList.add('detail-box');

    const title = document.createElement('h5');
    title.textContent = producto.nombre;

    const description = document.createElement('p');
    description.textContent = producto.info;
    description.classList.add('hidden');

    const options = document.createElement('div');
    options.classList.add('options');

    const price = document.createElement('h6');
    price.textContent = `${producto.precio}${divisa}`;

    const addButton = document.createElement('a');
    addButton.href = '#';

    const cartIcon = document.createElement('i');
    cartIcon.classList.add('fas', 'fa-shopping-cart');
    cartIcon.setAttribute('marcador', producto.id);

    cartIcon.addEventListener('click', anyadirProductoAlCarrito);

    imgBox.appendChild(img);
    imgBox.appendChild(description);
    innerDiv.appendChild(imgBox);

    options.appendChild(price);
    addButton.appendChild(cartIcon);
    options.appendChild(addButton);

    detailBox.appendChild(title);
    detailBox.appendChild(options);
    innerDiv.appendChild(detailBox);

    box.appendChild(innerDiv);
    column.appendChild(box);

    DOMitems.appendChild(column);
}


// -----------------------------------------------------------------------------
// Eventos
// -----------------------------------------------------------------------------

//Evento para vaciar carrito
DOMbotonVaciar.addEventListener('click', vaciarCarrito);

// Para mostrar y ocultar el carrito cuando se haga clic en el icono del carrito.

document.getElementById("cart_link").addEventListener("click", function (event) {
    event.preventDefault();
    const cartContainer = document.getElementById("cart_container");
    cartContainer.style.display = cartContainer.style.display === "none" ? "block" : "none";
  });
  

// -----------------------------------------------------------------------------
// localStorage
// ----------------------------------------------------------------------------- 
  
function guardarCarritoEnLocalStorage() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function cargarCarritoDeLocalStorage() {
    carrito = JSON.parse(localStorage.getItem('carrito')) || [];
}



// -----------------------------------------------------------------------------
// Inicio
window.addEventListener('load', cargarCarritoDeLocalStorage); //para cargar los productos en el main con id="items"
window.addEventListener('load', renderizarProductos); // Carga el carrito desde el LocalStorage
window.addEventListener('load', renderizarCarrito); //para cargar los productos en el carrito (ul con id="carrito")
//agregarCategorias(); //si lo hacemos dinamicamente
// -----------------------------------------------------------------------------
