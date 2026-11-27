import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import MoviesDetailsPage from "./pages/MovieDetailsPage";
import Reviews from "./components/Reviews";
import Cast from "./components/Cast";

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/movies" element={<MoviesPage/>}/>
        <Route path="/movies/:movieId" element={<MoviesDetailsPage/>}>
          <Route path="reviews" element={<Reviews/>}/>
          <Route path="cast" element={<Cast/>}/>
        </Route>
        <Route path="*" element={<HomePage/>}/>
      </Routes>
    </div>
  );
}

export default App;
