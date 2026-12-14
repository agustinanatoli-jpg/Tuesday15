const botonMenu = document.querySelector(".botonMenu");
const menuMobile = document.querySelector(".menuMobile");
const cerrarMenu = document.querySelector(".cerrarMenu");

if (botonMenu && menuMobile && cerrarMenu) {

    botonMenu.addEventListener("click", function () {
        menuMobile.classList.add("abierto");
    });

    cerrarMenu.addEventListener("click", function () {
        menuMobile.classList.remove("abierto");
    });

}


const productos = {

    remera: {
        nombre: "Remera Tuesday 15",
        precio: "$ 32.000",
        imagen: "../img/remera2.png",
        detalle: "Talle: M - Cantidad: 1"
    },

    tote: {
        nombre: "Tote Tuesday 15",
        precio: "$ 14.000",
        imagen: "../img/tote1.png",
        detalle: "Cantidad: 1"
    },

    vaso: {
        nombre: "Vaso térmico Tuesday 15",
        precio: "$ 28.000",
        imagen: "../img/vaso3.png",
        detalle: "Cantidad: 1"
    },

    stickers: {
        nombre: "Sticker Pack Tuesday 15",
        precio: "$ 8.500",
        imagen: "../img/stickers.png",
        detalle: "Cantidad: 1"
    },

    gorra: {
        nombre: "Gorra Tuesday 15",
        precio: "$ 24.000",
        imagen: "../img/gorra1.png",
        detalle: "Cantidad: 1"
    },

    agenda: {
        nombre: "Agenda 2027 Tuesday 15",
        precio: "$ 18.000",
        imagen: "../img/agenda1.png",
        detalle: "Cantidad: 1"
    }

};


const parametros = new URLSearchParams(window.location.search);

const productoURL = parametros.get("producto");


if (productoURL) {
    sessionStorage.setItem("productoElegido", productoURL);
}


const productoElegido = sessionStorage.getItem("productoElegido");

const producto = productos[productoElegido];


if (producto) {

    const imagenProducto = document.querySelector(".js-imagen-producto");

    const nombreProducto = document.querySelector(".js-nombre-producto");

    const detalleProducto = document.querySelector(".js-detalle-producto");

    const preciosProducto = document.querySelectorAll(".js-precio-producto");


    if (imagenProducto) {
        imagenProducto.src = producto.imagen;
    }

    if (nombreProducto) {
        nombreProducto.textContent = producto.nombre;
    }

    if (detalleProducto) {
        detalleProducto.textContent = producto.detalle;
    }

    preciosProducto.forEach(function (precio) {
        precio.textContent = producto.precio;
    });

}