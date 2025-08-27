import React from "react";
import { Link } from "react-router-dom";

// reactstrap components
import {
  Button,
  Card,
  CardBody,
  Container,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  Navbar,
  NavbarBrand,
  UncontrolledCollapse
} from "reactstrap";

// core components
import DemoNavbar from "components/navbars/DemoNavbar.js";
import Footer1 from "components/footers/Footer1.js";

// Custom styles
const styles = {
  headerBackground: {
    backgroundImage: "url(" + require("assets/img/human__embryo.png") + ")",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    position: "relative"
  },
  overlay: {
    backgroundColor: "rgba(28, 117, 188, 0.7)", // Blue with opacity
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  navbar: {
    backgroundColor: "transparent",
    padding: "20px 0"
  },
  logo: {
    height: "50px"
  },
  navLink: {
    color: "#FFFFFF !important",
    fontSize: "14px",
    fontWeight: "600",
    textTransform: "uppercase",
    padding: "15px"
  },
  headerContent: {
    position: "relative",
    zIndex: 2,
    color: "#FFFFFF",
    paddingTop: "150px"
  },
  mainContent: {
    backgroundColor: "#FFFFFF",
    position: "relative",
    zIndex: 3,
    marginTop: "-100px",
    borderRadius: "10px",
    boxShadow: "0 15px 35px rgba(50,50,93,.1), 0 5px 15px rgba(0,0,0,.07)"
  },
  redAccent: {
    color: "#FF0000"
  },
  blueAccent: {
    color: "#1c75bc"
  },
  grayText: {
    color: "#a7a9ac"
  }
};

function LandingPage1() {
  React.useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
  }, []);

  return (
    <>
      <div style={styles.headerBackground}>
        <div style={styles.overlay}></div>
        
        {/* Custom Navbar */}
        <Navbar className="navbar-transparent" expand="lg" style={styles.navbar}>
          <Container>
            <NavbarBrand href="#" onClick={(e) => e.preventDefault()}>
              <img
                alt="NCBN Logo"
                src={require("assets/img/NCBN-logo.png")}
                style={styles.logo}
              />
            </NavbarBrand>
            <button className="navbar-toggler" id="navbar-primary">
              <span className="navbar-toggler-icon"></span>
            </button>
            <UncontrolledCollapse navbar toggler="#navbar-primary">
              <Nav className="ml-auto" navbar>
                <NavItem>
                  <NavLink href="#network" style={styles.navLink}>
                    Our Network
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink href="#about" style={styles.navLink}>
                    About Us
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink href="#transplantation" style={styles.navLink}>
                    Cord Blood Transplantation
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink href="#contact" style={styles.navLink}>
                    Contact Us
                  </NavLink>
                </NavItem>
              </Nav>
            </UncontrolledCollapse>
          </Container>
        </Navbar>

        {/* Header Content */}
        <Container style={styles.headerContent}>
          <Row className="align-items-center">
            <Col lg="8">
              <h1 className="display-1 text-white">
                Saving Lives Through <span style={styles.redAccent}>Cord Blood</span>
              </h1>
              <p className="lead text-white">
                Join the National Cord Blood Network in our mission to collect, process,
                and distribute cord blood units for transplantation and research.
              </p>
              <Button
                className="mt-4"
                color="danger"
                onClick={() => {
                  const element = document.getElementById('network');
                  element && element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Learn More
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Main Content */}
      <Container>
        <Card className="card-profile" style={styles.mainContent}>
          <CardBody>
            {/* Network Section */}
            <section id="network" className="py-5">
              <Row className="justify-content-center text-center mb-5">
                <Col lg="8">
                  <h2 className="display-3" style={styles.blueAccent}>
                    Our Network
                  </h2>
                  <p className="lead" style={styles.grayText}>
                    We connect hospitals, research facilities, and families across
                    the nation to make cord blood transplantation accessible to all.
                  </p>
                </Col>
              </Row>
              <Row>
                <Col md="4">
                  <div className="info text-center">
                    <div className="icon icon-shape icon-shape-danger rounded-circle mb-4">
                      <i className="ni ni-building"></i>
                    </div>
                    <h5 className="display-4">50+ Hospitals</h5>
                    <p style={styles.grayText}>
                      Partner hospitals across the country
                    </p>
                  </div>
                </Col>
                <Col md="4">
                  <div className="info text-center">
                    <div className="icon icon-shape icon-shape-primary rounded-circle mb-4">
                      <i className="ni ni-atom"></i>
                    </div>
                    <h5 className="display-4">10,000+</h5>
                    <p style={styles.grayText}>
                      Cord blood units stored
                    </p>
                  </div>
                </Col>
                <Col md="4">
                  <div className="info text-center">
                    <div className="icon icon-shape icon-shape-success rounded-circle mb-4">
                      <i className="ni ni-favourite-28"></i>
                    </div>
                    <h5 className="display-4">1,000+</h5>
                    <p style={styles.grayText}>
                      Successful transplants
                    </p>
                  </div>
                </Col>
              </Row>
            </section>

            {/* About Section */}
            <section id="about" className="py-5">
              <Row className="justify-content-center">
                <Col lg="8" className="text-center">
                  <h2 className="display-3" style={styles.blueAccent}>
                    About Us
                  </h2>
                  <p className="lead" style={styles.grayText}>
                    The National Cord Blood Network is dedicated to advancing cord
                    blood research and treatment while ensuring the highest standards
                    of collection, processing, and storage.
                  </p>
                </Col>
              </Row>
            </section>

            {/* Transplantation Section */}
            <section id="transplantation" className="py-5">
              <Row className="justify-content-center">
                <Col lg="8" className="text-center">
                  <h2 className="display-3" style={styles.blueAccent}>
                    Cord Blood Transplantation
                  </h2>
                  <p className="lead" style={styles.grayText}>
                    Cord blood transplantation offers hope for patients with various
                    diseases, including leukemia, lymphoma, and genetic disorders.
                  </p>
                </Col>
              </Row>
              <Row className="mt-5">
                <Col md="6">
                  <h4 style={styles.redAccent}>Treatment Applications</h4>
                  <ul className="list-unstyled mt-3">
                    <li className="py-2">
                      <div className="d-flex align-items-center">
                        <div className="icon icon-shape icon-xs icon-shape-danger rounded-circle mr-3">
                          <i className="ni ni-check-bold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Blood Disorders</h6>
                        </div>
                      </div>
                    </li>
                    <li className="py-2">
                      <div className="d-flex align-items-center">
                        <div className="icon icon-shape icon-xs icon-shape-danger rounded-circle mr-3">
                          <i className="ni ni-check-bold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Immune System Disorders</h6>
                        </div>
                      </div>
                    </li>
                    <li className="py-2">
                      <div className="d-flex align-items-center">
                        <div className="icon icon-shape icon-xs icon-shape-danger rounded-circle mr-3">
                          <i className="ni ni-check-bold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Genetic Diseases</h6>
                        </div>
                      </div>
                    </li>
                  </ul>
                </Col>
                <Col md="6">
                  <h4 style={styles.redAccent}>Benefits</h4>
                  <ul className="list-unstyled mt-3">
                    <li className="py-2">
                      <div className="d-flex align-items-center">
                        <div className="icon icon-shape icon-xs icon-shape-primary rounded-circle mr-3">
                          <i className="ni ni-check-bold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Readily Available</h6>
                        </div>
                      </div>
                    </li>
                    <li className="py-2">
                      <div className="d-flex align-items-center">
                        <div className="icon icon-shape icon-xs icon-shape-primary rounded-circle mr-3">
                          <i className="ni ni-check-bold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Lower Risk of Complications</h6>
                        </div>
                      </div>
                    </li>
                    <li className="py-2">
                      <div className="d-flex align-items-center">
                        <div className="icon icon-shape icon-xs icon-shape-primary rounded-circle mr-3">
                          <i className="ni ni-check-bold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">Diverse Matching Options</h6>
                        </div>
                      </div>
                    </li>
                  </ul>
                </Col>
              </Row>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-5">
              <Row className="justify-content-center text-center">
                <Col lg="8">
                  <h2 className="display-3" style={styles.blueAccent}>
                    Contact Us
                  </h2>
                  <p className="lead" style={styles.grayText}>
                    Get in touch with us to learn more about cord blood donation
                    and transplantation.
                  </p>
                  <Button
                    className="mt-4"
                    color="danger"
                    onClick={() => window.location.href = 'mailto:contact@ncbn.org'}
                  >
                    Send Message
                  </Button>
                </Col>
              </Row>
            </section>
          </CardBody>
        </Card>
      </Container>

      {/* Footer */}
      <Footer1 />
    </>
  );
}

export default LandingPage1;
