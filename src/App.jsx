import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Destiny from './pages/Destiny';
import Crisis from './pages/Crisis';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destiny" element={<Destiny />} />
      <Route path="/crisis" element={<Crisis />} />
    </Routes>
  );
}

export default App;
