import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const layout = ({ children }) => {
  return (
    <>
      <div>
        <Header />
        <div>{children}</div>
        <Footer />
      </div>
    </>
  );
};

export default layout;
