import {useState, useContext} from 'react';
import {Container, Form, Button, Alert, Spinner} from 'react-bootstrap';
import {useDispatch} from "react-redux";
import {logIn} from '../../redux/usersRedux';
import {useNavigate} from 'react-router-dom';
import {API_URL} from "../../config";

export default function Login() {

  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState(null); // null, 'loading', 'success'. 'serverError', 'clientError', 'loginError'
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({login, password}),
    }

    setStatus('loading');
    fetch(`${API_URL}/auth/login`, options)
      .then(async res => {
        if (res.status === 200) {
          setStatus('success');
          const data = await res.json();
          dispatch(logIn(data));
          setTimeout(() => {
            navigate('/');
          }, 1000);
        } else if (res.status === 400) {
          setStatus('clientError');
        } else if (res.status === 409) {
          setStatus('loginError');
        } else {
          setStatus('serverError');
        }
      })
      .catch(err => {
        setStatus('serverError');
      })

  }

  return (
    <Container className="mt-4">

      <Form className="col-12 col-sm-3 mx-auto" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {status === "success" && <Alert variant="success">
          <Alert.Heading>Success!</Alert.Heading>
          <p>You have been successfully logged in.</p>
        </Alert>}

        {status === "serverError" && <Alert variant="danger">
          <Alert.Heading>Something went wrong...</Alert.Heading>
          <p>Unexpected error... Try again!</p>
        </Alert>}

        {status === "clientError" && <Alert variant="danger">
          <Alert.Heading>Incorrect data</Alert.Heading>
          <p>Login og password are incorrect...</p>
        </Alert>}

        {status === "loginError" && <Alert variant="warning">
          <Alert.Heading>Login already in use</Alert.Heading>
          <p>You have to use other login</p>
        </Alert>}

        {status === "loading" && <Spinner animation="border" role="status" className="block mx-auto">
          <span className="visually-hidden">Loading...</span>
        </Spinner>}


        <Form.Group className="mb-3" controlId="formLogin">
          <Form.Label>Login</Form.Label>
          <Form.Control
            type="text"
            value={login}
            onChange={e => setLogin(e.target.value)} placeholder="Enter login"/>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </Form.Group>

        <Button variant="primary" type="submit">Sign in</Button>
      </Form>
    </Container>
  );
}