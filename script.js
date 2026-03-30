// ======== VARIABLES GLOBALES ========
let estadoQuiz = {
    tipo: 'sumas',
    completadas: 0,
    sumasCompletadas: 0,
    multiplicacionesCompletadas: 0,
    respuestasActuales: {},
};

let estadoMemoria = {
    cartas: [],
    primeraCartaVolteada: null,
    segundaCartaVolteada: null,
    paresEncontrados: 0,
    bloqueado: false,
};

// 🎁 MENSAJES PERSONALIZADOS PARA CADA PAR (6 MENSAJES)
const mensajesPersonalizados = [
    {
        emoji: "💜",
        texto: "ESOOOO hiciste unaaa\n\nsiempre estare orgulloso de ti\ny te apoyare en todas tus metas y sueños que tengas, nunca estaras sola de nuevo"
    },
    {
        emoji: "💜",
        texto: "BIIIIIEN MI KITTY BAT ESOOO\n\nTu sonrisa siempre la he amado mucho\nTe amo más con cada dia que pasamos juntos, te adoro muchisimo"
    },
    {
        emoji: "💜",
        texto: "eres la mejor novia\n\nContigo quiero construir\nuna hermosa vida a tu lado, donde podamos abrazarnos todo el dia mientras nos tiramos hate"
    },
    {
        emoji: "✨",
        texto: "ya casi terminas el juego jijiji 🔥\n\nEres mi persona favorita\n en todo el mundo que siempre quiero que este conmigo, por eso nunca te dejare"
    },
    {
        emoji: "✨",
        texto: "Vamooooos ya casiii\n\nTus ojos son los mas hermosos que pueden llegar a existir en el mundo\nNunca dejes de mirarme con ellos"
    },
    {
        emoji: "✨",
        texto: "Terminaste, esooooo\n\nFeliz aniversario mi amor\nEspero que pasemos todo el dia juntos riendonos como siempre, MUAAA, te amo"
    }
];

// Operaciones para el quiz
const sumas = [
    { a: 7, b: 5 },
    { a: 12, b: 8 },
    { a: 15, b: 9 },
    { a: 20, b: 13 },
    { a: 18, b: 25 }
];

const multiplicaciones = [
    { a: 6, b: 7 },
    { a: 8, b: 9 },
    { a: 12, b: 5 }
];

// ======== FUNCIONES DE NAVEGACIÓN ========
function irAlQuiz() {
    document.getElementById('inicio').classList.remove('activa');
    document.getElementById('quiz').classList.add('activa');
    
    estadoQuiz.tipo = 'sumas';
    estadoQuiz.completadas = 0;
    estadoQuiz.sumasCompletadas = 0;
    estadoQuiz.multiplicacionesCompletadas = 0;
    estadoQuiz.respuestasActuales = {};
    
    generarNuevaOperacion();
}

function irAMemoria() {
    document.getElementById('quiz').classList.remove('activa');
    document.getElementById('memoria').classList.add('activa');
    
    estadoMemoria = {
        cartas: [],
        primeraCartaVolteada: null,
        segundaCartaVolteada: null,
        paresEncontrados: 0,
        bloqueado: false,
    };
    
    inicializarMemoria();
}

function irAlInicio() {
    document.getElementById('memoria').classList.remove('activa');
    document.getElementById('inicio').classList.add('activa');
    document.getElementById('modal-victoria').classList.remove('mostrar');
}

// ======== FUNCIONES DEL QUIZ ========
function generarNuevaOperacion() {
    const input = document.getElementById('respuesta-input');
    const retroalimentacion = document.getElementById('retroalimentacion');
    
    input.value = '';
    input.focus();
    retroalimentacion.innerHTML = '';
    retroalimentacion.className = '';
    
    if (estadoQuiz.tipo === 'sumas') {
        const operacion = sumas[estadoQuiz.sumasCompletadas];
        document.getElementById('operacion').textContent = `${operacion.a} + ${operacion.b} = ?`;
        document.getElementById('titulo-quiz').textContent = '📝 Prueba de Sumas';
        document.getElementById('contador').textContent = estadoQuiz.sumasCompletadas + 1;
        document.getElementById('total').textContent = '5';
        estadoQuiz.respuestasActuales = operacion;
    } else {
        const operacion = multiplicaciones[estadoQuiz.multiplicacionesCompletadas];
        document.getElementById('operacion').textContent = `${operacion.a} × ${operacion.b} = ?`;
        document.getElementById('titulo-quiz').textContent = '🧮 Prueba de Multiplicaciones';
        document.getElementById('contador').textContent = estadoQuiz.multiplicacionesCompletadas + 1;
        document.getElementById('total').textContent = '3';
        estadoQuiz.respuestasActuales = operacion;
    }
    
    let porcentaje = 0;
    if (estadoQuiz.tipo === 'sumas') {
        porcentaje = (estadoQuiz.sumasCompletadas / 5) * 50;
    } else {
        porcentaje = 50 + (estadoQuiz.multiplicacionesCompletadas / 3) * 50;
    }
    document.getElementById('barra-relleno').style.width = porcentaje + '%';
}

