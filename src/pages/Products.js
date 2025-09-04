import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; 

const products = [
  { id: 1, name: "Classic Blue Shirt", price: 799, image: "https://celio.in/cdn/shop/files/GASTRETCHO_NAVY_1_481ef20e-a05b-45fa-81b6-bdcbe776ff23.jpg?v=1754322283&width=823", description: "Soft cotton shirt with a comfortable fit. Perfect for casual wear." },
  { id: 2, name: "Running Shoes", price: 2499, image: "https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/c174f890-8fbb-4ee4-bb61-dec2f02f301d/NIKE+VOMERO+PLUS.png", description: "Lightweight running shoes designed for maximum comfort and performance." },
  { id: 3, name: "Leather Wallet", price: 999, image: "https://urbanforest.co.in/cdn/shop/files/A7402041.jpg?v=1733571068&width=1946", description: "Premium quality leather wallet with multiple card slots and compartments." },
  { id: 4, name: "Smart Watch", price: 3999, image: "https://www.aviationkart.com/cdn/shop/products/Sc0f9d788987f4bc69b44c1f9e5582ce22_2048x2048.jpg?v=1691223409", description: "Track your fitness, heart rate, and stay connected with this smartwatch." },
  { id: 5, name: "Backpack", price: 1499, image: "https://mahetri.in/cdn/shop/products/203_2258ca98-5ceb-4045-9acf-8d2d8c135324_1400x1400.jpg?v=1712395052", description: "Spacious and durable backpack, ideal for work, school, or travel." },
  { id: 6, name: "Wireless Headphones", price: 2999, image: "https://m.media-amazon.com/images/I/71n0hFVzhjL._SX679_.jpg", description: "Noise-cancelling wireless headphones with deep bass and long battery life." }
];

export default function Products({ cart, setCart }) {
  const navigate = useNavigate();

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <>
      <h2 className="mb-4 text-center">🛍️ Our Products</h2>
      <Row>
        {products.map((p) => (
          <Col key={p.id} sm={12} md={6} lg={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 rounded-3">
              <Card.Img
                variant="top"
                src={p.image}
                alt={p.name}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{p.name}</Card.Title>
                <Card.Text className="fw-bold text-success">₹{p.price}</Card.Text>
                <Card.Text style={{ fontSize: "0.9rem", color: "#555" }}>
                  {p.description}
                </Card.Text>
                <div className="mt-auto">
                  <Button
                    variant="primary"
                    className="w-100 mb-2"
                    onClick={() => navigate(`/products/${p.id}`)}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="success"
                    className="w-100"
                    onClick={() => addToCart(p)}
                  >
                    🛒 Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}
