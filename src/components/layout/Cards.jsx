import React from "react";
import { Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Cards({ image, title, rating, price, paragraph, renderRatingIcon }) {
  return (
    <Col lg={3} md={4} sm={6} className="mb-4">
      <div className="card" style={{ width: "18rem" }}>
        <Card className="overflow-hidden">
          <div className="overflow-hidden">
            <Card.Img variant="top" src={image} />
          </div>
          <Card.Body>
            <div className="d-flex align-items-center justify-content-between">
              <div className="item_rating">{renderRatingIcon(rating)}</div>
              <div className="wishlist">
                <i class="bi bi-heart"></i>
              </div>
            </div>
            <Card.Title>{title}</Card.Title>
            <Card.Text>{paragraph}</Card.Text>
            <div className="d-flex align-items-center justify-content-between">
              <div className="menu_price">
                <h5 className="mb-0">Rp.{price}</h5>
              </div>
              <div className="add_to_card">
                <Link to="/cart">
                  <i className="bi bi-bag me-2">Add to Cart</i>
                </Link>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Col>
  );
}

export default Cards;
