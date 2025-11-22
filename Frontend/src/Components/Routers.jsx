import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../Pages/Home';
import About from '../Pages/About';
import Loginpage from '../Pages/Loginpage';
import Contact from '../Pages/Contact';
import Courses from '../Pages/Courses';
import Signup from '../Pages/Signup';
import CourseDetails from '../Pages/Coursedata';
import Dashboard from '../Pages/Dashboard';
import CourseDetail from '../Pages/CourseDetail';


const Routers = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route path='course' element={<Courses />} />
      <Route path='login' element={<Loginpage />} />
      <Route path='signup' element={<Signup />} />
      <Route path='coursesdetails' element={<CourseDetails />} />
      <Route path='dashboard' element={<Dashboard />} />
      <Route path='course/:id' element={<CourseDetail />} />

    </Routes>
  );
};

export default Routers;
