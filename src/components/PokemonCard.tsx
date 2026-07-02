import { useNavigate } from "react-router-dom";

interface pokInter {
    id: number,
    name: string,
    image: string,
    type: string
}

function PokemonCard({ id, name, image, type }: pokInter) {

    const navigate = useNavigate();

    return (

        <div
            className="card m-2"
            onClick={() => navigate(`/pokemon/${id}`)}
            style={{ cursor: "pointer" }}
        >

            <img
                src={image}
                className="card-img-top"
            />

            <div className="card-body">
                <h3>{name}</h3>
                <p>Tipo: {type}</p>
            </div>

        </div>

    )

}

export default PokemonCard;