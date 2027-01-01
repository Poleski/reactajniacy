import { createBrowserRouter, RouterProvider } from "react-router";
import { init, setKeyMap } from '@noriginmedia/norigin-spatial-navigation-core';
import "./App.css";
import Main from "./components/Main";
import Board from "./components/boards/Board";
import BossBoard from "./components/boards/BossBoard";
import GameForm from "./components/form/GameForm";
import { action } from "./components/router/action";
import { loader } from "./components/router/loader";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Main />,
        children: [
            {
                index: true,
                element: <GameForm />,
                action,
            },
            {
                path: "game/:type/:set/:seed",
                element: <Board coop={false} />,
                loader,
            },
            {
                path: "boss/:type/:set/:seed",
                element: <BossBoard />,
                loader,
            },
            {
                path: "coop/:type/:set/:seed",
                element: <Board coop={true} />,
                loader,
            },
            {
                path: "bosscoop/:type/:set/:seed/:player",
                element: <BossBoard />,
                loader,
            },
        ],
    },
]);

init({
    debug: false,
    visualDebug: false
});

setKeyMap({
    left: [37, 100],
    right: [39, 102],
    up: [38, 98],
    down: [40, 104],
    enter: [13, 101]
})

export default function App() {
    return <RouterProvider router={router} />;
}
