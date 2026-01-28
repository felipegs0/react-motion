import "./App.css";
import { Routes, Route } from 'react-router'

import Card from "./components/Card";
import Button from "./components/Button";
import Variants from "./components/Variants";
import Unmounting from "./components/Unmounting";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Card />} />
      <Route path="/button" element={<Button />} />
      <Route path="/variants" element={<Variants />} />
      <Route path="/unmounting" element={<Unmounting />}/>
    </Routes>
  );
}

export default App;
