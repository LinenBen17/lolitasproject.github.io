// =====================================================
// INDEX.JS — Slide 1: Lolita
// Bienvenida, pancita, recuerdo del primer beso,
// dejar rastro y recuerdos de nombres especiales.
// (usa common.js, que debe cargarse antes)
// =====================================================

// -----------------------------------------------------
// Configuración del slide
// -----------------------------------------------------
const TUMMY_PRESSES_TO_UNLOCK = 3;
const NICKNAME_PLACEHOLDER = 'Ej.:linen_ben, aaesquite, jmvo_';

const SPECIAL_NICKNAMES = [
    'mariachepa',
    'jennifer',
    'melissa',
    'jennifer melissa velasquez ochoa'
];

// -----------------------------------------------------
// Inicio
// -----------------------------------------------------
$(document).ready(function () {
    showWelcomeAlert();
    document.getElementById('tummy').addEventListener('click', pressTummy);
});


// =====================================================
// BIENVENIDA
// =====================================================
function showWelcomeAlert() {
    Swal.fire({
        title: '¡Bienvenida a Lolita\'s Project! 🐾',
        html: '¡Gracias por visitarnos! Estoy realmente contento de que hayas accedido. Antes de que veas el contenido, ' +
            'hago la advertencia de que este sitio web contiene recuerdos y experiencias personales que pueden ser sensibles ' +
            'para algunas personas. Así mismo, si eres tú la protagonista de estos recuerdos (sabes quién eres J) te pido no te ' +
            'molestes por este sitio hecho unicamente para compartir mi nostalgia y recuerdos contigo de la mejor manera que sé, ' +
            'programando. Te invito a explorar con respeto y consideración. ¡Disfruta tu visita! 🐾' +
            '<br><br>PD: Si ya has ingresado anteriormente, <a href="#" onclick="recordMe(); return false;"><b><u>presiona aquí para recordarme quién eres🐾</u></b></a>',
        imageUrl: 'images/lolita_letter.png',
        imageWidth: 150,
        imageHeight: 150,
        confirmButtonText: 'Entendido',
    });
}


// =====================================================
// PANCITA + RECUERDO "PRIMER BESO"
// =====================================================
function pressTummy() {
    const count = Number(localStorage.getItem('tummyPressCount') || 0) + 1;
    localStorage.setItem('tummyPressCount', count);

    if (count < TUMMY_PRESSES_TO_UNLOCK) return;

    localStorage.setItem('firstKissUnlocked', true);

    Swal.fire({
        title: '¡Gracias por acariciar mi pancita!',
        text: '¡Me has hecho muy feliz! 🐾💕',
        ...ICON_SUCCESS,
        confirmButtonText: 'Acabas de desbloquear un recuerdo...',
    }).then(() => {
        showFirstKissMemory();
        localStorage.setItem('tummyPressCount', 0); // Reinicia el contador
    });
}

function showFirstKissMemory() {
    Swal.fire({
        showCancelButton: true,
        imageUrl: 'images/firstkiss.jpg',
        imageHeight: 'auto',
        imageAlt: 'Primer Beso',
        confirmButtonText: 'Lo recuerdo...',
        cancelButtonText: 'No lo recuerdo :/',
    }).then((result) => {
        if (result.isConfirmed) {
            showFirstKissRemembered().then(notifyMe);
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            showFirstKissNotRemembered().then(notifyMe);
        }
    });
}

function showFirstKissRemembered() {
    return Swal.fire({
        title: '¡Mi olfato no falla, sabía que lo recordarías! 🐾💕',
        ...ICON_SUCCESS,
        showConfirmButton: true,
    });
}

function showFirstKissNotRemembered() {
    return Swal.fire({
        title: 'Está bien, quizás no eres a quien olfateé.',
        html: 'Aunque hay lugares que aún se viven con mucha nostalgia, como la nostalgia de <b>un primer beso</b>... U otras cosas, ¿No lo crées?🐾',
        ...ICON_WARNING,
        showConfirmButton: true,
    });
}


// =====================================================
// DEJAR RASTRO (después de desbloquear el recuerdo)
// =====================================================
function notifyMe() {
    if (localStorage.getItem('firstKissUnlocked') !== 'true') {
        showMemoryLockedAlert();
        return;
    }

    sendTelegram('El visitante que desbloqueó el recuerdo pero aún no ha dejado su rastro🐾');
    askForTrail();
}

