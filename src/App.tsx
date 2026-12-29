import React, { useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import HomePage from './components/HomePage';
import ServicesPage from './components/ServicesPage/ServicesPage';
import './App.scss';
import AboutUsPage from './components/AboutUsPage/AboutUsPage';
import StylistsPage from './components/StylistsPage/StylistsPage';
import ContactUsPage from './components/ContactUsPage/ContactUsPage';
import ProductsPage from './components/ProductsPage/ProductsPage';
import Offcanvas from 'react-bootstrap/Offcanvas';
import ThingsToDoPage from './components/ThingsToDoPage/ThingsToDoPage';
import { useMediaQuery } from 'react-responsive';
import logoLight from './images/logoLight192.png';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import TestimonialsPage from './components/TestimonialsPage/TestimonialsPage';
import BookOnlinePage from './components/BookOnlinePage/BookOnlinePage';
import SalonPoliciesPage from './components/SalonPoliciesPage/SalonPoliciesPage';
import NotFoundPage from './components/NotFoundPage/NotFoundPage';
import { SITE_URL, getSeoPage, notFoundPage } from './data';


const App = () => {
    const isMobile = useMediaQuery({ maxWidth: 767 });
    const location = useLocation();

    // keep the tab title, meta description and canonical URL in step with the current page
    useEffect(() => {
        const seoPage = getSeoPage(location.pathname);
        if (!seoPage) {
            document.title = notFoundPage.title;
            return;
        }
        document.title = seoPage.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', seoPage.description);
        document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + seoPage.path);
    }, [location.pathname]);

    return (
        <div id="mainContainer">
            <Navbar expand="md" bg="dark" variant="dark" sticky="top" collapseOnSelect>
                <Container fluid>
                    <Navbar.Brand as={Link} to="/" id="randco_navbarBrand" className="cursor-pointer"><LazyLoadImage id="mainLogo" src={logoLight} alt="Raquel & Company home" effect="blur" /></Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbar" />
                    <Navbar.Offcanvas id="navbar" placement="end">
                        <Offcanvas.Header closeButton />
                        <Offcanvas.Body>
                            <Nav className="justify-content-end" style={{ width: "100%" }}>
                                <Nav.Link as={Link} to="/about-us" eventKey="/about-us">About Us</Nav.Link>
                                <Nav.Link as={Link} to="/services" eventKey="/services">Services</Nav.Link>
                                <Nav.Link as={Link} to="/meet-the-stylists" eventKey="/meet-the-stylists">Stylists</Nav.Link>
                                <Nav.Link as={Link} to="/testimonials" eventKey="/testimonials">Client Thoughts</Nav.Link>
                                <Nav.Link as={Link} to="/things-to-do" eventKey="/things-to-do">Things To Do</Nav.Link>
                                <Nav.Link as={Link} to="/products" eventKey="/products">Products</Nav.Link>
                                <Nav.Link as={Link} to="/book-online" eventKey="/book-online">Book Online</Nav.Link>
                                <Nav.Link as={Link} to="/salon-policies" eventKey="/salon-policies">Salon Policies</Nav.Link>
                                <Nav.Link as={Link} to="/contact-us" eventKey="/contact-us">Contact Us</Nav.Link>
                            </Nav>
                        </Offcanvas.Body>
                    </Navbar.Offcanvas>
                </Container>
            </Navbar>
            <Routes>
                <Route path='/' element={<HomePage isMobile={isMobile} />} />
                <Route path='/services' element={<ServicesPage />} />
                <Route path='/about-us' element={<AboutUsPage isMobile={isMobile} />} />
                <Route path='/meet-the-stylists' element={<StylistsPage />} />
                <Route path='/testimonials' element={<TestimonialsPage />} />
                <Route path='/things-to-do' element={<ThingsToDoPage isMobile={isMobile} />} />
                <Route path='/products' element={<ProductsPage />} />
                <Route path='/book-online' element={<BookOnlinePage />} />
                <Route path='/salon-policies' element={<SalonPoliciesPage />} />
                <Route path='/contact-us' element={<ContactUsPage />} />
                <Route path='*' element={<NotFoundPage />} />
            </Routes>
        </div>
    )
};

export default App;