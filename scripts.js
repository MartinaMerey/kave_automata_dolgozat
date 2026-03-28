const ermek = [100, 300, 500];

let egyenleg = 0;

function frissitKijelzo(egyenleg) {
    let egyenlegLesz = document.getElementById("egyenleg_b");
    /*egyenlegLesz.textContent = `EGYENLEG: ${egyenleg} Ft`;*/
    egyenlegLesz.textContent = egyenleg;

}

for (let index = 0; index < ermek.length; index++) {
    const erme = ermek[index];
    const ermebutton = document.createElement("button");
    ermebutton.textContent = `${erme} Ft`;
    ermebutton.addEventListener('click', function () {
        egyenleg += erme;
        frissitKijelzo(egyenleg);
    });
    const mileszez = document.querySelector("#egyenleg");
    mileszez.appendChild(ermebutton);
}



const kavek = [{ nev: "Espresso", ar: 300 },
{ nev: "Dupla Espresso", ar: 450 },
{ nev: "Latte", ar: 800 },
{ nev: "Capuccino", ar: 790 },
{ nev: "Növényi tej", ar: 300 },]

let kivalasztottKave = 0;

function gombokGeneralasa() {
    const kavekDoboz = document.getElementById("kavek");
    for (let index = 0; index < kavek.length; index++) {
        const kavePeldany = kavek[index];
        const kavebutton = document.createElement("button");
        kavebutton.style.display = 'block';
        kavebutton.textContent = `${kavePeldany.nev} - ${kavePeldany.ar} Ft`;
        kavekDoboz.appendChild(kavebutton);


        kavebutton.addEventListener('click', function () {
            const kivalsztottakJsValt = document.querySelectorAll(".kivalasztott");
            for (let i = 0; i < kivalsztottakJsValt.length; i++) {
                kivalsztottakJsValt[i].classList.remove("kivalasztott");
            }
            kavebutton.classList.add("kivalasztott");

            kivalasztottKave = kavePeldany;
        });
    }


}

gombokGeneralasa();



const rendelbutton = document.createElement("button");
rendelbutton.textContent = "Rendelés"
rendelbutton.style.display = 'block';
document.body.appendChild(rendelbutton);

rendelbutton.addEventListener('click', rendel);

function rendel() {
    console.log(egyenleg, kivalasztottKave);
    console.log(kivalasztottKave.ar);
    console.log(egyenleg >= kivalasztottKave.ar);

    if (kivalasztottKave == 0) {
        alert("HIBA, nem vettél semmit")
        return
    }

    if (egyenleg >= kivalasztottKave.ar) {
        egyenleg -= kivalasztottKave.ar;
        frissitKijelzo();
        alert(`Jó választást! Készül a ${kivalasztottKave.nev}.`);
    }
    else {
        alert("Nem elég!!!");
    }

}



/*

Hozz létre egy kivalasztottKave nevű változót, amelynek kezdőértéke null. Ez tárolja majd a kiválasztott kávé objektumát 
— a null azt jelenti, hogy még semmi sincs kiválasztva. 
Amikor a felhasználó rákattint egy kávégombra, írd felül ezt a változót magával a kávé objektummal 
(pl. { nev: "Latte", ar: 500 }).

Írj egy rendel() nevű függvényt! Első lépésként ellenőrizd, hogy van-e egyáltalán kiválasztott kávé — 
ha a kivalasztottKave értéke null, írj ki egy hibaüzenetet és lépj ki a függvényből. 
Ha nem null, a kávé neve és ára közvetlenül elérhető: kivalasztottKave.nev és kivalasztottKave.ar.

A rendel() függvényen belül ellenőrizd, hogy az egyenleg elég-e a kiválasztott kávé árához (kivalasztottKave.ar). 
Ha nem elég, írj ki egy hibaüzenetet és ne csinálj mást. Ha igen, vond le az árat az egyenlegből, frissítsd a kijelzőt, 
és írj ki egy sikeres üzenetet, például: „Jó választást! Készül a Latte." — a nevet a kivalasztottKave.nev-ből vedd!

Sikeres rendelés után állítsd vissza a kivalasztottKave-t null-ra, és vedd le a kivalasztott CSS osztályt az összes kávégombról. Az index.html-ben adj hozzá egy „Rendelés" feliratú gombot, amelynek onclick eseménye a rendel() függvényt hívja, és egy <p id="uzenet"> elemet, ahova az üzenetek kerülnek.

*/