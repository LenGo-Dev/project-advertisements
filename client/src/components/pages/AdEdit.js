import { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, Image } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSingleAd, editAd } from '../../redux/adsRedux';
import { useParams, useNavigate } from 'react-router-dom';

export default function AdEdit() {

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ad = useSelector(state => state.adsStore.currentAd);
  const user = useSelector(state => state.userStore.user);

  const [form, setForm] = useState({
    title: '',
    content: '',
    price: '',
    location: ''
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    dispatch(fetchSingleAd(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (ad) {
      setForm({
        title: ad.title,
        content: ad.content,
        price: ad.price,
        location: ad.location
      });
    }
  }, [ad]);

  if (!ad) return <Container>Loading...</Container>;

  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = e => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError('You must be logged in');
      return;
    }

    const formData = new FormData();

    formData.append('title', form.title);
    formData.append('content', form.content);
    formData.append('price', form.price);
    formData.append('location', form.location);

    if (image) {
      formData.append('image', image);
    }

    try {
      await dispatch(editAd({ id, formData }));
      navigate(`/ads/${ad._id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  const imageUrl = preview
    ? preview
    : ad.image
      ? `http://localhost:8000/uploads/${ad.image}`
      : '/placeholder.png';

  return (
    <Container className="mt-4">

      <h2>Edit Ad</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Image
        src={imageUrl}
        fluid
        className="mb-3"
        style={{ maxHeight: '300px', objectFit: 'cover' }}
      />

      <Form onSubmit={handleSubmit}>

        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="content"
            value={form.content}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Control
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Change image</Form.Label>
          <Form.Control
            type="file"
            onChange={handleImageChange}
          />
        </Form.Group>

        <Button type="submit">
          Save changes
        </Button>

      </Form>
    </Container>
  );
}