function verificarRespuesta() {
    const respuesta = parseInt(document.getElementById('respuesta-input').value);
    const retroalimentacion = document.getElementById('retroalimentacion');
    
    let respuestaEsperada;
    if (estadoQuiz.tipo === 'sumas') {
        respuestaEsperada = estadoQuiz.respuestasActuales.a + estadoQuiz.respuestasActuales.b;
    } else {
        respuestaEsperada = estadoQuiz.respuestasActuales.a * estadoQuiz.respuestasActuales.b;
    }
    
    if (isNaN(respuesta)) {
        retroalimentacion.textContent = '⚠️ Por favor ingresa un número';
        retroalimentacion.className = 'incorrecto';
        return;
    }
    
    if (respuesta === respuestaEsperada) {
        retroalimentacion.textContent = '✅ ¡Correcto! ' + obtenerEmoji();
        retroalimentacion.className = 'correcto';
        
        if (estadoQuiz.tipo === 'sumas') {
            estadoQuiz.sumasCompletadas++;
            
            if (estadoQuiz.sumasCompletadas < 5) {
                setTimeout(() => {
                    generarNuevaOperacion();
                }, 800);
            } else {
                setTimeout(() => {
                    estadoQuiz.tipo = 'multiplicaciones';
                    generarNuevaOperacion();
                }, 800);
            }
        } else {
            estadoQuiz.multiplicacionesCompletadas++;
            
            if (estadoQuiz.multiplicacionesCompletadas < 3) {
                setTimeout(() => {
                    generarNuevaOperacion();
                }, 800);
            } else {
                setTimeout(() => {
                    irAMemoria();
                }, 800);
            }
        }
    } else {
        retroalimentacion.textContent = `❌ Incorrecto. La respuesta es ${respuestaEsperada}`;
        retroalimentacion.className = 'incorrecto';
        
        const input = document.getElementById('respuesta-input');
        input.value = '';
        
        setTimeout(() => {
            input.focus();
        }, 500);
    }
}

function obtenerEmoji() {
    const emojis = ['💜', '⚡', '🔮', '👑', '✨', '🖤'];
    return emojis[Math.floor(Math.random() * emojis.length)];
}

// ======== FUNCIONES DE MEMORIA ========
function inicializarMemoria() {
    const grid = document.getElementById('grid-cartas');
    grid.innerHTML = '';
    
    const pares = [
        { imagen: 'imagenes/milky1.jpg', id: 1 },
        { imagen: 'imagenes/milky1.jpg', id: 1 },
        { imagen: 'imagenes/milky2.jpg', id: 2 },
        { imagen: 'imagenes/milky2.jpg', id: 2 },
        { imagen: 'imagenes/milky3.jpg', id: 3 },
        { imagen: 'imagenes/milky3.jpg', id: 3 },
        { imagen: 'imagenes/milky4.jpg', id: 4 },
        { imagen: 'imagenes/milky4.jpg', id: 4 },
        { imagen: 'imagenes/milky5.jpg', id: 5 },
        { imagen: 'imagenes/milky5.jpg', id: 5 },
        { imagen: 'imagenes/milky6.jpg', id: 6 },
        { imagen: 'imagenes/milky6.jpg', id: 6 },
    ];
    
    estadoMemoria.cartas = mezclarArray(pares);
    
    estadoMemoria.cartas.forEach((carta, indice) => {
        const elemento = document.createElement('div');
        elemento.className = 'carta';
        elemento.dataset.id = indice;
        elemento.dataset.pareja = carta.id;
        
        elemento.innerHTML = `
            <div class="carta-atras">🖤</div>
            <div class="carta-frente">
                <img src="${carta.imagen}" alt="Carta" loading="lazy">
            </div>
        `;
        
        elemento.addEventListener('click', () => voltearCarta(indice), { passive: true });
        grid.appendChild(elemento);
    });
}

