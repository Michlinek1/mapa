function getCurrentDate() {
    const data = new Date();
    let dzien = String(data.getDate()).padStart(2, '0');
    let miesiac = String(data.getMonth() + 1).padStart(2, '0');
    let rok = data.getFullYear();

    const ostatnidzien = new Date(rok, data.getMonth() + 1, 0).getDate();
    
    return `od ${dzien}-${miesiac}-${rok} do ${ostatnidzien}-${miesiac}-${rok}`;
}

function hideBiletyType(selectedType) {
    const types = ['bilety-typ-dwadzi', 'bilety-typ-siedemdzi', 'bilety-typ-dziewie'];

    types.forEach(type => {
        const element = document.getElementsByClassName(type)[0];
        if (type === selectedType) {
            element.style.display = 'block';
        } else {
            element.style.display = 'none';
        }
    });
}

function showPopup() {
    document.getElementById("popup-dodany").style.display = "block";
    setTimeout(() => {
        document.getElementById("popup-dodany").style.display = "none";
    }, 1000);
}

function showPopupError() {
    document.getElementById('popup-error').style.display = 'block';
    setTimeout(() => {
        document.getElementById('popup-error').style.display = 'none';
    }, 1000);
}

function showPopupErrorName() {
    document.getElementById('popup-error-name').style.display = 'block';
    setTimeout(() => {
        document.getElementById('popup-error-name').style.display = 'none';
    }, 1000);
}
function addToTheCart() {
    const allButtons = document.querySelectorAll('button.ticket-btn');
    allButtons.forEach(button => {
        if (!['dwadziescia', 'siedemdziesiat-piec', 'dziewiedziesiat'].includes(button.id)) {
            button.onclick = () => {
                let bilety = JSON.parse(localStorage.getItem('bilety')) || [];
                bilety.push(button.value);
                localStorage.setItem('bilety', JSON.stringify(bilety));
                updateTicketCount();
                showPopup();
            };
        }
    });
}

function updateTicketCount() {
    const koszykh1 = document.getElementById('koszyk-lista');
    const bilety = JSON.parse(localStorage.getItem('bilety')) || [];
    koszykh1.innerHTML = `Ilość biletów: ${bilety.length}`;
}

function setupEventListeners() {
    document.getElementById('dwadziescia').addEventListener('click', () => hideBiletyType('bilety-typ-dwadzi'));
    document.getElementById('siedemdziesiat-piec').addEventListener('click', () => hideBiletyType('bilety-typ-siedemdzi'));
    document.getElementById('dziewiedziesiat').addEventListener('click', () => hideBiletyType('bilety-typ-dziewie'));

    const allButtons = document.querySelectorAll('button.ticket-btn');
    allButtons.forEach(button => {
        if (!['dwadziescia', 'siedemdziesiat-piec', 'dziewiedziesiat'].includes(button.id)) {
            button.addEventListener('click', () => showPopup());
        }
    });

    const toggleBtn = document.getElementById('toggleSidebar');
    const sidebar = document.getElementById('sidebar');

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    const h1Wieksza = document.getElementById('wieksza');
    const h1Mniejsza = document.getElementById('mniejsza');

    let currentFontSize = parseFloat(window.getComputedStyle(document.body).fontSize); 
    h1Wieksza.addEventListener('click', () => {
        currentFontSize += 1; 
        document.body.style.fontSize = `${currentFontSize}px`; 
    });

    h1Mniejsza.addEventListener('click', () => {
        currentFontSize -= 1; 
        document.body.style.fontSize = `${currentFontSize}px`; 
    });

    const saveButton = document.getElementById('przycisk');
    saveButton.addEventListener('click', saveTicket);
}

function saveTicket() {
    const imie = document.getElementById('imie').value.trim();
    const nazwisko = document.getElementById('nazwisko').value.trim();
    const bilety = JSON.parse(localStorage.getItem('bilety')) || [];

    if (imie === '' || nazwisko === '') {
        showPopupErrorName();
        return false;
    }
    if (bilety.length === 0) {
        showPopupError();
        return false;
    }

    const qrCodeContainer = document.createElement('div');
    const qr = new QRCode(qrCodeContainer, {
        text: imie + ' ' + nazwisko + ' ' + bilety.join(', '),
        width: 256,
        height: 256,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H,
    });
    const qrCanvas = qrCodeContainer.querySelector('canvas');
    const qrImageUrl = qrCanvas.toDataURL('image/png');

    const ticketDetails = [
        "\u00A9 Bilet autobusowy Piszczac",
        "====================",
        `Okres waznocci: ${getCurrentDate()}`,
        "Cena Biletu: 12zł",
        `Imie i nazwisko: ${imie} ${nazwisko}`,
        `Ilosc biletow: ${bilety.length}`,
        `Typ biletow: ${bilety.join(', ')}`
    ];

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Twój Bilet", 105, 20, { align: "center" });

    doc.setDrawColor(0, 0, 0);
    doc.line(20, 25, 190, 25);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    let y = 40;
    ticketDetails.forEach(line => {
        doc.text(line, 20, y);
        y += 10;
    });

    doc.addImage(qrImageUrl, "PNG", 20, y, 50, 50);
    y += 60;

    doc.setFontSize(10);
    doc.text("Dziekujemy za zakup biletu!", 105, 280, { align: "center" });

    doc.save("bilet.pdf");
    localStorage.clear();
}

document.addEventListener('DOMContentLoaded', () => {
    updateTicketCount();
    addToTheCart();
    setupEventListeners();
});