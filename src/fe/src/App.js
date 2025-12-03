import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch("http://localhost:4000/products")
      .then((res) => res.json())
      .then(setProducts);

    fetch("http://localhost:4002/user")
      .then((res) => res.json())
      .then(setUser);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Microservices Shop</h1>
      <h2>User: {user.name}</h2>

      <h3>Products</h3>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} – ${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
