import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";

function App() {
  return (
    <BrowserRouter>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        padding: "2rem"
      }}>
        
        <h1 style={{
          marginBottom: "2rem"
        }}>
          Anggap Aja Olshop
        </h1>

        <div style={{
          maxWidth: "600px",
          width: "100%",
          textAlign: "center",
          background: "#f9f9f9",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<Product />} />
          </Routes>
        </div>
        
      </div>
    </BrowserRouter>
  );
}

export default App;
