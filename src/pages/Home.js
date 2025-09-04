import React from "react";
import { Button, Row, Col, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; 

export default function Home() {
  const navigate = useNavigate(); 
  

  return (
    <section className="hero">
      <Container fluid className="px-4">
        <Row className="align-items-center justify-content-center">
          {/* LEFT: Text content */}
          <Col lg={6} md={6} sm={12} className="mb-5 mb-md-0">
            <div className="hero-card text-center text-md-start">
              <h1 className="hero-title">
                Welcome to <span className="accent">My Store</span>
              </h1>

              <p className="hero-sub">
                🛒 Trendy outfits, stylish accessories, and must-have gadgets —
                all in one place. Start your shopping journey today!
              </p>

              <div className="mt-4 d-flex gap-3 flex-wrap justify-content-center justify-content-md-start">
                <Button
                  className="btn-cta btn-warning"
                  onClick={() => navigate("/products")} 
                >
                  🚀 Shop Now
                </Button>
                <Button
                  variant="outline-dark"
                  className="btn-cta"
                  onClick={() => navigate("/products")} 
                >
                  ✨ Explore
                </Button>
              </div>

              <div className="mt-4 small text-muted text-center text-md-start">
                🌟 Free shipping over ₹1999 • 🔄 Easy returns • 🔒 Secure checkout
              </div>
            </div>
          </Col>

          {/* RIGHT: Banner image */}
          <Col lg={5} md={6} sm={12} className="text-center">
            <img
              className="hero-image"
              src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=900&q=80"
              alt="Shopping banner"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
