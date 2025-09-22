// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// ========================================
// VARIABLES GLOBALES
// ========================================

// Array para almacenar los nombres de los amigos
// Esta variable mantiene la lista de todos los nombres ingresados por el usuario
let listaAmigos = [];

// ========================================
// FUNCIÓN PRINCIPAL: AGREGAR AMIGO
// ========================================

// Función que se ejecuta cuando el usuario hace clic en el botón "Añadir"
function agregarAmigo() {
    // Obtener la referencia al campo de texto del HTML usando su ID
    const inputAmigo = document.getElementById('amigo');
    
    // Obtener el valor del campo y eliminar espacios en blanco al inicio y final
    // trim() es importante para evitar nombres que solo contengan espacios
    const nombreAmigo = inputAmigo.value.trim();
    
    // VALIDACIÓN: Verificar que el campo no esté vacío
    if (nombreAmigo === '') {
        // Mostrar una alerta al usuario si no ingresó nada
        alert('Por favor, ingresa un nombre válido');
        // Salir de la función sin hacer nada más
        return;
    }
    
    // Agregar el nombre al final del array usando push()
    // push() añade un elemento al final del array
    listaAmigos.push(nombreAmigo);
    
    // Limpiar el campo de texto para que el usuario pueda escribir el siguiente nombre
    inputAmigo.value = '';
    
    // Llamar a la función que actualiza la lista visual en la página
    actualizarListaAmigos();
}

// ========================================
// FUNCIÓN: ACTUALIZAR LISTA VISUAL
// ========================================

// Función que actualiza la lista de nombres que se muestra en la página
function actualizarListaAmigos() {
    // Obtener la referencia al elemento <ul> donde se mostrarán los nombres
    const listaAmigosElement = document.getElementById('listaAmigos');
    
    // Limpiar todo el contenido HTML del elemento lista
    // Esto elimina cualquier nombre que estuviera mostrado anteriormente
    listaAmigosElement.innerHTML = '';
    
    // Recorrer cada nombre en el array listaAmigos
    // forEach ejecuta una función para cada elemento del array
    listaAmigos.forEach((amigo, index) => {
        // Crear un nuevo elemento <li> (elemento de lista)
        const li = document.createElement('li');
        
        // Asignar el texto del elemento: número de posición + nombre
        // index + 1 porque los arrays empiezan en 0, pero queremos mostrar 1, 2, 3...
        li.textContent = `${index + 1}. ${amigo}`;
        
        // Aplicar estilo CSS para dar espacio entre elementos
        li.style.marginBottom = '5px';
        
        // Agregar el elemento <li> al final de la lista <ul>
        listaAmigosElement.appendChild(li);
    });
}

// ========================================
// FUNCIÓN: SORTEAR AMIGO SECRETO
// ========================================

// Función que se ejecuta cuando el usuario hace clic en "Sortear amigo"
function sortearAmigo() {
    // VALIDACIÓN: Verificar que haya al menos un amigo en la lista
    if (listaAmigos.length === 0) {
        // Mostrar alerta si la lista está vacía
        alert('Primero debes agregar al menos un amigo a la lista');
        // Salir de la función sin hacer nada más
        return;
    }
    
    // GENERAR NÚMERO ALEATORIO
    // Math.random() genera un número decimal entre 0 y 1 (ej: 0.7)
    // Multiplicamos por listaAmigos.length para obtener un rango de 0 a (longitud-1)
    // Math.floor() redondea hacia abajo para obtener un número entero
    // Ejemplo: si hay 3 amigos, obtenemos 0, 1 o 2
    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    
    // Obtener el nombre del amigo usando el índice aleatorio
    // Los arrays se acceden con corchetes: array[índice]
    const amigoSecreto = listaAmigos[indiceAleatorio];
    
    // Llamar a la función que muestra el resultado en pantalla
    mostrarResultado(amigoSecreto);
}

// ========================================
// FUNCIÓN: MOSTRAR RESULTADO
// ========================================

