import React, { useState } from 'react';
import axios from 'axios';
import './SignupFinal.css';
import './Popup/Font1.css';
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdOutlineEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import EmailVerification from './Popup/EmailVerification';
const SignupFinal = () => {
    const [isSignUp, setIsSignUp] = useState(false);

    const [step, setStep] = useState(1);
    const [username, setUsername] = useState('');
    const [fullName, setFullName] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [formErrors, setFormErrors] = useState({});
    const [userRole, setUserRole] = useState('STUDENT');


    const SignupFinalData = {
        fullName,
        username,
        password,
        email,
        mobileNumber,
        userRole,
    };

    const validateForm = () => {
        const errors = {};

        if (!username.trim()) {
            errors.username = 'Username is required';
        }

        if (!fullName.trim()) {
            errors.fullName = 'Fullname is required';
        }

        if (!password.trim()) {
            errors.password = 'Password is required';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.trim() || !emailRegex.test(email)) {
            errors.email = 'Enter a valid email address';
        }

        const phoneRegex = /^\+?[0-9]{10,}$/;
        if (!mobileNumber.trim() || !phoneRegex.test(mobileNumber)) {
            errors.mobileNumber = 'Enter a valid phone number';
        }

        return errors;
    };
    const handleVerify=()=>{
        setIsSignUp(true);
    }
    const handleEmailVerify = async (e) => {
      
        e.preventDefault();
        const errors = validateForm();

        if (Object.keys(errors).length === 0) {
            try {
                const response = await axios.post('http://192.168.0.138:8080/register', SignupFinalData, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (response.status === 200) {
                    console.log('Form submitted successfully!');
                    console.log(response.data);
                    setStep(2);
                    handleVerify();
                } else {
                    console.error('Error submitting the form:', response.statusText);
                }
            } catch (error) {
                console.error('Error submitting the form:', error);
            }
        } else {
            const errorMessage = Object.values(errors).join('\n');
            window.alert(errorMessage);
        }

    };


    const [isPassShow, setPassShow] = useState(false);
    const [passType, setPassType] = useState('password');

    const passShowHide = () => {
        setPassShow(!isPassShow);
        setPassType(isPassShow ? 'password' : 'text');
    };


    return (
        <>
            <div className="signup_cont">
                <div className="signupleft">

                </div>
                <div className="right_signup">
                    <div className="image_logo">
                        <img className='imglg' src={require('../img/border_logo_2.png')} alt="border_logo" />
                        <h1>Vitalcode</h1>
                        <h4>EXPLORE THE INTERNALS</h4>
                    </div>
                    <div className="form_signup">
                        <form onSubmit={handleEmailVerify}>
                            <h1>Sign Up</h1>
                            <div className="labels">
                                <label>Full Name</label><br />
                                <input type="text" className='fullname' name="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} /><br />
                                <label>username</label><br />
                                <input type="text" className='fullname' name="username" value={username} onChange={(e) => setUsername(e.target.value)} /><br />
                                <label>password</label><br />
                                <input type="password" className='pass_word' name="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br />
                                <label>Email</label><br />
                                <input type="email" className='email' name="email" value={email} onChange={(e) => setEmail(e.target.value)} /><br />
                                <label>Mobile Number</label><br />
                                <input type="number" className='mobno' name="mobileNumber" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} /><br />
                                <div className="singup_btn">
                                    <button className="sngp">Sign Up</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            {
                isSignUp && (<EmailVerification/>)
            }
        </>
    );
}

export default SignupFinal;
