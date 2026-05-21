// Obtenemos favoritos guardados en el navegador.
const getSavedFavorites = () => {
    const savedFavorites = localStorage.getItem("star-wars-favorites");

    if (savedFavorites) {
        return JSON.parse(savedFavorites);
    }

    return [];
};

// Guardamos favoritos en el navegador.
const saveFavorites = (favorites) => {
    localStorage.setItem("star-wars-favorites", JSON.stringify(favorites));
};

// Estado inicial global de la aplicación.
export const initialStore = () => {
    return {
        people: [],
        planets: [],
        vehicles: [],
        favorites: getSavedFavorites(),
        error: null
    };
};

// Reducer principal.
export default function storeReducer(store, action = {}) {
    switch (action.type) {
        case "set_people":
            return {
                ...store,
                people: action.payload
            };

        case "set_planets":
            return {
                ...store,
                planets: action.payload
            };

        case "set_vehicles":
            return {
                ...store,
                vehicles: action.payload
            };

        case "set_error":
            return {
                ...store,
                error: action.payload
            };

        case "add_favorite": {
            const exists = store.favorites.some(
                (favorite) =>
                    favorite.uid === action.payload.uid &&
                    favorite.type === action.payload.type
            );

            if (exists) {
                return store;
            }

            const updatedFavorites = [...store.favorites, action.payload];
            saveFavorites(updatedFavorites);

            return {
                ...store,
                favorites: updatedFavorites
            };
        }

        case "remove_favorite": {
            const updatedFavorites = store.favorites.filter(
                (favorite) =>
                    favorite.uid !== action.payload.uid ||
                    favorite.type !== action.payload.type
            );

            saveFavorites(updatedFavorites);

            return {
                ...store,
                favorites: updatedFavorites
            };
        }

        default:
            return store;
    }
}