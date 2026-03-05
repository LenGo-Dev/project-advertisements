import { useState } from 'react';
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addAd } from '../../redux/adsRedux';

export default function AdCreate() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector(state => state.userStore.user);

  const [form, setForm] = useState({
    title: '',
    content: '',
    price: '',
    location: ''
  });

  const [image, setImage] = useState(null);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(null);

    if (!user) {
      setError('You must be logged in');
      return;
    }

    setStatus('loading');

    const formData = new FormData();
    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    if (image) {
      formData.append('image', image);
    }

    try {

      await dispatch(addAd(formData));
      setStatus('success');
      navigate('/');
    } catch (err) {
      setStatus(null);
      setError(err?.message || 'Error while creating ad');
    }
  };

  return (
    <Container className="mt-4">
      <h2>Create Ad</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      {status === 'loading' && (
        <Spinner animation="border" className="mb-3" />
      )}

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
          <Form.Label>Image</Form.Label>
          <Form.Control
            type="file"
            onChange={e => setImage(e.target.files[0])}
          />
        </Form.Group>

        <Button type="submit" disabled={status === 'loading'}>
          Create
        </Button>

      </Form>
    </Container>
  );
}