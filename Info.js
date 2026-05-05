export default class Info {
    constructor() {
        this.elem = document.getElementById("info");
    }

    frissit(jatekos) {
        this.elem.innerHTML = `
            <p>Név: ${jatekos.getNev()}</p>
            <p>Pont: ${jatekos.getPont()}</p>
        `;
    }
}