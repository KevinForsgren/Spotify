import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import "./index.css";
import App from "./App.jsx";
import { Hero } from "./components/Pages";
import { ErrorPage } from "./components/Error";
import { LikedPage, PlaylistPage } from "./components/Playlist/";
import { SpotifyAuth } from "./components/Login";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { path: "/", element: <Hero /> },
            { path: "/playlists", element: <PlaylistPage /> },
            { path: "/liked", element: <LikedPage /> },
        ],
    },
    { path: "*", element: <ErrorPage /> },
    { path: "/auth", element: <SpotifyAuth />,
        children: [
            
        ]
     },
]);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
