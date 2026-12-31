import { Link,Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import DeparturePage from "./pages/DeparturePage";
import ArrivalPage from "./pages/ArrivalPage";
function App() {
  return (
    <>
      <nav className="flex justify-between bg-slate-800 px-8 py-4 text-white">
        <Link to="/" className="text-xl font-bold">
          홈페이지
        </Link>
        <Link to="/DeparturePage" className="hover:text-sky-300">
          출발 정보
        </Link>
        <Link to="/ArrivalPage" className="hover:text-sky-300">
          도착 정보
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/DeparturePage" element={<DeparturePage />} />
        <Route path="/ArrivalPage" element={<ArrivalPage />} />
      </Routes>
    </>
  );
}

export default App;
