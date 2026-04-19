let pPont = 0;
let gPont = 0;

function jatek(valasztas) {
    const lehetosegek = ['ko', 'papir', 'ollo'];
    const gep = lehetosegek[Math.floor(Math.random() * 3)];
    
    let eredmeny = "";
    const uzenetElem = document.getElementById('uzenet');

    if (valasztas === gep) {
        eredmeny = "Döntetlen! 🤝";
        uzenetElem.style.color = "white";
    } else if (
        (valasztas === 'ko' && gep === 'ollo') || 
        (valasztas === 'papir' && gep === 'ko') || 
        (valasztas === 'ollo' && gep === 'papir')
    ) {
        eredmeny = "Nyertél! 🎉";
        pPont++;
        uzenetElem.style.color = "#4ecca3";
    } else {
        eredmeny = "Vesztettél! 💀";
        gPont++;
        uzenetElem.style.color = "#e94560";
    }

    // Kiírás a képernyőre
    document.getElementById('uzenet').innerText = 
        `Te: ${fordit(valasztas)} vs. Gép: ${fordit(gep)} | ${eredmeny}`;
    
    // Itt frissítjük a számokat a képernyőn
    document.getElementById('jatekos_pont').innerText = pPont;
    document.getElementById('gep_pont').innerText = gPont;
}

function fordit(szo) {
    if (szo === 'ko') return "Kő";
    if (szo === 'papir') return "Papír";
    if (szo === 'ollo') return "Olló";
}

// ÚJRAKEZDÉS
function reset() {
    pPont = 0;
    gPont = 0;
    // Visszaírjuk a nullákat a HTML-be
    document.getElementById('jatekos_pont').innerText = "0";
    document.getElementById('gep_pont').innerText = "0";
    // Alaphelyzetbe állítjuk az üzenetet
    document.getElementById('uzenet').innerText = "Kattints egy képre!";
    document.getElementById('uzenet').style.color = "#4ecca3";
}