// Función que muestra el resultado del sorteo en la página
function mostrarResultado(amigoSecreto) {
    // Obtener la referencia al elemento donde se mostrará el resultado
    const resultadoElement = document.getElementById('resultado');
    
    // Limpiar cualquier resultado anterior que pudiera estar mostrado
    resultadoElement.innerHTML = '';
    
    // Crear un nuevo elemento <li> para mostrar el resultado
    const li = document.createElement('li');
    
    // Asignar el texto del resultado con el nombre del amigo seleccionado
    li.textContent = `¡El amigo secreto es: ${amigoSecreto}!`;
    
    // APLICAR ESTILOS CSS para hacer el resultado más visible:
    
    // Tamaño de fuente más grande
    li.style.fontSize = '24px';
    
    // Texto en negrita
    li.style.fontWeight = 'bold';
    
    // Color verde para destacar el resultado
    li.style.color = '#05DF05';
    
    // Centrar el texto
    li.style.textAlign = 'center';
    
    // Agregar margen superior para separarlo de otros elementos
    li.style.marginTop = '20px';
    
    // Agregar el elemento con el resultado al contenedor de resultados
    resultadoElement.appendChild(li);
}

/* ╔══════════════════════════════════════════════════════════════╗
   ║                    NUEVA FUNCIONALIDAD 1                    ║
   ║              BOTÓN "NUEVO" - REINICIAR APLICACIÓN           ║
   ║  Fecha de implementación: [Actual]                          ║
   ║  Propósito: Permitir al usuario empezar de nuevo           ║
   ╚══════════════════════════════════════════════════════════════╝ */

// [NUEVO] - Función para reiniciar toda la aplicación
function reiniciarAplicacion() {
    // Mostrar confirmación antes de reiniciar (solo una confirmación)
    const confirmar = confirm('¿Empezar de nuevo? Se perderán todos los nombres.');
    
    // Solo proceder si el usuario confirma
    if (confirmar) {
        // Limpiar el array de amigos
        listaAmigos = [];
        
        // Limpiar el campo de texto
        const inputAmigo = document.getElementById('amigo');
        inputAmigo.value = '';
        
        // Limpiar la lista visual de amigos
        const listaAmigosElement = document.getElementById('listaAmigos');
        listaAmigosElement.innerHTML = '';
        
        // Limpiar el resultado del sorteo
        const resultadoElement = document.getElementById('resultado');
        resultadoElement.innerHTML = '';
        
        // Limpiar mensaje de validación
        const mensajeValidacion = document.getElementById('mensajeValidacion');
        mensajeValidacion.innerHTML = '';
        mensajeValidacion.className = 'mensaje-validacion';
        
        // Limpiar estilos del campo de texto
        inputAmigo.className = 'input-name';
        
        // Enfocar automáticamente el campo de texto para empezar de nuevo
        inputAmigo.focus();
    }
}

/* ╔══════════════════════════════════════════════════════════════╗
   ║                    NUEVA FUNCIONALIDAD 2                    ║
   ║              VALIDACIÓN EN TIEMPO REAL                      ║
   ║  Fecha de implementación: [Actual]                          ║
   ║  Propósito: Validar texto mientras el usuario escribe      ║
   ╚══════════════════════════════════════════════════════════════╝ */

