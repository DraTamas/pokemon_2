export default class Services {

    static async getPokemonSprites(name = "gyarados") {
        try {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

            if (!res.ok) {
                throw new Error("API hiba");
            }

            const data = await res.json();

            return {
                front: data.sprites.front_default,
                back: data.sprites.back_default
            };

        } catch (err) {
            console.error("Pokémon betöltési hiba:", err);
            
            return {
                front: "",
                back: ""
            };
        }
    }
}