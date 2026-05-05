import Jatekos from "./Jatekos.js";
import Targy from "./Targy.js";
import Info from "./Info.js";
import Services from "./Services.js";

export default class Jatekter {
    constructor(szelesseg, magassag, targyDb) {
        this.meret = { szelesseg, magassag };
        this.targyDb = targyDb;

        this.palya = document.getElementById("palya");
        this.targyak = [];
    }

    async init() {
        this.jatekos = new Jatekos("Ash", 50, 50);
        this.info = new Info();

        this.jatekos.megjelenit(this.palya);

        this.spritek = await Services.getPokemonSprites("gyarados");
        this.jatekos.setSprite(this.spritek);

        const tipusok = ["pokeball", "greatball", "ultraball"];

        for (let i = 0; i < this.targyDb; i++) {

            const pos = this.randomPozicio(30);

            const tipus =
                tipusok[Math.floor(Math.random() * tipusok.length)];

            const targy = new Targy(pos.x, pos.y, tipus);

            targy.megjelenit(this.palya);
            this.targyak.push(targy);
        }

        this.info.frissit(this.jatekos);
        this.mozgatas();
    }

    randomPozicio(offset = 30) {
        return {
            x: Math.random() * (this.meret.szelesseg - offset),
            y: Math.random() * (this.meret.magassag - offset)
        };
    }

    utkozes(jatekos, targy, meret = 40) {
        return (
            Math.abs(jatekos.x - targy.x) < meret &&
            Math.abs(jatekos.y - targy.y) < meret
        );
    }

    mozgatas() {
        document.addEventListener("keydown", (e) => {

            let dx = 0;
            let dy = 0;

            switch (e.key) {
                case "ArrowUp":
                    dy = -10;
                    this.jatekos.setIrany("up");
                    break;

                case "ArrowDown":
                    dy = 10;
                    this.jatekos.setIrany("down");
                    break;

                case "ArrowLeft":
                    dx = -10;
                    this.jatekos.setIrany("left");
                    break;

                case "ArrowRight":
                    dx = 10;
                    this.jatekos.setIrany("right");
                    break;
            }

            this.jatekos.setHelyzet(
                dx,
                dy,
                this.meret.szelesseg,
                this.meret.magassag
            );

            this.jatekos.setSprite(this.spritek);

            this.ellenorizUtkzes();
            this.info.frissit(this.jatekos);
        });
    }

    ellenorizUtkzes() {
        this.targyak = this.targyak.filter(targy => {

            const utkozik = this.utkozes(this.jatekos, targy);

            if (utkozik) {
                this.jatekos.targyFelvesz(targy);
                targy.eltuntet();
                return false;
            }

            return true;
        });
    }
}