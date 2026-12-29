import React, { FC } from 'react';
import './ContactUsPage.scss';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import heroImage from '../../images/ContactUsPage/hero.jpg';
import facebookIcon from '../../images/socials/fb_logo.png';
import instaIcon from '../../images/socials/insta_logo.png';
import tiktokIcon from '../../images/socials/tiktok_logo.png';
import { LazyLoadImage } from 'react-lazy-load-image-component';

const ContactUsPage: FC = () => {
    return (
        <Container id="contactUsPage-container" fluid="md" className="route-root" style={{ textAlign: 'center' }}>
            <LazyLoadImage id="contactUsPage_mainImage" src={heroImage} alt="Phone showing a call from R + Co Salon, held up by the Raquel & Company team" effect="blur" />
            <Row style={{ marginTop: '17px' }}>
                <h1 className="page-heading" style={{ fontSize: '150%' }}>Get in touch with Raquel & Company</h1>
                <Col>
                    <div className="horizontal-divider"></div>
                </Col>
            </Row>
            <div className="flexbox-row" style={{ justifyContent: 'center' }}>
                <div style={{ marginRight: '17px' }}>Follow us:</div>
                <img className="facebook-logo" src={facebookIcon} alt="Raquel & Company on Facebook" onClick={() => window.open('https://www.facebook.com/RaquelandCompany')} />
                <img style={{ marginLeft: '17px' }} className="insta-logo" src={instaIcon} alt="Raquel & Company on Instagram" onClick={() => window.open('https://www.instagram.com/randcosalon/')} />
                <img style={{ marginLeft: '17px' }} className="tiktok-logo" src={tiktokIcon} alt="Raquel & Company on TikTok" onClick={() => window.open('https://www.tiktok.com/@randcosalonny?_r=1&_t=ZP-94OOl08Nbnb')} />
            </div>
            <Row style={{ marginTop: '34px' }}>
                <div>Call us:</div><a className="color-corrected-link" href="tel:8454573660" target="_blank" rel="noopener noreferrer">845-457-3660</a>
            </Row>
            <Row style={{ marginTop: '34px' }}>
                <div>Email us</div><a className="color-corrected-link" href="mailto:info@raquelandcompany.com" target="_blank" rel="noopener noreferrer">info@raquelandcompany.com</a>
            </Row>
            <Row style={{ marginTop: '34px' }}>
                <a className="color-corrected-link" href='https://maps.google.com/?q=raquel+and+company+hair+salon+montgomery' target="_blank" rel="noopener noreferrer">9 Bridge St<br />Montgomery, NY 12549</a>
            </Row>
        </Container>
    )
};

export default ContactUsPage;