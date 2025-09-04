import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function Cart({ cart, setCart }) {
  console.log("Cart contents:", cart); // debug log

  const removeFromCart = (id) => {
    setCart((prev) => {
      const item = prev.find((p) => p.id === id);
      if (item.quantity === 1) {
        return prev.filter((p) => p.id !== id);
      }
      return prev.map((p) =>
        p.id === id ? { ...p, quantity: p.quantity - 1 } : p
      );
    });
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <h5>Your cart is empty.</h5>
      ) : (
        <Row>
          {cart.map((item) => (
            <Col key={item.id} sm={12} md={6} lg={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  src={item.image}
                  alt={item.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text className="fw-bold text-success">
                    ₹{item.price} × {item.quantity}
                  </Card.Text>
                  <Button
                    variant="danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ❌ Remove One
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
