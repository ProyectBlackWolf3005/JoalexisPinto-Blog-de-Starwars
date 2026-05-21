import { Link } from "react-router-dom";
import { useGlobalReducer } from "../hooks/useGlobalReducer";

// Tarjeta reutilizable para personajes, planetas y vehículos.
export const CardItem = ({ item, type }) => {
    const { store, dispatch } = useGlobalReducer();

    // Verificamos si el elemento ya está en favoritos.
    const isFavorite = store.favorites.some(
        (favorite) =>
            favorite.uid === item.uid &&
            favorite.type === type
    );

    // Alterna entre agregar o eliminar favorito.
    const toggleFavorite = () => {
        if (isFavorite) {
            dispatch({
                type: "remove_favorite",
                payload: {
                    uid: item.uid,
                    type: type
                }
            });

            return;
        }

        dispatch({
            type: "add_favorite",
            payload: {
                uid: item.uid,
                name: item.name,
                type: type
            }
        });
    };

    const getImageUrl = () => {
        if (type === "people") {
            return `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/characters/${item.uid}.jpg`;
        }

        if (type === "planets") {
            return `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/planets/${item.uid}.jpg`;
        }

        if (type === "vehicles") {
            return `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/vehicles/${item.uid}.jpg`;
        }

        return "https://placehold.co/400x200?text=Star+Wars";
    };

    return (
        <div className="card star-card">
            <img
                src={getImageUrl()}
                className="card-img-top star-card-img"
                alt={item.name}
                onError={(event) => {
                    event.currentTarget.src =
                        "https://placehold.co/400x200?text=Star+Wars";
                }}
            />

            <div className="card-body">
                <h5 className="card-title">{item.name}</h5>

                <div className="d-flex justify-content-between align-items-center mt-4">
                    <Link to={`/single/${type}/${item.uid}`}>
                        <button className="btn btn-outline-primary">
                            Ver más
                        </button>
                    </Link>

                    <button
                        className={`btn favorite-btn ${
                            isFavorite ? "favorite-active" : ""
                        }`}
                        type="button"
                        onClick={toggleFavorite}
                    >
                        ♥
                    </button>
                </div>
            </div>
        </div>
    );
};