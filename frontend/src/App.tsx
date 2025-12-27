import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import Analysis from './pages/Analysis';
import Playground from './pages/Playground';
import History from './pages/History';
import Statistics from './pages/Statistics';
import NotFound from './pages/NotFound';
import { AnalysisProvider } from './context/AnalysisContext';
import { HistoryProvider } from './context/HistoryContext';
import { StatisticsProvider } from './context/StatisticsContext';

function App() {
  return (
    <Router>
      <AnalysisProvider>
        <HistoryProvider>
          <StatisticsProvider>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/analysis" element={<Analysis />} />
                <Route path="/playground" element={<Playground />} />
                <Route path="/history" element={<History />} />
                <Route path="/statistics" element={<Statistics />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </StatisticsProvider>
        </HistoryProvider>
      </AnalysisProvider>
    </Router>
  );
}

export default App;
