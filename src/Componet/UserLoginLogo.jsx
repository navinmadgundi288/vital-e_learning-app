import React, { useEffect, useState, useRef } from 'react';
import './Fonts.css';
import { CgClose, CgMenu } from "react-icons/cg";
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import logo from '../img/logo.png';
import './UserLoginLogo.css';
const UserLoginLogo = ({ scrollToTarget }) => {

  const [userLogin, setUserLogin] = useState(false);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Set up event listener for window resize
    window.addEventListener('resize', handleResize);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);




  const navigate = useNavigate();
  const goToCourse = () => {
    navigate("/");
  };


  const handleButtonClicked = () => {
    // Scroll to the target element when the button is clicked
    scrollToTarget.current.scrollIntoView({ behavior: 'smooth' });

  };
  const navLinkElsRef = useRef(null);

  const handleCourse = () => {
    goToCourse();
    handleButtonClicked();
  };
  useEffect(() => {
    const navLinkEls = navLinkElsRef.current.querySelectorAll('.nav_link');
    const windowPathname = window.location.pathname;

    navLinkEls.forEach(navLinkEl => {
      if (navLinkEl.getAttribute('href') === windowPathname) {
        navLinkEl.classList.add('active');
      }
    });
  }, []);


  const [isOpen, setIsOpen] = useState(false);

  const ToggleSidebar = () => {
    isOpen === true ? setIsOpen(false) : setIsOpen(true);
  }

  const toggleSidebarClosed = () => {
    setIsOpen(!isOpen);
  }


  return (
    <>
      <div className="navbar">
        <div className="logo_text">
          <Link to="/"><img src={logo} className="img" /></Link>
          <p class="inline-text">
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span className="vitalcode ">Vitalcode</span>
            </Link>
          </p>
        </div>
        <div className="nav_btn-user">

          <li><Link to='/quiz' className='link' id='Quiz'>Quiz</Link></li>
          <li><Link to='/contact' id='Contact' className='link'>Contact</Link></li>
          <li><Link to='/userprofile'><div className="user_login">
            <img
              src={localStorage.getItem('profile')}
              alt="userprofile"
              className='userprofile'
              onError={(e) => {
                e.target.src = 'path/to/placeholder-image.jpg'; // Replace with your placeholder image
              }}
            />
          </div></Link></li>
        </div>

        <div className="bars bar_open" onClick={ToggleSidebar}>
          <CgMenu />
        </div>
        <div className={`sidebar ${isOpen == true ? 'active' : ''}`}>
          <div className="sd-header">
            <div className="bars" id='bar' onClick={ToggleSidebar}>
              <CgClose />
            </div>
          </div>

          <div className="sd-body">
            <ul>
              <li><Link to='/quiz' onClick={toggleSidebarClosed} className='link' id='Quiz'>Quiz</Link></li>
              <li><Link to='/contact' onClick={toggleSidebarClosed} id='Contact' className='link' ref={navLinkElsRef}>Contact</Link></li>
              <li><Link to='/userprofile' onClick={toggleSidebarClosed}>
                <div className="user_login_bar">
                  {/* Use a placeholder image for debugging */}
                  <img
                    src={localStorage.getItem('profile')}
                    alt="userprofile"
                    className='userprofile'
                    onError={(e) => {
                      e.target.src = 'path/to/placeholder-image.jpg'; // Replace with your placeholder image
                    }}
                  />
                </div>
              </Link></li>
              {/* {localStorage.getItem('profile') ? (
                <Link to='/userprofile' onClick={toggleSidebarClosed}>
                  <div className="user_login_bar">
                    <img
                      src={localStorage.getItem('profile')}
                      alt="userprofile"
                      className='userprofile'
                      onError={(e) => {
                        e.target.src = 'path/to/placeholder-image.jpg';         }}
                    />
                  </div>
                </Link>
              ) : (
                <div className="user_login">
                  <img
                    src="path/to/placeholder-image.jpg" 
                    alt="placeholder"
                    className='userprofile'
                  />
                </div>
              )} */}
            </ul>
          </div>
        </div>
        <div className={`sidebar-overlay ${isOpen == true ? 'active' : ''}`} onClick={ToggleSidebar}></div>

      </div>

    </>
  );
}

export default UserLoginLogo;
