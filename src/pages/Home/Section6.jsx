import React from "react";
import { Container, Row, Carousel } from "react-bootstrap";
import User1 from "../../assets/blog/review-author-1.jpg";
import User2 from "../../assets/blog/review-author-2.jpg";
import User3 from "../../assets/blog/review-author-3.jpg";
import User4 from "../../assets/blog/review-author-4.jpg";

function Section6() {
  return (
    <section className="blog_section" id="blog">
      <Container>
        <Row>
          <Carousel>
            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User1} className="img-fluid" alt="User-1" />
                </div>
                <p>
                  "Ini bukan burger, ini pengalaman. Pertama lihat agak ragu
                  karena berantakan, tapi begitu dicoba—WOW. Semua rasa nyatu di
                  mulut. Daging, keju, saus, dan sayuran berantem tapi akhirnya
                  berdamai di lidah. 10/10 untuk keberaniannya bikin ‘kekacauan’
                  yang enak banget!"
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY ANDY SUNARYO</h5>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User2} className="img-fluid" alt="User-2" />
                </div>
                <p>
                  " Jujur, penampilannya memang kurang menggugah selera bagi
                  saya. Tapi… setelah gigitan pertama, saya mengerti
                  filosofinya. Rasanya balanced dan setiap suapan konsisten.
                  Meskipun tetap prefer burger yang rapi, saya apresiasi
                  konsepnya. 7/10, enak tapi butuh mental siap ‘kacau "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY INDAH DWI PRATIWI</h5>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User3} className="img-fluid" alt="User-3" />
                </div>
                <p>
                  " Secara konsep, menarik. Burger Caur mendobrak struktur
                  tradisional dan menawarkan keseragaman rasa dalam setiap
                  gigitan. Teksturnya lembut namun tetap berkarakter. Namun,
                  kurangnya elemen ‘kejutan’ tekstur yang berbeda-beda bisa jadi
                  kurang menarik bagi yang suka dinamika. 8/10 untuk inovasi dan
                  eksekusi rasa yang solid. "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY PUTRI NURHALIKA</h5>
              </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
              <Carousel.Caption>
                <div className="user_img">
                  <img src={User4} className="img-fluid" alt="User-4" />
                </div>
                <p>
                  " BRO!!! GILA INI BURGER!!! Gak pernah kepikiran makan burger
                  bisa explosive gini! Semua bahan campur aduk tapi malah bikin
                  nagih. Cocok buat kalian yang males makan burger berantakan
                  tapi mau full flavor. Ini bukan makan, ini party di mulut!
                  RECOMMENDED BANGET! 🍔💥 "
                </p>
                <div className="item_rating mb-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h5>BY RAFATHAR RIFQI</h5>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </Row>
      </Container>
    </section>
  );
}

export default Section6;
