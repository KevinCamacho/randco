import React, { FC } from 'react';
import './StylistsPage.scss';
import heroImage from '../../images/StylistsPage/team-image.jpg';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import StylistView from './Stylist/StylistView';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { stylists } from '../../data';

const StylistsPage: FC = () => {
    return (
        <Container fluid="md" className="route-root" style={{ textAlign: 'center' }}>
            <LazyLoadImage id="stylistsPage_mainImage" src={heroImage} alt="The Raquel & Company stylist team" effect="blur" />
            <Row style={{ marginTop: '17px' }}>
                <h1 id="stylistsPage_meetOurTeam" className="page-heading">Meet our Team</h1>
            </Row>
            <Row>
                <Col>
                    <div className="horizontal-divider"></div>
                </Col>
            </Row>
            <div id="stylistContainer">
                {stylists.map((stylist, index) =>
                    <StylistView key={stylist.name} stylist={stylist} index={index} />
                )}
            </div>
        </Container>
    )
}

export default StylistsPage;