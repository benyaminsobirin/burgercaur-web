import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Burger from "../../assets/hero/hero-2.png";
import { Link } from "react-router-dom";

function Section1() {
  return (
    <section className="hero_section" id="home">
      <Container>
        <Row>
          <Col lg={7} className="mb-5 mb-lg-0">
            <div className="position-relative">
              <img src={Burger} className="img-fluid" alt="Hero" />
              <div className="price_badge">
                <div className="bedge-text">
                  <h4 className="h4_xs">Only</h4>
                  <h4 className="h3_lg">Rp.35.000</h4>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <div className="hero_text text-center">
              <h1 className="text-white">New Burger Caur</h1>
              <h2 className="text-white">With Union</h2>
              <p className="text-white pt-2 pb-4">
                Dalam setiap gigitan burger caur, terkandung paradoks: kesatuan
                dari yang tercerai. Daging, keju, sayuran, dan saus—yang
                masing-masing memiliki identitas sendiri—dihancurkan dan
                dicampur secara sengaja. Ini adalah pemberontakan terhadap
                struktur burger klasik yang rapi.
                <br /># Dari kacau, lahir makna. Dari tercerai, lahir kepenuhan.
              </p>
              <Link to="/" className="btn order-now">
                Pesan Disini
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Section1;
