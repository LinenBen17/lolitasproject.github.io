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

const ICON_SAD_1 = {
    imageUrl: 'images/lolita_sad1.png',
    imageWidth: 120,
    imageHeight: 150,
    imageAlt: 'Sad Lolita Icon'
}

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
async function notifyNewVisitor() {
    const d = await getDeviceInfo();

    sendTelegram([
        'Ingresó un nuevo visitante a la página de Lolita 🐾',
        '',
        'Información del dispositivo:',
        `Tipo: ${d.tipo}`,
        `Marca: ${d.marca}`,
        `Modelo: ${d.modelo}`,
        `Sistema Operativo: ${d.sistema} ${d.versionSistema}`,
        `Navegador: ${d.navegador} ${d.versionNavegador}`,
        `Resolución: ${d.resolucion}`,
        `Idioma: ${d.idioma}`,
        `Zona Horaria: ${d.zonaHoraria}`,
        `Núcleos: ${d.nucleos}`,
        `Memoria aproximada: ${d.memoria}`
    ].join('\n'));
}

// -----------------------------------------------------
// Información del dispositivo
// -----------------------------------------------------

async function getDeviceInfo() {
    const r = new UAParser().getResult();

    const uaData = navigator.userAgentData;

    let marca = r.device.vendor || 'Desconocida';
    let modelo = r.device.model || 'Desconocido';
    let sistema = r.os.name || 'Desconocido';
    let versionSistema = r.os.version || '';
    let navegador = r.browser.name || 'Desconocido';
    let versionNavegador = r.browser.version || '';
    let tipo = r.device.type || 'desktop';

    // Información avanzada mediante Client Hints
    if (uaData) {
        try {
            const hints = await uaData.getHighEntropyValues([
                'model',
                'platform',
                'platformVersion',
                'fullVersionList',
                'formFactors'
            ]);

            if (hints.model) {
                modelo = hints.model;
            }

            if (hints.platform) {
                sistema = hints.platform;
            }

            if (hints.platformVersion) {
                versionSistema = hints.platformVersion;
            }

            if (hints.formFactors?.length) {
                tipo = hints.formFactors[0].toLowerCase();
            }

            // Mejorar identificación del navegador
            const browser = hints.fullVersionList?.find(b =>
                /Google Chrome|Microsoft Edge|Opera/i.test(b.brand)
            );

            if (browser) {
                navegador = browser.brand;
                versionNavegador = browser.version;
            }

            // Corregir marca cuando se identifica el modelo
            if (modelo !== 'Desconocido') {
                if (/Samsung/i.test(modelo)) marca = 'Samsung';
                else if (/Pixel/i.test(modelo)) marca = 'Google';
                else if (/Xiaomi|Redmi|POCO/i.test(modelo)) marca = 'Xiaomi';
                else if (/Motorola/i.test(modelo)) marca = 'Motorola';
            }

        } catch (error) {
            console.warn('Error obteniendo información avanzada:', error);
        }
    }

    return {
        tipo,
        marca,
        modelo,
        sistema,
        versionSistema,
        navegador,
        versionNavegador,
        resolucion: `${screen.width}x${screen.height}`,
        idioma: navigator.language || '',
        zonaHoraria: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
        nucleos: navigator.hardwareConcurrency || 'No disponible',
        memoria: navigator.deviceMemory
            ? `${navigator.deviceMemory} GB`
            : 'No disponible'
    };
}

// -----------------------------------------------------
// Inicio global
// -----------------------------------------------------
$(document).ready(notifyNewVisitor);
