import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"


import Navbar from "./components/Navbar"


import Home from "./pages/Home"
import Artwork from "./pages/Artwork"
import Props from "./pages/Props"


function App() {

  return (
    <BrowserRouter>

      <Navbar />


      <Routes>

        <Route
          path="/"
          element={<Home />}
        />


        <Route
          path="/artwork"
          element={<Artwork />}
        />


        <Route
          path="/props"
          element={<Props />}
        />


      </Routes>


    </BrowserRouter>
  )
}


export default App