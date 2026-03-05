import { useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { searchAds, selectAds } from '../../redux/adsRedux';
import AdSummary from '../AdSummary';

export default function Search() {
  const { searchPhrase } = useParams();
  const dispatch = useDispatch();

  const ads = useSelector(selectAds);

  useEffect(() => {
    dispatch(searchAds(searchPhrase));
  }, [dispatch, searchPhrase]);

  return (
    <Container className="mt-4">
      <h2>Search results for: "{searchPhrase}"</h2>

      <Row>
        {ads.map(ad => (
          <Col key={ad._id} md={4} className="mb-4">
            <AdSummary ad={ad} />
          </Col>
        ))}
      </Row>

      {ads.length === 0 && (
        <p>No results found.</p>
      )}
    </Container>
  );
}