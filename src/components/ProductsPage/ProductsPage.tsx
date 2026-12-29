import React, { FC } from 'react';
import { getImage } from '../../util/images';
import './ProductsPage.scss';
import Container from 'react-bootstrap/Container';
import { products, getSeoPage } from '../../data';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProductView from './Product/ProductView';

const ProductsPage: FC = () => {
    const mainImage = getImage('ProductsPage', products.heroImage);
    return (
        <Container id="productsPage-container" fluid="md" className="route-root" style={{ textAlign: 'center' }}>
            <h1 className="visually-hidden">{getSeoPage('/products')?.heading}</h1>
            <LazyLoadImage id="productsPage_mainImage" src={mainImage} alt="R+Co hairspray can with a lock of hair wrapped around it" effect="blur" />
            <Row style={{ marginTop: '17px' }}>
                <div>{products.heroText}</div>
            </Row>
            <Row>
                <Col>
                    <div className="horizontal-divider"></div>
                </Col>
            </Row>
            <div id="productContainer">
                {products.items.map((product, index) =>
                    <ProductView key={product.productName} product={product} index={index} />
                )}
            </div>
        </Container>
    )
};

export default ProductsPage;