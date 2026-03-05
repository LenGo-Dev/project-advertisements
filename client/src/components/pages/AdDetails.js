import { useEffect } from 'react';
import { Container, Button, Image } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {fetchSingleAd, deleteAd, editAd} from '../../redux/adsRedux';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function AdDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ad = useSelector(state => state.adsStore.currentAd);
  const user = useSelector(state => state.userStore.user);

  useEffect(() => {
    dispatch(fetchSingleAd(id));
  }, [id, dispatch]);

  if (!ad) return <Container>Loading...</Container>;

  const handleDelete = async () => {
    if (window.confirm('Are you sure?')) {
      await dispatch(deleteAd(ad._id));
      navigate('/');
    }
  };

  const handleEdit = () => {
    navigate(`/ads/edit/${ad._id}`);
  };

  const isAuthor = user && ad.authorId === user.id;

  return (
    <Container className="mt-4">
      <h2>{ad.title}</h2>

      <Image
        src={`http://localhost:8000/uploads/${ad.image}`}
        style={{ maxHeight: '400px', objectFit: 'cover' }}
      />

      <p>{ad.content}</p>
      <p>Location: {ad.location}</p>
      <p>Price: ${ad.price}</p>

      {isAuthor && (
        <>
          <Button
            variant="warning"
            onClick={handleEdit}
            className="me-2"
          >
            Edit
          </Button>

          <Button
            variant="danger"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </>
      )}
    </Container>
  );
}