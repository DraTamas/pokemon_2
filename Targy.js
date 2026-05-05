export default class Targy {
    constructor(x, y, tipus) {
        this.x = x;
        this.y = y;
        this.tipus = tipus;

        this.pont = this.getPont();

        this.elem = document.createElement("div");
        this.elem.classList.add("targy");

        this.setKep();
    }

    setKep() {
        const kepek = {
            pokeball: "kepek/Ball.webp",
            greatball: "kepek/GreatBall.webp",
            ultraball: "kepek/UltraBall.webp"
        };

        const kep = kepek[this.tipus];

        this.elem.style.backgroundImage = `url(${kep})`;
        this.elem.style.backgroundSize = "contain";
        this.elem.style.backgroundRepeat = "no-repeat";
        this.elem.style.backgroundPosition = "center";
    }

    getPont() {
        switch (this.tipus) {
            case "pokeball": return 10;
            case "greatball": return 20;
            case "ultraball": return 50;
        }
    }

    megjelenit(parent) {
        parent.appendChild(this.elem);
        this.elem.style.left = this.x + "px";
        this.elem.style.top = this.y + "px";
    }

    eltuntet() {
        this.elem.remove();
    }
}