function mezclarArray(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function voltearCarta(indice) {
    if (estadoMemoria.bloqueado) return;
    
    const carta = document.querySelector(`[data-id="${indice}"]`);
    
    if (!carta || carta.classList.contains('volteada') || carta.classList.contains('encontrada')) {
        return;
    }
    
    // Voltear inmediatamente
    carta.classList.add('volteada');
    
    if (estadoMemoria.primeraCartaVolteada === null) {
        // Primera carta
        estadoMemoria.primeraCartaVolteada = indice;
    } else if (estadoMemoria.segundaCartaVolteada === null) {
        // Segunda carta
        estadoMemoria.segundaCartaVolteada = indice;
        
        // Bloquear para que no se puedan voltear más hasta verificar
        estadoMemoria.bloqueado = true;
        
        // ⚡ OPTIMIZACIÓN: Reducido de 600ms a 300ms para verificar sin lag
        setTimeout(() => {
            verificarPareja();
        }, 300);
    }
}

function verificarPareja() {
    const primeraCarta = document.querySelector(`[data-id="${estadoMemoria.primeraCartaVolteada}"]`);
    const segundaCarta = document.querySelector(`[data-id="${estadoMemoria.segundaCartaVolteada}"]`);
    
    if (!primeraCarta || !segundaCarta) return;
    
    const esPareja = estadoMemoria.cartas[estadoMemoria.primeraCartaVolteada].id === 
                     estadoMemoria.cartas[estadoMemoria.segundaCartaVolteada].id;
    
    if (esPareja) {
        // Es una pareja ✅
        primeraCarta.classList.add('encontrada');
        segundaCarta.classList.add('encontrada');
        primeraCarta.classList.remove('volteada');
        segundaCarta.classList.remove('volteada');
        
        estadoMemoria.paresEncontrados++;
        document.getElementById('pares-encontrados').textContent = estadoMemoria.paresEncontrados;
        
        // Mostrar modal personalizado por par
        mostrarModalPar(estadoMemoria.paresEncontrados - 1);
        
        if (estadoMemoria.paresEncontrados === 6) {
            setTimeout(() => {
                mostrarModalVictoria();
            }, 1500);
        }
    } else {
        // No es pareja ❌
        primeraCarta.classList.remove('volteada');
        segundaCarta.classList.remove('volteada');
    }
    
    // Resetear y desbloquear
    estadoMemoria.primeraCartaVolteada = null;
    estadoMemoria.segundaCartaVolteada = null;
    estadoMemoria.bloqueado = false;
}

// 🎁 MOSTRAR MODAL PERSONALIZADO POR PAR
function mostrarModalPar(indice) {
    const modal = document.getElementById('modal-par');
    const mensaje = mensajesPersonalizados[indice];
    
    document.getElementById('texto-modal').textContent = mensaje.texto;
    document.querySelector('.emoji-modal').textContent = mensaje.emoji;
    
    modal.classList.add('mostrar');
}

// ✕ CERRAR MODAL DEL PAR
function cerrarModalPar() {
    const modal = document.getElementById('modal-par');
    modal.classList.remove('mostrar');
}

// Cerrar modal al presionar ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('modal-par');
        if (modal.classList.contains('mostrar')) {
            cerrarModalPar();
        }
    }
});

function mostrarModalVictoria() {
    const modal = document.getElementById('modal-victoria');
    const mensaje = document.getElementById('mensaje-victoria');
    
    const mensajesFinales = [
        "Eres increíble mi niña 🌟\nGracias por siempre acompañarme y ser la mujer mas increible en todo el mundo🖤",
        "ESOOOOO!! lo lograste\nTe amo más de lo que piensas y siempre te lo demosrare y te amare 💜",
        "Eres la mejor novia del mundo,\nMi corazón y mi ser siempre estaran contigo sin importar que, siempre estare a tu lado",
        "Ganaste ESOOOOO!!! 🏆\nCada momento contigo es especial y nunca me ire de tu lado este solo es el comienzo de nuestra vida juntos",
        "Felicidades mi vidaaa\nEres la razon por la cual me he esforzado tanto en esta vida, porque eres mi vida",
        "Completaste todo, felicidades mi amor💎\nMi amor por ti nunca tendra fin y siempre te llenare la caras de picos"
    ];
    
    mensaje.textContent = mensajesFinales[Math.floor(Math.random() * mensajesFinales.length)];
    modal.classList.add('mostrar');
}

function reiniciarJuego() {
    estadoMemoria = {
        cartas: [],
        primeraCartaVolteada: null,
        segundaCartaVolteada: null,
        paresEncontrados: 0,
        bloqueado: false,
    };
    
    document.getElementById('pares-encontrados').textContent = '0';
    inicializarMemoria();
}

// Prevenir acciones de contexto en las cartas
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.carta')) {
        e.preventDefault();
    }
}, false);