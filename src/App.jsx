
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from './Components/Layout';
import Home from './Pages/Home';
import MovieDetails from './Pages/MovieDetails';

const App = () => {
  return (
    <>
    <BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="movie/:id" element={<MovieDetails />} />
    </Route>
  </Routes>
</BrowserRouter>
    </>
  )
}

export default App