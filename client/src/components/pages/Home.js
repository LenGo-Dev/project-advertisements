import { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAds, selectAds, selectAdsStatus, selectAdsError } from '../../redux/adsRedux';
import AdSummary from '../AdSummary';
import {getProfile} from "../../redux/usersRedux";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ads = useSelector(selectAds);
  const status = useSelector(selectAdsStatus);
  const error = useSelector(selectAdsError);

  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchAds());
  }, [dispatch]);

  const handleSearch = e => {
    e.preventDefault();
    if (search.trim()) navigate(`/search/${search.trim()}`);
  };

  return (
    <Container className="page-container">
      <Form onSubmit={handleSearch} className="my-4 d-flex">
        <Form.Control
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button type="submit" className="ms-2" >
          Search
        </Button>
      </Form>

      <h2 className="mb-4 fw-bold">Latest advertisements</h2>

      {status === 'loading' && (
        <div className="text-center my-4">
          <Spinner animation="border" />
        </div>
      )}

      {status === 'error' && (
        <Alert variant="danger">{error || 'Failed to load ads'}</Alert>
      )}

      {status === 'success' && ads.length === 0 && (
        <Alert variant="info">No advertisements found.</Alert>
      )}

      <Row>
        {ads.map(ad => (
          <Col md={4} key={ad._id} className="mb-4">
            <AdSummary ad={ad} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}