function showMemoryLockedAlert() {
    Swal.fire({
        title: '¡Aún no has desbloqueado el recuerdo que encontré excavando!🐾',
        text: '¡Resuelve el acertijo! Te doy una pista, amo que acaricien mi pancita',
        ...ICON_WARNING_2,
        footer: 'Lee con atención...',
        confirmButtonText: 'Entendido',
    });
}

function askForTrail() {
    Swal.fire({
        title: 'Ingresa tu Nickname, Usuario, Nombre o Correo',
        input: 'text',
        inputLabel: 'Déjame tu rastro🐾, te encontraré, lo prometo...',
        inputPlaceholder: NICKNAME_PLACEHOLDER,
    }).then((result) => {
        if (result.isConfirmed && result.value.trim() !== '') {
            sendTelegram(`El visitante que desbloqueó el recuerdo dejó su rastro: ${result.value} 🐾`);
        } else {
            showNoTrailAlert();
        }
    });
}

function showNoTrailAlert() {
    Swal.fire({
        title: '¡Oh no! Parece que no ingresaste ningún rastro.',
        text: 'Por favor, inténtalo de nuevo cuando estés listo para dejarme tu rastro.',
        ...ICON_WARNING_2,
        confirmButtonText: 'Entendido',
    });
}


// =====================================================
// RECORDAR AL VISITANTE (nombres especiales)
// Se mantiene global porque se llama desde el onclick del HTML
// =====================================================
function recordMe() {
    Swal.fire({
        title: 'Ingresa el Nombre con el que te Conozco...🐾',
        input: 'text',
        inputPlaceholder: NICKNAME_PLACEHOLDER,
    }).then((result) => {
        if (!result.isConfirmed || result.value.trim() === '') return;

        const nickname = result.value;
        sendTelegram(`El visitante que recordó su rastro dejó su rastro: ${nickname} 🐾`);

        if (isSpecialNickname(nickname)) {
            showSpecialWelcome().then(showDieForUMemory);
        } else {
            sendTelegram('El visitante NO dejó su rastro, o no es la persona que tienes en la lista de nicknames especiales 🐾');
            showNotSpecialAlert();
        }
    });
}

function isSpecialNickname(nickname) {
    return SPECIAL_NICKNAMES.includes(nickname.trim().toLowerCase());
}

function showSpecialWelcome() {
    return Swal.fire({
        title: '¡Mi olfato no falla, sabía que eras tú! 🐾💕',
        text: '¡Me has hecho muy feliz! 🐾💕',
        ...ICON_SUCCESS,
        confirmButtonText: 'Acabas de desbloquear un recuerdo...',
        showConfirmButton: true,
    });
}

function showNotSpecialAlert() {
    Swal.fire({
        title: '¡Oh no! Parece que no estás en la lista de <b>Nombres especiales.</b>',
        text: 'Por favor, intenta ingresando un nombre ingresado anteriormente, o si eres tú la protagonista de estos recuerdos, intenta con alguno de tus nombres🐾',
        ...ICON_WARNING_2,
        confirmButtonText: 'Entendido',
    });
}


// =====================================================
// RECUERDO "DIE FOR U"
// =====================================================
function showDieForUMemory() {
    Swal.fire({
        showCancelButton: true,
        imageUrl: 'images/die_for_u_meli_barcode.jpeg',
        imageHeight: 'auto',
        imageAlt: 'Die For U Meli Barcode',
        text: '(Escanealo desde Spotify App)',
        confirmButtonText: 'Lo recuerdo...',
        cancelButtonText: 'No lo recuerdo :/',
    }).then((result) => {
        if (result.isConfirmed) {
            sendTelegram('El visitante recordó el recuerdo de la canción "Die For U" de Meli Velasquez 🐾');
            showDieForURemembered();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
            sendTelegram('El visitante NO recordó el recuerdo de la canción "Die For U" de Meli Velasquez 🐾');
            showDieForUNotRemembered();
        }
    });
}

function showDieForURemembered() {
    Swal.fire({
        title: '¡Mi olfato no falla, sabía que lo recordarías! 🐾💕',
        ...ICON_SUCCESS,
        showConfirmButton: true,
    });
}

function showDieForUNotRemembered() {
    Swal.fire({
        title: 'Está bien, quizás no eres a quien olfateé.',
        html: 'Pero, ¿Sabías que escuchar La <b>canción en pareja</b> modifica la temperatura en zonas como la frente, mejillas, punta de la nariz y dedos? Curioso, ¿No lo crees? 🐾',
    });
}
