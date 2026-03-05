import {Card, Button, Image} from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function AdSummary({ ad }) {
  return (
    <Card className="mb-3">
      <Card.Img
        variant="top"
        src={`http://localhost:8000/uploads/${ad.image}`}
        style={{ objectFit: 'cover', height: '200px' }}
      />
      <Card.Body>
        <Card.Title>{ad.title}</Card.Title>
        <Card.Text>{ad.location}</Card.Text>
        <Card.Text><strong>${ad.price}</strong></Card.Text>
        <Link to={`/ads/${ad._id}`}>
          <Button variant="primary">Read More</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}