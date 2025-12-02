import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faBookOpen, faBell, faSignOutAlt, faCamera, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import './UserProfile.css';
import {useNavigate } from 'react-router-dom';
import './Fonts.css';

const UserProfile = ({reloadApp}) => {
  const navigate = useNavigate();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const fileInputRef = useRef();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);

  const [state, setState] = useState({
    fullName: '',
    user: '',
    mobileno: '',
    codeforcesprofileId: '',
    githubprofileId: '',
    linkedinprofileId: '',
    leetcodeprofileId: '',
    codechefprofileId: '',
    userFullName: '',
    isEditing: false,
    avatarImage: './img/avatar.png',

  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 992);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);



  const handleTextChange = (field, e) => {
    const newValue = e.target.value;

    setState((prevState) => ({
      ...prevState,
      [field]: newValue,
      user: field === 'user' ? newValue : prevState.user,
      userFullName: field === 'fullName' ? newValue : prevState.userFullName,
    }));
  };



  const handleInputChange = (field, e) => {
    setState({ ...state, [field]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      handleImageUpload(file);
    }
  };

  const handleImageUpload = (file) => {
    const { size, type } = file;

    // Check for valid image type
    if (!type.startsWith('image/')) {
      showImageError('Invalid image type. Please upload a valid image.');
      return;
    }

    const image = new Image();
    image.onload = () => {
      const { width, height } = image;

      if (isValidImage(size, width, height)) {
        // Use FileReader.readAsDataURL inside a Promise for better async handling
        loadImageDataUrl(file)
          .then((dataUrl) => {
            // Update state with the new image data
            setState((prevState) => ({
              ...prevState,
              avatarImage: dataUrl,
            }));

            // Log success message to the console (replace with your notification logic)
            console.log('Image uploaded successfully!');
          })
          .catch((error) => {
            console.error('Error reading image data:', error);
            showImageError('Error processing the uploaded image. Please try again.');
          });
      } else {
        showImageError('Invalid image dimensions or size. Please upload a valid image.');
      }
    };

    // Load image source
    image.src = URL.createObjectURL(file);
  };

  const loadImageDataUrl = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onloadend = () => {
        resolve(reader.result);
      };

      reader.onerror = (error) => {
        reject(error);
      };

      reader.readAsDataURL(file);
    });
  };


  const isValidImage = (size, width, height) => {
    // const maxSize = 100 * 1024; // 10kb
    // const maxDimension = 115;

    // return size <= maxSize && width <= maxDimension && height <= maxDimension;
    return true;
  };

  const showImageError = () => {
    alert('Please re-upload the icon. Image size must be below 10kb and dimensions below 115x115.');
  };

  const handleEditClick = () => {
    setState((prevState) => ({
      ...prevState,
      isEditing: !prevState.isEditing,
    }));
  };

  const handleSubmitClick = () => {
    console.log('Data saved:', state);
    setState((prevState) => ({
      ...prevState,
      isEditing: !prevState.isEditing,
    }));
  };


  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderFormRow = (label, inputProps) => (
    <div className="vital-form-row">
      <label>{label}:</label>
      <input {...inputProps} />
    </div>
  );

  const handleLogout = () => {
    localStorage.removeItem('student');
    navigate('/');
    reloadApp();
    
  }

  const labelName = 'Log Out';

  const renderNavItem = (icon, label) => {
    return (
      <div className="vital-nav-item nav-label">
        <span className='icon-label'><FontAwesomeIcon icon={icon} className="vital-white-icon" />
        {labelName ? <label onClick={handleLogout}>{label}</label> : <label>{label}</label>}</span>
      </div>
    );
  };

const renderProfileInput = (label, placeholder, field) => (
  <div className="vital-form-row">
    <label>{label}:</label>
    <div className="vital-custom-input-group" >
      <div className="vital-input-group-prepend">
        <span className="vital-input-group-text">{placeholder}</span>
      </div>
      <input
        type="text"
        className="vital-social-form-control"
        value={state[field]}
        onChange={(e) => handleInputChange(field, e)}
        readOnly={!isEditing}
      />
    </div>
  </div>
);

  const { isEditing, user, userFullName, avatarImage } = state;

  return (
    <div className="vital-app-container">
    
      <div className="vital-profile-container">

        <div className={`vital-sidebar `}>
          <div className="vital-avatar-container">
            <img src={avatarImage} alt="" />
            <div
              className="vital-upload-icon"
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
            >
              <FontAwesomeIcon icon={faCamera} className='facamera'/>
            </div>
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleFileChange}
              ref={fileInputRef}
            />
            <p className={`vital-user ${isEditing ? 'editing' : ''}`}>
              {userFullName || 'Full Name'}
            </p>
            <p className={`vital-useri ${isEditing ? 'editing' : ''}`}>
              @ {user || 'username'}
            </p>
          </div>

          <div className="vital-nav-items">

            <label className="vital-dash">Dashboard</label>
            {renderNavItem(faUser, 'Profile')}
            {renderNavItem(faBookOpen, 'Courses')}
            {renderNavItem(faBell, 'Notification')}
            {renderNavItem(faSignOutAlt, 'Log Out')}
          </div>
        </div>

        <div className="vital-main-content">
          <div className="vital-card-header">
            <label>Basics</label>
          </div>
          <div className="vital-card-body">
            <div className="vital-profile-card">

              {renderFormRow('FullName', { type: 'text', value: state.fullName, onChange: (e) => handleTextChange('fullName', e), readOnly: !isEditing })}
              {renderFormRow('UserName', { type: 'text', value: state.user, onChange: (e) => handleTextChange('user', e), readOnly: !isEditing })}
              {renderFormRow('MobileNo', { type: 'text', value: state.mobileno, onChange: (e) => handleTextChange('mobileno', e), readOnly: !isEditing })}


            </div>
          </div>

          <div className="vital-card-header">
            <label>Links</label>
          </div>

          <div className="vital-card-body">

            {renderProfileInput('Github', 'https://github.com/', 'githubprofileId')}
            {renderProfileInput('LeetCode', 'https://leetcode.com/', 'leetcodeprofileId')}
            {renderProfileInput('Linkedin', 'https://in.linkedin.com/in/', 'linkedinprofileId')}
            {renderProfileInput('CodeChef', 'https://www.codechef.com/', 'codechefprofileId')}
            {renderProfileInput('Codeforces', 'https://codeforces.com/', 'codeforcesprofileId')}

          </div>

          <div className="vital-profile-card">
            <div className="vital-buttons-container">
              <button onClick={handleEditClick}>
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
              {isEditing && (
                <button onClick={handleSubmitClick}>
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
