import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import Studio from './pages/Studio';
import Editor from './pages/Editor';
import Portfolio from './pages/Portfolio';
import Booking from './pages/Booking';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="studio" element={<Studio />} />
          <Route path="editor" element={<Editor />} />
          <Route path="beats" element={<Studio />} /> {/* Recycles Studio for now, can be split later */}
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="booking" element={<Booking />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
