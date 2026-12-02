// =====================================================
// COMMON.JS — Cosas compartidas por todos los slides
// (debe cargarse PRIMERO)
// =====================================================

// -----------------------------------------------------
// Configuración de Telegram
// -----------------------------------------------------
const TELEGRAM_TOKEN = '8394572537:AAEVlV1GkO0_th_6wkJ7USq_jKhebg12pko';
const TELEGRAM_CHAT_ID = '-5203773176';

// -----------------------------------------------------
// Íconos de Lolita reutilizables (se usan con spread: ...ICON_SUCCESS)
// -----------------------------------------------------
const ICON_SUCCESS = {
    imageUrl: 'images/lolita-success.png',
    imageWidth: 120,
    imageHeight: 150,
    imageAlt: 'Success Lolita Icon'
};

const ICON_WARNING = {
    imageUrl: 'images/lolita-warning.png',
    imageWidth: 120,
    imageHeight: 150,
    imageAlt: 'Warning Lolita Icon'
};

const ICON_WARNING_2 = {
    imageUrl: 'images/lolita-warning2.png',
    imageWidth: 120,
    imageHeight: 150,
    imageAlt: 'Warning Lolita Icon'
};

// -----------------------------------------------------
// Telegram
// -----------------------------------------------------
function sendTelegram(text) {
    return fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text })
    })
        .then(res => res.json())
        .catch(console.error);
}

// Avisa que entró un visitante nuevo a la página
function notifyNewVisitor() {
    const d = getDeviceInfo();

    sendTelegram([
        'Ingresó un nuevo visitante a la página de Lolita️ 🐾',
        '',
        'Información del dispositivo:',
        `Tipo: ${d.tipo}`,
        `Marca: ${d.marca}`,
        `Modelo: ${d.modelo}`,
        `Sistema Operativo: ${d.sistema} ${d.versionSistema}`,
        `Navegador: ${d.navegador} ${d.versionNavegador}`,
        `Resolución: ${d.resolucion}`,
        `Idioma: ${d.idioma}`,
        `Zona Horaria: ${d.zonaHoraria}`
    ].join('\n'));
}

// -----------------------------------------------------
// Información del dispositivo
// -----------------------------------------------------
function getDeviceInfo() {
    const r = new UAParser().getResult();

    return {
        tipo: r.device.type || 'desktop',
        marca: r.device.vendor || 'desconocida',
        modelo: r.device.model || 'desconocido',
        sistema: r.os.name || 'desconocido',
        versionSistema: r.os.version || '',
        navegador: r.browser.name || 'desconocido',
        versionNavegador: r.browser.version || '',
        resolucion: `${screen.width}x${screen.height}`,
        idioma: navigator.language || '',
        zonaHoraria: Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    };
}

// -----------------------------------------------------
// Inicio global
// -----------------------------------------------------
$(document).ready(notifyNewVisitor);
