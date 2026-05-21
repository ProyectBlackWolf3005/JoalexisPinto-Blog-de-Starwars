import { useEffect } from "react";
import { useGlobalReducer } from "../hooks/useGlobalReducer";
import { CardItem } from "../components/CardItem";

// Página principal del blog de Star Wars.
export const Home = () => {
    const { store, dispatch } = useGlobalReducer();

    // Función reutilizable para consultar datos desde SWAPI.
    const fetchData = async (endpoint, actionType) => {
        try {
            const response = await fetch(`https://www.swapi.tech/api/${endpoint}`);

            if (!response.ok) {
                return;
            }

            const data = await response.json();

            dispatch({
                type: actionType,
                payload: data.results
            });
        } catch {
            dispatch({
                type: "set_error",
                payload: "No se pudieron cargar algunos datos. Intenta recargar la página."
            });
        }
    };

    // Cargamos datos al iniciar la página.
    useEffect(() => {
        fetchData("people", "set_people");
        fetchData("planets", "set_planets");
        fetchData("vehicles", "set_vehicles");
    }, []);

    return (
        <section className="container py-4">
            <h1 className="page-title mb-4">Blog de Star Wars</h1>

            {store.error && (
                <div className="alert alert-danger" role="alert">
                    {store.error}
                </div>
            )}

            <h2 className="section-title">Personajes</h2>
            <div className="card-scroll mb-5">
                {store.people.map((person) => (
                    <CardItem
                        key={`people-${person.uid}`}
                        item={person}
                        type="people"
                    />
                ))}
            </div>

            <h2 className="section-title">Planetas</h2>
            <div className="card-scroll mb-5">
                {store.planets.map((planet) => (
                    <CardItem
                        key={`planets-${planet.uid}`}
                        item={planet}
                        type="planets"
                    />
                ))}
            </div>

            <h2 className="section-title">Vehículos</h2>
            <div className="card-scroll mb-5">
                {store.vehicles.map((vehicle) => (
                    <CardItem
                        key={`vehicles-${vehicle.uid}`}
                        item={vehicle}
                        type="vehicles"
                    />
                ))}
            </div>
        </section>
    );
};