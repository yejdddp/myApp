import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { ReservationProvider } from './context/ReservationContext';
import CompletePage from './pages/CompletePage';
import GameListPage from './pages/GameListPage';
import HomePage from './pages/HomePage';
import ReservePage from './pages/ReservePage';
import './styles/global.css';

const App = () => {
  return (
    <ReservationProvider>
      <BrowserRouter>
        <Layout>
          {/* [조건-라우터] React Router로 4개 URL 화면을 구성했습니다. /, /teams/:teamId/games, /reserve/:gameId, /complete */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/teams/:teamId/games" element={<GameListPage />} />
            <Route path="/reserve/:gameId" element={<ReservePage />} />
            <Route path="/complete" element={<CompletePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ReservationProvider>
  );
};

export default App;
