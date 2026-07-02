import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPokemonById } from "../services/pokemonService";

function PokemonDetail() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [pokemon, setPokemon] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadPokemon();

    }, [id]);

    const loadPokemon = async () => {

        const data = await getPokemonById(id!);

        setPokemon(data);

        setLoading(false);

    }

    if (loading) {
        return <h2>Cargando...</h2>
    }

    return (

        <div className="container mt-4">

            <button className="btn btn-secondary mb-3" onClick={() => navigate("/")}>
                ⬅ Volver
            </button>

            <h1>Pokemon information</h1>

            <img src={pokemon.image} style={{ width: "200px" }} />

            <p>Nombre: {pokemon.name}</p>
            <p>Peso: {pokemon.weight}</p>
            <p>Altura: {pokemon.height}</p>
            <p>Tipo: {pokemon.type}</p>

        </div>

    )

}

export default PokemonDetail;