import { useParams, Link } from "react-router-dom";

function Product() {
  const { id } = useParams();

  const products = {
    1: { 
      name: "Laptop", 
      description: "Laptop super powerfull yang bisa digunakan untuk bermain CP:2077 dan GTA VI Secara bersamaan"
    },
    2: { 
      name: "Gundam", 
      description: "Model Gundam grade PG dengan body metal, cocok untuk jadi teman tidur"
    },
  };

  const product = products[id];

  return (
    <div>
      {product ? (
        <div>
          <h1 style={{ color: "#333" }}>{product.name}</h1>
          <p>{product.description}</p>
        </div>
      ) : (
        <p>Produk tidak ditemukan</p>
      )}

      <Link to="/" style={{ color: "#007bff", textDecoration: "none" }}>Kembali ke Home</Link>
    </div>
  );
}

export default Product;
