const Footer = ({ footerShape = false }) => {
  return (
    <footer>
      {footerShape && (
        <img
          src="images/misc/scratches-3.webp"
          className="w-20 me-5 abs bottom-0 abs-center"
          alt
        />
      )}
      <div className="container-fluid">
        <div className="px-2">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="d-menu-1 wow" data-wow-delay=".3s">
                <ul>
                  <li>
                    <a href="#">Behance</a>
                  </li>
                  <li>
                    <a href="#">LinkedIn</a>
                  </li>
                </ul>
                <p className="no-bottom">
                  shristimittal26@gmail.com
                  <br />
                  +91 91110 70564
                </p>
              </div>
            </div>
            <div className="col-lg-6 text-lg-end">
              <a href="contact.html">
                <h2
                  className="fs-84 fw-800 pe-3 shuffle wow fadeInLeft"
                  data-wow-delay=".3s"
                >
                  Let's Talk
                </h2>
              </a>
              <p className="pe-3">
                Ready to deliver seamless, user-centered digital experiences?
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
