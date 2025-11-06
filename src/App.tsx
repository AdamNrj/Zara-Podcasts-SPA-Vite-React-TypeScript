import { RouterProvider } from "react-router-dom";
import { PlayerProvider, PodcastProvider } from "./context";
import { router } from "./router";

export const App = () => {
  return (
    <PodcastProvider>
      <PlayerProvider>
        <RouterProvider router={router} />
      </PlayerProvider>
    </PodcastProvider>
  );
};

export default App;
