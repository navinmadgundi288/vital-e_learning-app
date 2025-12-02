import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Componet/Navbar';
import { Route, Routes } from "react-router-dom";
import Footer from './Componet/Footer';
import Cardslider from './Componet/Cardslider.jsx';
import Coursepage from './Componet/Coursepage.jsx';
import './App.css';
import Contact from './Componet/Contact.jsx';
import Quiz from './Componet/Quiz.jsx';
import { CourseProvider } from './Componet/CourseContext.jsx';
import UserProfile from './Componet/UserProfile.jsx';
import LoginFinal from './Componet/LoginFinal.jsx';
import SignupFinal from './Componet/SignupFinal.jsx';
import useFooter from './Componet/useFooter.jsx';
import UserLoginLogo from './Componet/UserLoginLogo.jsx';
import { MdOutlineKeyboardArrowUp } from "react-icons/md";

function App() {


  const shouldDisplayFooter = useFooter(['/login', '/signup']);
  const [showCoursePage, setShowCoursePage] = useState(false);
  const [isLogged, setIsLogged] = useState(false);

  const targetRef = useRef(null);

  const handleBuyClick = () => {
    setShowCoursePage(true);
  };

  const handleGoBack = () => {
    setShowCoursePage(false);
  };

  useEffect(() => {
    const student = localStorage.getItem('student');
    if (student) {
      console.log(student);
      setIsLogged(true);
    }
    else {
      setIsLogged(false);
    }
  }, []);

  const reloadApp = () => {
    window.location.reload();
  }

  const onGoBack = () => {
    setShowCoursePage(false);
    // console.log('hii');
  };
  const [appLogin, setAppLogin] = useState(false);

  const [isVisible, setIsVisible] = useState(false);

  // Show/hide the scroll-to-top button based on the user's scroll position

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  // Scroll to the top when the button is clicked
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  return (
    <>
      {isLogged ? (<UserLoginLogo scrollToTarget={targetRef} />) : (<Navbar scrollToTarget={targetRef} />)}
      {/* <UserLoginLogo scrollToTarget={targetRef}/> */}

      <CourseProvider>
        <Routes>

          <Route
            path='/'
            element={<Cardslider targetRef={targetRef} onButtonClick={handleBuyClick} />}
          />
          <Route
            path='/contact'
            element={<Contact targetRef={targetRef} />}
          />
          <Route
            path='/login'
            element={<LoginFinal reloadApp={reloadApp} />}
          />
          <Route
            path='/signup'
            element={<SignupFinal />}
          />
          <Route exact path='/coursepage' element={<Coursepage targetRef={targetRef} />} />
          <Route
            path='/quiz'
            element={<Quiz />}
          />
          <Route
            path='/userprofile'
            element={<UserProfile reloadApp={reloadApp} />}
          />

        </Routes>
      </CourseProvider>
      {shouldDisplayFooter && <Footer />}
      {isVisible && (<button className="scroll-to-top" onClick={scrollToTop}>
        <MdOutlineKeyboardArrowUp />
      </button>)}

    </>
  );
}

export default App;
