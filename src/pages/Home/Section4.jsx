import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import PromotionImage from "../../assets/promotion/pro.png";

function Section4() {
  return (
    <>
      <section className="promotion_section" id="promotion">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="text-center mb-5 mb-lg-0">
              <img src={PromotionImage} alt="promotion" className="img-fluid" />
            </Col>
            <Col lg={6} className="px-5">
              <h2>Burger yang enak dapat menyatukan semua orang</h2>
              <p>
                Di balik tampilannya yang “berantakan”, ada filosofi kesetaraan
                rasa. Tidak ada hierarki bahan; semua elemen melebur tanpa
                batas, memastikan setiap suapan mengandung seluruh esensi
                burger. Ini mengajarkan bahwa keharmonisan bisa lahir dari
                kekacauan, dan keutuhan sering kali membutuhkan dekonstruksi
                terlebih dahulu.
              </p>
              <ul>
                <li>
                  <p>Dari kacau, lahir makna. Dari tercerai, lahir kepenuhan</p>
                </li>
                <li>
                  Dalam setiap gigitan burger caur, terkandung paradoks:
                  kesatuan dari yang tercerai.
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>
      {/* BG Parallax Scroll */}
      <section className="bg_parallax_scroll"></section>
    </>
  );
}

export default Section4;
