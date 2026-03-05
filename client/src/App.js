import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import Header from './components/views/Header';
import Home from './components/pages/Home';
import AdDetails from './components/pages/AdDetails';
import AdCreate from './components/pages/AdCreate';
import AdEdit from './components/pages/AdEdit';
import Search from './components/pages/Search';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import Logout from './components/pages/Logout';
import NotFound from './components/pages/NotFound';
import {Container} from "react-bootstrap";
import {useEffect} from "react";
import {getProfile} from "./redux/usersRedux";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  return (
   <main>
     <Container>
       <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ads/:id" element={<AdDetails />} />
          <Route path="/ads/add" element={<AdCreate />} />
          <Route path="/ads/edit/:id" element={<AdEdit />} />
          <Route path="/search/:searchPhrase" element={<Search />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
     </Container>
   </main>
  );
}

export default App;