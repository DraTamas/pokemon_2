index.js: program belépési pontja
pédányosítjuk a játékteret


Services.js
példányosítjuk a services osztályt 
Jatekos.js
adattagok: élet: int, pont: int, helyzet: (x: int, y: int), hatizsak:[], kep(Pokemon): string
tagfüggvények:
megjelenit()
targyFelvesz() - itt kerül be a hátizsákba, pontszámítás
setHelyzet(dx,dy) - ez kiszámolja a játékos helyzetét 
getNev()
getPont()

Jatekter.js

ez példányosítja a jatekost, infot, targyat
adattagok: meret:(szelesseg: int, magassag: int)
tagfüggvények:
mozgatas() - itt mozgatjuk a jatekost
init() - beállítjuk a játékos(és a tárgyak) kezdő pozícióit

Info.js

Targy.js: pozicio()

Funkciók:

Nyilakkal irányítható játékos
800x600 játéktér
Véletlenszerű Pokéballok
Tárgyak:
Pokéball: +10
Great Ball: +20
Ultra Ball: +50
Ütközés alapú gyűjtés
Pontszám + info panel
Balra/jobbra tükrözött sprite