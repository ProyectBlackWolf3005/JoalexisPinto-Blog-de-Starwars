import { Link } from "react-router-dom";
import { useGlobalReducer } from "../hooks/useGlobalReducer";

// Barra de navegación principal.
export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();

    const removeFavorite = (uid, type) => {
        dispatch({
            type: "remove_favorite",
            payload: { uid, type }
        });
    };

    return (
        <nav className="navbar navbar-light bg-light px-4">
            <div className="container">
                <Link to="/">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg"
                        alt="Star Wars"
                        className="navbar-logo"
                    />
                </Link>

                <div className="dropdown">
                    <button
                        className="btn btn-primary dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        Favoritos{" "}
                        <span className="badge text-bg-secondary">
                            {store.favorites.length}
                        </span>
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end">
                        {store.favorites.length === 0 ? (
                            <li>
                                <span className="dropdown-item text-muted">
                                    No hay favoritos
                                </span>
                            </li>
                        ) : (
                            store.favorites.map((favorite) => (
                                <li
                                    key={`${favorite.type}-${favorite.uid}`}
                                    className="dropdown-item d-flex justify-content-between align-items-center gap-2"
                                >
                                    <Link
                                        to={`/single/${favorite.type}/${favorite.uid}`}
                                        className="text-decoration-none text-dark"
                                    >
                                        {favorite.name}
                                    </Link>

                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        type="button"
                                        onClick={() =>
                                            removeFavorite(
                                                favorite.uid,
                                                favorite.type
                                            )
                                        }
                                    >
                                        🗑
                                    </button>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};