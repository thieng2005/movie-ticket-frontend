import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Movies from "./pages/Movies";

import { Routes, Route } from "react-router-dom";

function App(){

return(

<>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/movies" element={<Movies/>}/>

</Routes>

<Footer/>

</>

);

}

export default App;