import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function Section7() {
  return (
    <section className="contact_section" id="contact">
      <Container>
        <Row className="justify-content-center">
          <Col sm={8} className="text-center">
            <h4>Garansai Dari Kami</h4>
            <h2>30 Menit Delivery!</h2>
            <p>
              Coba tantang kami! 30 menit atau... gratis. (Dengan syarat &
              ketentuan).
            </p>
            <Link to="/" className="btn btn_red px-4 py-2 rounded-0">
              Call: 08123456789
            </Link>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section7;
