import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Image1 from "../../assets/menu/burger-11.jpg";
import Image2 from "../../assets/menu/burger-12.jpg";
import Image3 from "../../assets/menu/burger-13.jpg";
import Image4 from "../../assets/menu/burger-14.jpg";
import Image5 from "../../assets/menu/burger-15.jpg";
import Image6 from "../../assets/menu/burger-16.jpg";
import Image7 from "../../assets/menu/burger-17.jpg";
import Image8 from "../../assets/menu/burger-18.jpg";
import Cards from "../../components/layout/Cards";

// Mock Data Cards
const mockData = [
  {
    id: "0001",
    image: Image1,
    title: "Burger Caur Nagih",
    paragraph: "Chicken breast, chilli sauce, tomatoes, pickles, coleslaw",
    rating: 5,
    price: "30.000",
  },
  {
    id: "0002",
    image: Image2,
    title: "Burger Caur Original",
    paragraph: "House patty, cheddar cheese, bacon, onion, mustard",
    rating: 4.5,
    price: "35.000",
  },
  {
    id: "0003",
    image: Image3,
    title: "Burger Caur Keju",
    paragraph: "American cheese, tomato relish, avocado, lettuce, red onion",
    rating: 4,
    price: "50.000",
  },
  {
    id: "0004",
    image: Image4,
    title: "Burger Caur Sayur",
    paragraph: "House patty, cheddar cheese, bacon, onion, mustard",
    rating: 3.5,
    price: "20.000",
  },
  {
    id: "0005",
    image: Image5,
    title: "Double Burger Caur",
    paragraph: "2 patties, cheddar cheese, mustard, pickles, tomatoes",
    rating: 3.0,
    price: "55.000",
  },
  {
    id: "0006",
    image: Image6,
    title: "Turkey Burger Caur",
    paragraph: "Turkey, cheddar cheese, onion, lettuce, tomatoes, pickles",
    rating: 3,
    price: "45.000",
  },
  {
    id: "0007",
    image: Image7,
    title: "Burger Caur Spesial",
    paragraph: "patty, cheddar cheese, onion, lettuce, tomatoes, pickles",
    rating: 2.5,
    price: "60.000",
  },
  {
    id: "0008",
    image: Image8,
    title: "Burger Caur Classic",
    paragraph: "cheddar cheese, ketchup, mustard, pickles, onion",
    rating: 2.0,
    price: "40.000",
  },
  // Add more mock data objects as needed
];

// Rating Logical Data

const renderRatingIcon = (rating) => {
  const star = [];
  for (let i = 0; i < 5; i++)
    if (rating > 0.5) {
      star.push(<i key={i} className="bi bi-star-fill"></i>);
      rating--;
    } else if (rating > 0 && rating < 1) {
      star.push(<i key={"half"} className="bi bi-star-half"></i>);
      rating--;
    } else {
      star.push(<i key={`empety${i}`} className="bi bi-star"></i>);
    }
  return star;
};

function Section3() {
  return (
    <>
      <section className="menu_section" id="menu">
        <Container>
          <Row>
            <Col lg={{ span: 8, offset: 2 }} className="text-center mb-5">
              <h2>Our Burger Caur</h2>
              <p className="para">
                Burger caur adalah simbol penerimaan ketidaksempurnaan. Ia tidak
                ingin tampil sempurna, justru menemukan keindahannya dalam
                kerapuhan dan ketidakaturan. Seperti hidup, yang terpenting
                bukanlah tampilan luar yang rapi, tetapi pengalaman utuh yang
                dirasakan di dalam.
              </p>
            </Col>
          </Row>
          <Row>
            {mockData.map((cardData, index) => (
              <Cards
                key={index}
                image={cardData.image}
                title={cardData.title}
                rating={cardData.rating}
                price={cardData.price}
                paragraph={cardData.paragraph}
                renderRatingIcon={renderRatingIcon}
              />
            ))}
          </Row>
          <Row>
            <Col sm={6} lg={5}>
              <div className="ads_box ads_img1 mb-5 mb-md-0">
                <h4 className="mb-0">GET YOUR FREE</h4>
                <h5>CHEESE FRIES</h5>
                <Link to="/" className="btn btn-red px-4 rounded-0">
                  Learn More
                </Link>
              </div>
            </Col>
            <Col sm={6} lg={7}>
              <div className="ads_box ads_img2">
                <h4 className="mb-0">GET YOUR FREE</h4>
                <h5>CHEESE FRIES</h5>
                <Link to="/" className="btn btn-red px-4 rounded-0">
                  Learn More
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default Section3;
