import { RouterProvider } from "react-router/dom";
import { router } from "./app.routes";
import "./features/shared/styles/global.scss";
import { AuthProvider } from "./features/Auth/auth.context";
import { SongContextprovider } from "./features/home/Song.context";

function App() {

  return (
    <AuthProvider>
      <SongContextprovider>
        <RouterProvider router={router} />
      </SongContextprovider>
    </AuthProvider>
    
  )
}

export default App
