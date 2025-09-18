let productos="";
let numeroDeProductos = 0;

alert ("Bienvenido al carrito online del supermercado suerte!!! Ingresa productos al carrito y nosotros te mostraremos todos los productos disponibles");

function mostrarOpciones(){
    return prompt(
        "Ingresa una opcion para continuar\n 1. Ingresa un nuevo producto\n 2. Ver productos agregados\n 3. Salir"
    );
}

function agregarProducto (){
    let nuevoProducto= prompt ("Ingresa un nuevo producto");

if (nuevoProducto && nuevoProducto.trim() !== "" && isNaN(nuevoProducto)) {
    numeroDeProductos++;
    productos += `${numeroDeProductos}. ${nuevoProducto}\n`;  

    alert ("Producto agregado con exito✅");
   }else {
    alert ("Ingrese el producto en un formato valido");
   }
}

function mostrarProductos() {
    if (numeroDeProductos === 0) {
        alert("No tienes productos en el carrito");
    }else{
        alert(`listado actual de productos:\n${productos}`);
    }
}

function main (){
    let opcion=mostrarOpciones();

    while (opcion !=="3"){
        switch (opcion) {
            case "1":
                agregarProducto ();
                break;
            case "2":
                mostrarProductos ();
                break;
            default:
                console.log ("porfavor ingresa una opcion valida");
                break;
        }
        opcion=mostrarOpciones ();
    }
    alert ("Nos estamos viendo luego! que tengas un hermoso dia!❤️🥰");
}
main ();