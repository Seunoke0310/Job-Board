import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PostJob from "./components/PostJob";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/auth" element={<AuthPage />} />
          {/* Add more routes here if needed */}
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;



