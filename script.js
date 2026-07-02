let reservas = JSON.parse(localStorage.getItem("reservas")) || [];
let quejas = JSON.parse(localStorage.getItem("quejas")) || [];

const formReserva = document.getElementById("formReserva");
const formQueja = document.getElementById("formQueja");

formReserva.addEventListener("submit", function(e){
    e.preventDefault();

    const reserva = {
        nombre: document.getElementById("nombreReserva").value,
        telefono: document.getElementById("telefonoReserva").value,
        correo: document.getElementById("correoReserva").value,
        personas: document.getElementById("personasReserva").value,
        fecha: document.getElementById("fechaReserva").value,
        hora: document.getElementById("horaReserva").value
    };

    reservas.push(reserva);
    localStorage.setItem("reservas", JSON.stringify(reservas));

    alert("Reserva registrada correctamente");
    formReserva.reset();
    mostrarDatos();
});

formQueja.addEventListener("submit", function(e){
    e.preventDefault();

    const queja = {
        nombre: document.getElementById("nombreQueja").value,
        tipo: document.getElementById("tipoQueja").value,
        comentario: document.getElementById("comentarioQueja").value
    };

    quejas.push(queja);
    localStorage.setItem("quejas", JSON.stringify(quejas));

    alert("Comentario enviado correctamente");
    formQueja.reset();
    mostrarDatos();
});

function mostrarDatos(){
    const tablaReservas = document.getElementById("tablaReservas");
    const tablaQuejas = document.getElementById("tablaQuejas");

    tablaReservas.innerHTML = "";
    tablaQuejas.innerHTML = "";

    reservas.forEach(function(reserva){
        tablaReservas.innerHTML += `
            <tr>
                <td>${reserva.nombre}</td>
                <td>${reserva.telefono}</td>
                <td>${reserva.correo}</td>
                <td>${reserva.personas}</td>
                <td>${reserva.fecha}</td>
                <td>${reserva.hora}</td>
            </tr>
        `;
    });

    quejas.forEach(function(queja){
        tablaQuejas.innerHTML += `
            <tr>
                <td>${queja.nombre}</td>
                <td>${queja.tipo}</td>
                <td>${queja.comentario}</td>
            </tr>
        `;
    });

    document.getElementById("totalReservas").textContent = reservas.length;
    document.getElementById("totalQuejas").textContent = quejas.length;
}

mostrarDatos();