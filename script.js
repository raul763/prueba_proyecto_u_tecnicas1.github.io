function mostrarSeccion(id) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(function(sec) {
        sec.style.display = 'none';
    });
    const seccion = document.getElementById(id);
    if (seccion) {
        seccion.style.display = 'block';
    }
}
// Función para cambiar secciones (ya existía)
function mostrarSeccion(seccion) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(div => div.style.display = 'none');
    const activa = document.getElementById(seccion);
    if (activa) {
        activa.style.display = 'block';
    }
}

// Función para generar un chequeo de prueba
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn_generar');
    const input = document.getElementById('input_sintomas');
    const output = document.getElementById('output_chequeo');

    btn.addEventListener('click', () => {
        const sintomas = input.value.trim();

        if (sintomas === "") {
            output.value = "Por favor, describe tus síntomas antes de generar el chequeo.";
            return;
        }
const resultado = "Chequeo simulado:\n" +
                  "Se analizaron los síntomas ingresados.\n" +
                  "Resultado preliminar: Todo indica que no hay signos graves.";

output.value = resultado;

// 🔥 GUARDAR CONSULTA
guardarConsulta(sintomas, resultado);
        
    });
});


const btn = document.getElementById('btn_generar');
// ESTO ES PARA LA CAPTURA DE IMAGEN
const inputSintomas = document.getElementById('input_sintomas');
const inputImagen = document.getElementById('input_imagen');
const output = document.getElementById('output_chequeo');

btn.addEventListener('click', () => {
    const sintomas = input.value.trim();
    if(sintomas === "") {
        output.value = "Por favor, describe tus síntomas antes de generar el chequeo.";
        return;
    }

    // Resultado simulado temporal
    const resultado = "Chequeo simulado:\nSe analizaron los síntomas ingresados y el historial médico.";
    output.value = resultado;

    // ⚠️ Comentamos fetch temporalmente
    // fetch('http://localhost:5000/chequeo', { method: 'POST', body: formData })
});
function guardarConsulta(sintomas, respuesta) {
    const consultas = JSON.parse(localStorage.getItem('consultas')) || [];

    const nuevaConsulta = {
        sintomas: sintomas,
        respuesta: respuesta,
        fecha: new Date().toLocaleString()
    };

    consultas.push(nuevaConsulta);

    localStorage.setItem('consultas', JSON.stringify(consultas));
}
function mostrarConsultas() {
    const lista = document.getElementById('lista_consultas');
    const consultas = JSON.parse(localStorage.getItem('consultas')) || [];

    lista.innerHTML = "";

    consultas.reverse().forEach(c => {
        lista.innerHTML += `
            <div class="consulta">
                <p><strong>Fecha:</strong> ${c.fecha}</p>
                <p><strong>Síntomas:</strong> ${c.sintomas}</p>
                <p><strong>Respuesta IA:</strong> ${c.respuesta}</p>
                <hr>
            </div>
        `;
    });
    function mostrarSeccion(seccion) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(div => div.style.display = 'none');

    const activa = document.getElementById(seccion);
    if (activa) {
        activa.style.display = 'block';
    }

    // 🔥 Si entras a consultas, las carga
    if (seccion === 'consultas') {
        mostrarConsultas();
    }
}
}
function cerrarSesion() {
    // ⚠️ Solo quitar la variable de sesión
    localStorage.removeItem('usuario_actual');

    // Redirigir al login
    window.location.href = "login.html";
}
function cerrarSesion() {
    // ⚠️ Solo quitar la variable de sesión
    localStorage.removeItem('usuario_actual');

    // Redirigir al login
    window.location.href = "login.html";
}