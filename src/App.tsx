import "./App.css";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import MainLayout from "./layout/MainLayout";
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />}></Route>
      </Route>
    </Routes>
  );
}

export default App;
