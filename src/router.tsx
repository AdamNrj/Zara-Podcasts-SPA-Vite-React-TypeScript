import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import EpisodeDetail from "./pages/EpisodeDetail";
import Home from "./pages/Home";
import PodcastDetail from "./pages/PodcastDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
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

export default router;
