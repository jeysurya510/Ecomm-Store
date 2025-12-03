import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const products = [
  { id: 1, name: "Smart Watch", price: 2499, img: "https://i.pinimg.com/736x/64/42/12/644212f8d7b49fbac685c7b57e119a0e.jpg" },
  { id: 2, name: "Bluetooth Speaker", price: 1899, img: "https://i.pinimg.com/736x/64/42/12/644212f8d7b49fbac685c7b57e119a0e.jpg" },
  { id: 3, name: "Wireless Earbuds", price: 1499, img: "https://i.pinimg.com/736x/64https://i.pinimg.com/736x/64/42/12/644212f8d7b49fbac685c7b57e119a0e.jpghttps://via.placeholder.com/350x220" },
  { id: 5, name: "Portable Charger", price: 1299, img: "https://i.pinimg.com/736x/64/42/12/644212f8d7b49fbac685c7b57e119a0e.jpg" },
  { id: 6, name: "VR Headset", price: 2999, img: "https://i.pinimg.com/736x/64/42/12/644212f8d7b49fbac685c7b57e119a0e.jpg" },
];

function App() {
  return (
    <div className="app-main">
      {/* header */}
      <header className="shadow-sm bg-white py-3 sticky-top">
        <div className="container d-flex justify-content-between align-items-center">
          <h3 className="logo-text m-0">Ecomm-Store</h3>

          <nav className="d-none d-md-block">
            <ul className="nav gap-3">
              <li className="nav-item"><a href="#" className="nav-link nav-custom">Home</a></li>
              <li className="nav-item"><a href="#products" className="nav-link nav-custom">Products</a></li>
              <li className="nav-item"><a href="#contact" className="nav-link nav-custom">Contact</a></li>
            </ul>
          </nav>

          <button className="btn menu-btn d-md-none">☰</button>
        </div>
      </header>

      {/* additional carousel page */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
        </div>

        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff" className="d-block w-100 hero-img" alt="Banner 1" />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="hero-title">Best Gadgets 2025</h2>
              <p className="hero-subtitle">Trending tech products for your lifestyle</p>
            </div>
          </div>

          <div className="carousel-item">
            <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e" className="d-block w-100 hero-img" alt="Banner 2" />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="hero-title">Smart & Modern</h2>
              <p className="hero-subtitle">Affordable | Stylish | High Quality</p>
            </div>
          </div>

          <div className="carousel-item">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" className="d-block w-100 hero-img" alt="Banner 3" />
            <div className="carousel-caption d-none d-md-block">
              <h2 className="hero-title">Upgrade Your Setup</h2>
              <p className="hero-subtitle">Shop exclusive tech accessories</p>
            </div>
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

     {/* products */}
      <section id="products" className="container py-5">
        <h2 className="section-title mb-4">Our Products</h2>

        <div className="row g-4">
          {products.map((item) => (
            <div key={item.id} className="col-12 col-md-6 col-lg-4">
              <div className="card product-card h-100 shadow-sm">
                <img src={item.img} className="card-img-top" alt={item.name} />

                <div className="card-body">
                  <h5 className="product-title">{item.name}</h5>
                  <p className="product-price">₹ {item.price}</p>
                  <button className="btn btn-primary w-100 mt-3 buy-btn">Buy Now</button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

 <footer className="footer-basic bg-light py-4 mt-5">
  <div className="container">

    <div className="row align-items-start">
      <div className="col-12 col-md-6 mb-3">
        <h6 className="footer-title">About Us</h6>
        <p className="footer-about">
          We offer high-quality tech products with fast delivery 
          and trusted customer service.
        </p>
      </div>
      <div className="col-12 col-md-6 text-md-end mb-3">
        <h6 className="footer-title">Contact Info</h6>
        <p className="footer-contact">
          Email: support@store.com <br />
          Phone: +91 98765 43210 <br />
          Chennai, India
        </p>
      </div>

    </div>

  </div>
</footer>


    </div>
  );
}

export default App;
