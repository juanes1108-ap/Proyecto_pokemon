import { useEffect, useState } from "react";

import PokemonCard from "../components/PokemonCard";

import { getPokemons } from "../services/pokemonService";   



function Home() {

    const pokemonsHardCoded = [
        {
            name: "Pikachu",
            type: "Electrico",
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
        },

        {
            name: "Charmander",
            type: "Fuego",
            image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
        }];

    const [pokemons, setPokemons] = useState([]);

    const [search, setSearch] = useState("");


    const [loading, setLoading] = useState(true);



    useEffect(() => {


        loadPokemon();


    }, []);


    const filterPokemon = (pokemonName: any) => {

        setSearch(pokemonName); 

        loadPokemon();

    }


    const loadPokemon = async () => {


        const data = await getPokemons(151);

        let dataFiltered;

        if(search === '')
            dataFiltered = data;
        else
            dataFiltered = data.filter((pokemon: any) =>
                pokemon.name.toLowerCase().includes(search.toLowerCase())
            );

        setPokemons(dataFiltered);


        setLoading(false);


    }



    if (loading) {

        return <h2>Cargando pokemons...</h2>

    }



    return (

        <div className="container mt-4">


            <h1>
                🎮 Pokédex
            </h1>

            <input
                type="text"
                className="form-control mb-4"
                placeholder="Buscar Pokémon..."
                value={search}
                onChange={(e) => filterPokemon(e.target.value)}
            />



            <div className="row">
                {
                    pokemons.map((pokemon: any) => (


                        <div
                            className="col-md-3"
                            key={pokemon.id}
                        >


                            <PokemonCard
                            id={pokemon.id}
                            name={pokemon.name}
                            image={pokemon.image}
                            type={pokemon.type}
/>


                        </div>


                    ))


                }



            </div>


        </div>


    )


}


export default Home;