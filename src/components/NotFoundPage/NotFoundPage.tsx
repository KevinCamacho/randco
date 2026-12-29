import React, { FC } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { Link } from 'react-router-dom';
import { notFoundPage } from '../../data';

const NotFoundPage: FC = () => {
    return (
        <Container id="notFoundPage-container" fluid="md" className="route-root" style={{ textAlign: 'center' }}>
            <Row style={{ marginTop: '34px' }}>
                <h1 className="page-heading" style={{ fontSize: '200%' }}>{notFoundPage.heading}</h1>
            </Row>
            <Row style={{ marginTop: '17px' }}>
                <div>Sorry, we couldn't find that page.</div>
            </Row>
            <Row style={{ marginTop: '17px' }}>
                <div><Link className="color-corrected-link" to="/">Go to the home page</Link></div>
            </Row>
        </Container>
    )
};

export default NotFoundPage;
