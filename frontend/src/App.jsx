// App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./Components/Footer";
import Course from "./pages/Course";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Logout from "./pages/Logout";
import { useAuth } from "./Context/ContextAPI";

const RouterRapper = () => {
  //ContextApi****
  const {loggedIn} = useAuth()
  const location = useLocation();
  const ShowNav = ['/', '/course', '/contact', '/login', '/about', '/register'];
  const TrueFalse = ShowNav.includes(location.pathname);

  return (
    <>
      {TrueFalse && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={loggedIn ? (<Course />) : (<Login />)} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/register" element={<Registration />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {TrueFalse && <Footer />}
    </>
  )
}

const App = () => {
  return (
    <>
      <div className="p-6">
        <RouterRapper />
      </div>
    </>
  );
};

export default App;
