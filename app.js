// URL de tu API de Java
const URL_API = 'http://localhost:8080/carritos/1/lineas'; 

async function añadirAlCarrito(nombreCoche, precioCoche) {
    
    // ¡AQUÍ ESTÁ EL CAMBIO CLAVE! 
    // Usamos los nombres exactos que espera tu LineaCarrito.java
    const nuevoArticulo = {
        idArticulo: Math.floor(Math.random() * 1000), 
        numeroUnidades: 1,
        precioUnitario: precioCoche
    };

    try {
        const respuesta = await fetch(URL_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuevoArticulo)
        });

        if (respuesta.status === 201) {
            alert(`¡Éxito! El ${nombreCoche} se ha añadido al carrito.`);
        } else {
            alert(`Hubo un error en el servidor. Código de estado: ${respuesta.status}`);
        }

    } catch (error) {
        console.error("Error al conectar con la API:", error);
        alert('Error de conexión. Asegúrate de tener el servidor de Java (Práctica 3) arrancado y funcionando.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    
    const botonesAlquilar = document.querySelectorAll('.coche button');

    botonesAlquilar.forEach(boton => {
        boton.addEventListener('click', (evento) => {
            
            const divCoche = evento.target.closest('.coche');
            const nombre = divCoche.querySelector('h3').textContent;
            let precioTexto = divCoche.querySelector('.precio').textContent;
            let precioNumero = parseFloat(precioTexto.replace('$', '').replace('/día', ''));

            añadirAlCarrito(nombre, precioNumero);
        });
    });
});