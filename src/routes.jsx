// Configuración principal de rutas de la aplicación.
import {
    createBrowserRouter,
    createRoutesFromElements,
    Route
} from "react-router-dom";

import { Layout } from "./pages/Layout";
import { Home } from "./pages/Home";
import { Single } from "./pages/Single";

export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route
            path="/"
            element={<Layout />}
            errorElement={<h1>Página no encontrada</h1>}
        >
            <Route index element={<Home />} />
            <Route path="/single/:type/:uid" element={<Single />} />
        </Route>
    )
);