// [NUEVO] - Función para validar texto en tiempo real
function validarTextoEnTiempoReal() {
    // Obtener el campo de texto y su valor
    const inputAmigo = document.getElementById('amigo');
    const texto = inputAmigo.value;
    
    // Obtener el elemento del mensaje de validación
    const mensajeValidacion = document.getElementById('mensajeValidacion');
    
    // Si el campo está vacío, no mostrar mensaje
    if (texto === '') {
        mensajeValidacion.innerHTML = '';
        mensajeValidacion.className = 'mensaje-validacion';
        inputAmigo.className = 'input-name';
        return;
    }
    
    // [NUEVO] - Expresión regular para validar solo letras, espacios y acentos
    // Permite: a-z, A-Z, espacios, acentos (á, é, í, ó, ú, ñ, etc.)
    const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
    
    // Validar si el texto contiene solo letras y espacios
    if (regexSoloLetras.test(texto)) {
        // [NUEVO] - Texto válido: mostrar mensaje verde
        mensajeValidacion.innerHTML = '✓ Texto válido';
        mensajeValidacion.className = 'mensaje-validacion valido';
        inputAmigo.className = 'input-name valido';
    } else {
        // [NUEVO] - Texto inválido: mostrar mensaje rojo
        mensajeValidacion.innerHTML = '⚠ Solo se permiten letras y espacios';
        mensajeValidacion.className = 'mensaje-validacion error';
        inputAmigo.className = 'input-name error';
    }
}

/* ╔══════════════════════════════════════════════════════════════╗
   ║                    NUEVA FUNCIONALIDAD 3                    ║
   ║              FOCO AUTOMÁTICO EN CAMPO DE TEXTO              ║
   ║  Fecha de implementación: [Actual]                          ║
   ║  Propósito: Mejorar la experiencia de usuario              ║
   ╚══════════════════════════════════════════════════════════════╝ */

// [MEJORADO] - Función original con mejoras de foco automático
function agregarAmigo() {
    // [ORIGINAL] - Obtener la referencia al campo de texto del HTML usando su ID
    const inputAmigo = document.getElementById('amigo');
    
    // [ORIGINAL] - Obtener el valor del campo y eliminar espacios en blanco al inicio y final
    // trim() es importante para evitar nombres que solo contengan espacios
    const nombreAmigo = inputAmigo.value.trim();
    
    // [ORIGINAL] - VALIDACIÓN: Verificar que el campo no esté vacío
    if (nombreAmigo === '') {
        // [ORIGINAL] - Mostrar una alerta al usuario si no ingresó nada
        alert('Por favor, ingresa un nombre válido');
        // [ORIGINAL] - Salir de la función sin hacer nada más
        return;
    }
    
    // [NUEVO] - Validación adicional: verificar que no contenga caracteres inválidos
    const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
    if (!regexSoloLetras.test(nombreAmigo)) {
        alert('Solo se permiten letras y espacios. No se permiten números ni caracteres especiales.');
        return;
    }
    
    // [ORIGINAL] - Agregar el nombre al final del array usando push()
    // push() añade un elemento al final del array
    listaAmigos.push(nombreAmigo);
    
    // [ORIGINAL] - Limpiar el campo de texto para que el usuario pueda escribir el siguiente nombre
    inputAmigo.value = '';
    
    // [NUEVO] - Limpiar mensaje de validación después de agregar
    const mensajeValidacion = document.getElementById('mensajeValidacion');
    mensajeValidacion.innerHTML = '';
    mensajeValidacion.className = 'mensaje-validacion';
    inputAmigo.className = 'input-name';
    
    // [ORIGINAL] - Llamar a la función que actualiza la lista visual en la página
    actualizarListaAmigos();
    
    // [NUEVO] - Enfocar automáticamente el campo de texto para el siguiente nombre
    inputAmigo.focus();
}

/* ╔══════════════════════════════════════════════════════════════╗
   ║                    NUEVA FUNCIONALIDAD 4                    ║
   ║              AGREGAR CON TECLA ENTER                        ║
   ║  Fecha de implementación: [Actual]                          ║
   ║  Propósito: Permitir agregar nombres presionando Enter     ║
   ╚══════════════════════════════════════════════════════════════╝ */

// [NUEVO] - Función para manejar la tecla Enter
function manejarTeclaEnter(event) {
    // Verificar si la tecla presionada es Enter (código 13)
    if (event.key === 'Enter' || event.keyCode === 13) {
        // Prevenir el comportamiento por defecto (enviar formulario)
        event.preventDefault();
        
        // Llamar a la función agregarAmigo() para añadir el nombre
        agregarAmigo();
    }
}