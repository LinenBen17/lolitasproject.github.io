// =====================================================
// DATES.JS — Slide 2: Fechas importantes
// Una casilla por número; cada fecha correcta abre un recuerdo.
// (usa common.js, que debe cargarse antes)
// =====================================================

// -----------------------------------------------------
// CONFIGURACIÓN DE LAS FECHAS (DATE_EGGS)
// -----------------------------------------------------
// Formato: DDMMAAAA (solo números, sin separadores).
// Para agregar un recuerdo nuevo, copia un bloque y cámbiale los datos.
//   - date:     la fecha que desbloquea el recuerdo
//   - title:    título de la alerta
//   - text:     texto (acepta HTML: <b>, <br>, etc.)
//   - image:    (opcional) imagen del recuerdo. Si no hay, sale Lolita feliz
//   - imageWidth / imageHeight / imageAlt: (opcionales) tamaño y texto alternativo
//                de la imagen. Sin ellos: alto automático y alt = title
//   - button:   (opcional) texto del botón
//   - telegram: (opcional) mensaje que te llega a Telegram
//   - onConfirm: (opcional) función que se ejecuta DESPUÉS de que presionen
//                el botón. Recibe (egg, fecha). Si no la pones, no pasa nada.

const DATE_EGGS = [
    {
        date: '08032021', // <-- CAMBIA ESTA FECHA
        title: 'Ups! Parece que mi olfato está fallando. Estoy tratando encontrar este recuerdo aún...🐾',
        text: 'Olfateando: 08/03/2021',
        button: 'Esperaré...🐾',
        telegram: 'El visitante desbloqueó el recuerdo de la fecha 08/03/2021 🐾',
        image: 'images/lolita_question.png',
        imageWidth: 120,
        imageHeight: 150,
        imageAlt: 'Recuerdo de la fecha 08/03/2021',
    },
    {
        date: '20062006', // <-- CAMBIA ESTA FECHA
        title: 'Un día que Lolita nunca olvida 🐾',
        text: '20/06/2006 eh, también es un día que guardo y guardaré en mi corazón. ¿Y cómo no sería especial? Si es el día en que el amor de mi vida llegó al mundo<3🐾.',
        button: 'Ver recuerdo💕',
        telegram: 'El visitante desbloqueó el recuerdo de la fecha 20/06/2006 🐾',
        onConfirm: () => {
            //abrir nueva pestaña con un link
            window.open('https://linenben17.github.io/HappyBirthdayProject', '_blank');
            sendTelegram('El visitante abrió el recuerdo de la fecha 20/06/2006 🐾');
        }
    },
    {
        date: '17112006', // <-- CAMBIA ESTA FECHA
        title: 'Un recuerdo que Lolita creyó haber perdido...🐾',
        text: '¿17/11/2006? jsjs, pensé que no era una fecha importante para ti... Anyway, ¿Sabes por qué me dolió tanto?',
        button: 'Ver recuerdo...',
        telegram: 'El visitante desbloqueó el recuerdo de la fecha 17/11/2006 🐾',
        // Imagen personalidada tamaño y ancho
        image: 'images/lolita_sad1.jpg',
        imageAlt: 'Recuerdo de la fecha 17/11/2006',
        imageWidth: 150,
        imageHeight: 150,
        onConfirm: () => {
            //abrir nueva pestaña con un link
            window.open('images/linen_birthday.jpg', '_blank');
            sendTelegram('El visitante abrió el recuerdo de la fecha 17/11/2006 🐾');
        }
    },
    // {
    //     date: 'DDMMAAAA',
    //     title: '...',
    //     text: '...',
    //     image: 'images/....jpg',
    //     // sin onConfirm: solo muestra el recuerdo
    // },
];

// Cómo se agrupan las casillas: [día, mes, año] = [2, 2, 4]
const DATE_GROUPS = [2, 2, 4];

// -----------------------------------------------------
// Inicio
// -----------------------------------------------------
$(document).ready(initDateBoxes);


