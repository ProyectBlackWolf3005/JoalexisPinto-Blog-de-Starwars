import { useContext, useReducer, createContext } from "react";
import storeReducer, { initialStore } from "../store";

// Creamos el contexto global de la aplicación.
const StoreContext = createContext();

// Provider que comparte el store y dispatch con toda la app.
export function StoreProvider({ children }) {
    const [store, dispatch] = useReducer(storeReducer, initialStore());

    return (
        <StoreContext.Provider value={{ store, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}

// Hook personalizado para acceder al estado global.
export function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext);

    return { dispatch, store };
}

export default useGlobalReducer;