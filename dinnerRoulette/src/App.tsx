import { RoulettePage } from './pages/RoulettePage'
import './App.css'
import { Routes, Route } from 'react-router';
import { PlanPage } from './pages/PlanPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<RoulettePage />} />
      <Route path="/plan" element={<PlanPage />} />
    </Routes>
  );
}

export default App

