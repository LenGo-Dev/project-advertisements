import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../../api/api';
import {logOut} from "../../redux/usersRedux";
import {API_URL} from "../../config";

export default function NavBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => {
    return state.userStore.user;
  });

  const handleLogout = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
      });


      if (res.status === 200) {
        console.log(222)
        dispatch(logOut());
        navigate('/');
      }

    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Navbar
      bg="primary"
      variant="dark"
      expand="lg"
      className="mt-4 mb-4 rounded px-3 justify-content-between align-items-center"
    >
      <Navbar.Brand as={NavLink} to="/" className="fw-bold">
        Ads.app
      </Navbar.Brand>

      <Nav className="ms-auto align-items-center">
        {user ? (
          <>
            <Nav.Link as={NavLink} to="/ads/add">
              <Button variant="primary" className="me-3">
                + Add Ad
              </Button>
            </Nav.Link>

            <span className="me-3 text-light">
              {user.login}
            </span>

            <Button
              variant="outline-light"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Nav.Link as={NavLink} to="/login">
              Login
            </Nav.Link>
            <Nav.Link as={NavLink} to="/register">
              Register
            </Nav.Link>
          </>
        )}
      </Nav>
    </Navbar>
  );
}
