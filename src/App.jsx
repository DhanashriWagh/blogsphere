import AppRoutes from "./routes/AppRoutes";
import './index.css';
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";

function App() {
  return (
    <>
     <div>
       <Navbar />
       <AppRoutes />
       <Footer />
     </div>
    </>
  )
}

export default App;