// =====================================================
// CASILLAS: una por número
// =====================================================
function initDateBoxes() {
    const wrap = document.getElementById('date-boxes');
    const submitBtn = document.getElementById('date-submit');

    // Genera las casillas: [__][__] / [__][__] / [__][__][__][__]
    DATE_GROUPS.forEach((size, g) => {
        if (g > 0) {
            const sep = document.createElement('span');
            sep.className = 'text-2xl font-bold text-amber-400 px-1';
            sep.textContent = '/';
            wrap.appendChild(sep);
        }
        for (let i = 0; i < size; i++) {
            const box = document.createElement('input');
            box.type = 'text';
            box.inputMode = 'numeric';
            box.maxLength = 1;
            box.autocomplete = 'off';
            box.className = 'date-box';
            box.setAttribute('aria-label', 'Dígito de la fecha');
            wrap.appendChild(box);
        }
    });

    const boxes = Array.from(wrap.querySelectorAll('.date-box'));

    boxes.forEach((box, i) => {
        // Solo números y avanza a la siguiente casilla
        box.addEventListener('input', () => {
            box.value = box.value.replace(/\D/g, '').slice(-1);
            if (box.value && i < boxes.length - 1) boxes[i + 1].focus();
        });

        box.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !box.value && i > 0) {
                boxes[i - 1].value = '';
                boxes[i - 1].focus();
            } else if (e.key === 'ArrowLeft' && i > 0) {
                boxes[i - 1].focus();
            } else if (e.key === 'ArrowRight' && i < boxes.length - 1) {
                boxes[i + 1].focus();
            } else if (e.key === 'Enter') {
                checkDate(boxes, wrap);
            }
        });

        // Pegar una fecha completa (ej. 14022020) rellena todas las casillas
        box.addEventListener('paste', (e) => {
            e.preventDefault();
            const digits = (e.clipboardData.getData('text') || '').replace(/\D/g, '');
            digits.split('').slice(0, boxes.length - i).forEach((d, k) => {
                boxes[i + k].value = d;
            });
            boxes[Math.min(i + digits.length, boxes.length - 1)].focus();
        });
    });

    submitBtn.addEventListener('click', () => checkDate(boxes, wrap));
}


// =====================================================
// VALIDACIÓN Y DESBLOQUEO
// =====================================================
function checkDate(boxes, wrap) {
    const entered = boxes.map((b) => b.value).join('');

    sendTelegram(`El visitante intentó desbloquear un recuerdo con la fecha ${entered} 🐾`);

    if (entered.length < boxes.length) {
        shakeBoxes(wrap);
        Swal.fire({
            title: 'Aún faltan números en la fecha 🐾',
            text: 'Completa todas las casillas para que pueda olfatear.',
            ...ICON_WARNING_2,
            confirmButtonText: 'Entendido',
        });
        return;
    }

    const egg = DATE_EGGS.find((e) => e.date === entered);

    if (!egg) {
        shakeBoxes(wrap);
        Swal.fire({
            title: 'Mmm, mi olfato no detecta nada con esa fecha 🐾',
            text: 'Prueba con otra fecha importante...',
            ...ICON_WARNING_2,
            confirmButtonText: 'Entendido',
        });
        return;
    }

    unlockDateEgg(egg, entered);
}

function unlockDateEgg(egg, enteredDate) {
    const formatted = `${enteredDate.slice(0, 2)}/${enteredDate.slice(2, 4)}/${enteredDate.slice(4)}`;
    sendTelegram(egg.telegram || `El visitante desbloqueó el recuerdo de la fecha ${formatted} 🐾`);

    Swal.fire({
        title: egg.title,
        html: egg.text,
        ...(egg.image
            ? {
                imageUrl: egg.image,
                imageWidth: egg.imageWidth,           // si no lo pones, SweetAlert usa su tamaño por defecto
                imageHeight: egg.imageHeight || 'auto',
                imageAlt: egg.imageAlt || egg.title,
            }
            : ICON_SUCCESS),
        confirmButtonText: egg.button || 'Lo guardo en mi corazón 🐾',
    }).then((result) => {
        // Acción opcional: solo si presionó el botón de confirmar
        if (result.isConfirmed && typeof egg.onConfirm === 'function') {
            egg.onConfirm(egg, enteredDate);
        }
    });
}

function shakeBoxes(wrap) {
    wrap.classList.remove('shake');
    void wrap.offsetWidth; // reinicia la animación si se repite
    wrap.classList.add('shake');
}