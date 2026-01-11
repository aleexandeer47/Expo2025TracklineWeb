import {
    getCliente,
    createCliente,
    updateCliente,
    deleteCliente
} from "../Services/AddNitService";


document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('listaClientes');
    const filtro = document.getElementById('inputBusquedaNit').value.toLowerCase();
    const clientesDOM = document.querySelectorAll('#listaClientes .cliente');

    // Cargar clientes al contenedor
    function cargarClientes() {
        contenedor.innerHTML = ''; // Limpiar

        clientes.forEach(cliente => {
            const div = document.createElement('div');
            div.classList.add('cliente');

            div.innerHTML = `
      <div class="cliente-info">
        <strong>NIT:</strong> ${cliente.nit}<br>
        <strong>Nombre:</strong> ${cliente.nombre} ${cliente.apellido}
      </div>
      <button class="boton-agregar btNAgregarNit">Agregar NIT</button>
    `;

            contenedor.appendChild(div);
        });

        // Agregar listeners después de insertar los botones
        const botones = document.querySelectorAll('.btNAgregarNit');
        botones.forEach(boton => {
            boton.addEventListener('click', function () {
                window.location.href = '/ServiceOrder.html';
            });
        });
    }

    // Espera a que el DOM esté completamente cargado
    document.addEventListener('DOMContentLoaded', function () {
        const RespuestaNit = document.getElementById('btnNo');

        RespuestaNit.addEventListener('click', function () {
            // Redirige a la nueva página
            window.location.href = '/HomePage.html';
        });
    });

    // Mostrar sección al hacer clic en "Sí"
    document.addEventListener('DOMContentLoaded', function () {
        document.querySelector('.respuestaSi').addEventListener('click', function () {
            const seccion = document.getElementById('busquedaNit');
            seccion.style.display = 'block';
            seccion.scrollIntoView({ behavior: 'smooth' });
            cargarClientes(); // Mostrar clientes y asignar listeners al hacer scroll
        });
    });



    // Filtro de búsqueda
    function filtrarClientes() {
        clientesDOM.forEach(cliente => {
            const texto = cliente.textContent.toLowerCase();
            cliente.style.display = texto.includes(filtro) ? '' : 'none';
        });
    }


    document.getElementById('btncerrarSesion').addEventListener('click', function () {
        window.location.href = 'Login.html';
    });


});