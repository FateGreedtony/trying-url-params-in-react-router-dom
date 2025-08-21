import { Link } from "react-router-dom";

function Home() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Gundam" },
  ];

  return (
    <div>
      <h1 style={{ color: "#333" }}>Home Page</h1>
      <p>Pilih produk untuk melihat detailnya:</p>
      {products.map((p) => (
        <div key={p.id}>
          <Link to={`/product/${p.id}`} style={{ textDecoration: "none", color: "#007bff" }}>
            {p.name}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
