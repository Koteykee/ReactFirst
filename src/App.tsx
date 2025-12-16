import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import { Header } from "./components/Header/Header";
import { HomeView } from "./views/HomeView/HomeView";
import { CatView } from "./views/CatView";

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
