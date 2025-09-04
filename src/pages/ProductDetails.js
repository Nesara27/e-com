import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Container, Row, Col, Card } from "react-bootstrap";
import products from "./ProductsData"; // ✅ same data

export default function ProductDetails({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h3>⚠️ Product not found!</h3>
        <Button variant="secondary" onClick={() => navigate("/products")}>
          Back to Products
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="align-items-center">
        <Col md={6} className="text-center">
          <Card className="shadow-lg border-0">
            <Card.Img
              src={product.image}
              alt={product.name}
              style={{
                height: "450px",
                width: "100%",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />
          </Card>
        </Col>

        <Col md={6}>
          <h2 className="fw-bold mb-3">{product.name}</h2>
          <h4 className="text-success fw-bold mb-3">₹{product.price}</h4>
          <p style={{ fontSize: "1rem", color: "#444" }}>{product.description}</p>

          <div className="d-flex gap-2 mt-4">
            <Button variant="secondary" onClick={() => navigate("/products")}>
              🔙 Back to Products
            </Button>
            <Button
              variant="success"
              onClick={() => setCart([...cart, product])}
            >
              🛒 Add to Cart
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
