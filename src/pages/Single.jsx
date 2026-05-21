import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// Vista de detalle para personajes, planetas y vehículos.
export const Single = () => {
    const { type, uid } = useParams();

    const [details, setDetails] = useState(null);
    const [error, setError] = useState("");
    const [homeworldName, setHomeworldName] = useState("");

    const labels = {
        name: "Nombre",
        gender: "Género",
        skin_color: "Color de piel",
        hair_color: "Color de cabello",
        eye_color: "Color de ojos",
        height: "Altura",
        mass: "Peso",
        birth_year: "Año de nacimiento",
        homeworld: "Planeta natal",
        climate: "Clima",
        surface_water: "Agua superficial",
        diameter: "Diámetro",
        rotation_period: "Periodo de rotación",
        terrain: "Terreno",
        gravity: "Gravedad",
        orbital_period: "Periodo orbital",
        population: "Población",
        model: "Modelo",
        manufacturer: "Fabricante",
        cost_in_credits: "Costo",
        length: "Longitud",
        max_atmosphering_speed: "Velocidad máxima",
        crew: "Tripulación",
        passengers: "Pasajeros",
        cargo_capacity: "Capacidad de carga",
        consumables: "Consumibles",
        vehicle_class: "Clase"
    };

    const translations = {
        male: "Masculino",
        female: "Femenino",
        "n/a": "No aplica",
        none: "Ninguno",
        unknown: "Desconocido",

        blue: "Azul",
        red: "Rojo",
        yellow: "Amarillo",
        green: "Verde",
        brown: "Marrón",
        grey: "Gris",
        gray: "Gris",
        black: "Negro",
        white: "Blanco",
        blond: "Rubio",
        fair: "Claro",
        light: "Claro",
        gold: "Dorado",

        temperate: "Templado",
        arid: "Árido",
        tropical: "Tropical",
        frozen: "Congelado",
        humid: "Húmedo",
        standard: "Estándar",

        grasslands: "Praderas",
        mountains: "Montañas",
        desert: "Desierto",
        jungle: "Jungla",
        swamp: "Pantano",
        forest: "Bosque",
        ocean: "Océano",
        rocky: "Rocoso",
        barren: "Yermo",
        cityscape: "Ciudad",

        wheeled: "Con ruedas",
        starfighter: "Caza estelar",

        day: "día",
        days: "días",
        month: "mes",
        months: "meses",
        year: "año",
        years: "años"
    };

    // Traduce valores genéricos sin alterar nombres propios o modelos.
    const translateValue = (key, value) => {
        if (typeof value !== "string") {
            return value;
        }

        if (key === "name" || key === "model" || key === "manufacturer") {
            return value;
        }

        let translatedValue = value;

        Object.entries(translations).forEach(([english, spanish]) => {
            const regex = new RegExp(`\\b${english}\\b`, "gi");
            translatedValue = translatedValue.replace(regex, spanish);
        });

        return translatedValue;
    };

    const fetchHomeworld = async (url) => {
        try {
            const response = await fetch(url);

            if (!response.ok) {
                return;
            }

            const data = await response.json();
            setHomeworldName(data.result.properties.name);
        } catch {
            setHomeworldName("");
        }
    };

    const fetchDetails = async () => {
        try {
            const response = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);

            if (!response.ok) {
                throw new Error("No se pudo cargar el detalle.");
            }

            const data = await response.json();
            const properties = data.result.properties;

            setDetails(properties);

            if (properties.homeworld) {
                fetchHomeworld(properties.homeworld);
            }
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, [type, uid]);

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{error}</div>

                <Link to="/" className="btn btn-primary">
                    Volver al inicio
                </Link>
            </div>
        );
    }

    if (!details) {
        return (
            <div className="container py-5">
                <p>Cargando información...</p>
            </div>
        );
    }

    return (
        <section className="container py-5">
            <div className="detail-card">
                <div className="detail-info">
                    <h1 className="page-title">{details.name}</h1>

                    <p>
                        Aquí puedes revisar la información disponible de este
                        elemento dentro de la base de datos de Star Wars.
                    </p>
                </div>
            </div>

            <div className="detail-grid mt-4">
                {Object.entries(details)
                    .filter(
                        ([key]) =>
                            key !== "created" &&
                            key !== "edited" &&
                            key !== "url" &&
                            key !== "films" &&
                            key !== "vehicles" &&
                            key !== "starships" &&
                            key !== "pilots"
                    )
                    .map(([key, value]) => (
                        <div className="detail-item" key={key}>
                            <h5>{labels[key] || key}</h5>

                            <p>
                                {key === "homeworld"
                                    ? homeworldName || "Cargando..."
                                    : translateValue(key, value)}
                            </p>
                        </div>
                    ))}
            </div>

            <Link to="/" className="btn btn-primary mt-4">
                Volver al inicio
            </Link>
        </section>
    );
};