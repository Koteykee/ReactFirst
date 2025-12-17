import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Header } from "./components/Header/Header";
import { HomeView } from "./views/HomeView";
import { CatView } from "./views/CatView";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/cat/:id" element={<CatView />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
