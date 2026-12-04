import { RoulettePage } from './pages/RoulettePage'
import './App.css'
import { Routes, Route } from 'react-router';
import { PlanPage } from './pages/PlanPage';
import { Nav } from './components/Nav';

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<RoulettePage />} />
        <Route path="/plan" element={<PlanPage />} />
      </Routes>
    </>
  );
}

export default App

