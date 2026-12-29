function saludar() {
    alert("¡Bienvenido a Pixel Studio!");
}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const respuesta = document.getElementById("respuesta");

    respuesta.textContent = "¡Gracias! Hemos recibido tu mensaje.";

    formulario.reset();

});