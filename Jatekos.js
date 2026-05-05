export default class Jatekos {
    constructor(nev, x, y) {
        this.nev = nev;
        this.elet = 100;
        this.pont = 0;
        this.x = x;
        this.y = y;
        this.hatizsak = [];

        this.irany = "down";

        this.elem = document.createElement("div");
        this.elem.classList.add("jatekos");
    }

    megjelenit(parent) {
        parent.appendChild(this.elem);
        this.frissit();
    }

    frissit() {
        this.elem.style.left = this.x + "px";
        this.elem.style.top = this.y + "px";
    }

    setIrany(irany) {
        this.irany = irany;
    }

    setSprite(spritek) {

        let kep = spritek.front;

       
        if (this.irany === "up") {
            kep = spritek.back;
            this.elem.style.transform = "scaleX(1)";
        }

      
        if (this.irany === "down") {
            kep = spritek.front;
            this.elem.style.transform = "scaleX(1)";
        }

        if (this.irany === "right") {
            kep = spritek.front;
            this.elem.style.transform = "scaleX(-1)";
        }

        if (this.irany === "left") {
            kep = spritek.front;
            this.elem.style.transform = "scaleX(1)";
        }

        this.elem.style.backgroundImage = `url(${kep})`;
        this.elem.style.backgroundSize = "cover";
        this.elem.style.backgroundPosition = "center";
    }

    setHelyzet(dx, dy, maxW, maxH) {
        this.x += dx;
        this.y += dy;

        const MERET = 80;

        this.x = Math.max(0, Math.min(this.x, maxW - MERET));
        this.y = Math.max(0, Math.min(this.y, maxH - MERET));

        this.frissit();
    }

    targyFelvesz(targy) {
        this.hatizsak.push(targy);
        this.pont += targy.pont;
    }

    getNev() {
        return this.nev;
    }

    getPont() {
        return this.pont;
    }
}