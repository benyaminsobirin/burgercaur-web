import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Pizza from "../../assets/about/pizza.png";
import Salad from "../../assets/about/salad.png";
import Delivery from "../../assets/about/delivery-bike.png";

// Mock Data Cards
const mockData = [
  {
    image: Pizza,
    title: "Original",
    paragraph: `Nikmati pizza klasik kami dengan saus tomat spesial, keju mozzarella leleh, dan oregano harum.`,
  },
  {
    image: Salad,
    title: "Qualty Foods",
    paragraph: `Kombinasi bahan berkualitas tinggi dan resep turun-temurun untuk rasa konsisten terbaik.`,
  },
  {
    image: Delivery,
    title: "Fastest Delivery",
    paragraph: `Pesan sekarang, dan kelezatan hangat tiba di depan pintu Anda dengan cepat!`,
  },

  // Add more mock data objects as needed
];

function Section2() {
  return (
    <>
      <section className="about_section" id="about">
        <Container>
          <Row>
            <Col lg={{ span: 8, offset: 2 }} className="text-center">
              <h2>Burger terasa lebih enak jika dimakan bersama keluarga.</h2>
              <p>
                Burger caur adalah simbol penerimaan ketidaksempurnaan. Ia tidak
                ingin tampil sempurna, justru menemukan keindahannya dalam
                kerapuhan dan ketidakaturan. Seperti hidup, yang terpenting
                bukanlah tampilan luar yang rapi, tetapi pengalaman utuh yang
                dirasakan di dalam.
              </p>
              <Link to="/" className="btn order-now btn-red">
                Jelajahi Menu Lengkap
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about-wrepper">
        <Container>
          <Row className="justify-content-md-center">
            {mockData.map((cardData, index) => (
              <Col md={6} lg={4} className="mb-4 mb-md-0" key={index}>
                <div className="about_box text-center">
                  <div className="about_icon">
                    <img
                      src={cardData.image}
                      alt="icon"
                      className="img-fluid"
                    />
                    <h4>{cardData.title}</h4>
                    <p>{cardData.paragraph}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Section2;
