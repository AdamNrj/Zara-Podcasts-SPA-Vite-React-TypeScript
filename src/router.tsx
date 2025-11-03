import { createBrowserRouter, Outlet } from "react-router-dom";
import Header from "./components/Header";
import EpisodeDetail from "./pages/EpisodeDetail";
import Home from "./pages/Home";
import PodcastDetail from "./pages/PodcastDetail";

function Shell() {
  return (
    <>
      <Header />
      <main className="container" style={{ paddingTop: "1.25rem" }}>
        <Outlet />
      </main>
    </>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Shell />,
    children: [
      { index: true, element: <Home /> },
      { path: "podcast/:podcastId", element: <PodcastDetail /> },
      {
        path: "podcast/:podcastId/episode/:episodeId",
        element: <EpisodeDetail />,
      },
    ],
  },
]);
