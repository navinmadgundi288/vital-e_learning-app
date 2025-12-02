import React, { useState } from 'react';
import axios from 'axios';
import "./LoginFinal.css";
import "./Popup/Font1.css";
import { useNavigate } from 'react-router-dom';

const LoginFinal = ({ reloadApp }) => {

    //const [isLogin, setIsLogin] = useState(false);
    //    let isLogin = false;
    const navigate = useNavigate();
    const handleLoginUser = () => {
        // isLogin(true);
        navigate('/');
        reloadApp();
    };
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {

        e.preventDefault();
        const errors = validateForm();

        if (Object.keys(errors).length === 0) {
            try {
                const response = await axios.post('http://192.168.0.138:8080/login', {
                    username,
                    password,
                }, {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    
                });

                if (response.status === 200) {
                    console.log('Login successful!');
                    console.log(response.data);
                    localStorage.setItem('student', JSON.stringify(response.data));
                    await fetch('http://192.168.0.138:8080/manage/api/getProfile', {
                        headers: {
                            'Authorization': response.data.token
                        }
                    }
                    )
                        .then((response) => {
                            // console.log("hello2");
                            return response.arrayBuffer();
                        })
                        .then((buffer) => {
                            const base64Flag = 'data:image/jpeg;base64,';
                            const imageStr = arrayBufferToBase64(buffer);
                            localStorage.setItem('profile', base64Flag + imageStr);
                        })
                        .catch((error) => {
                            console.error('Error fetching the image:', error);
                        });
                    // handleLoginUser();
                } else {
                    console.error('Error during login:', response.statusText);
                }
            } catch (error) {
                console.error('Error during login:', error);
            }
        } else {
            const errorMessage = Object.values(errors).join('\n');
            window.alert(errorMessage);
        }
        // handleLoginUser();
    };

    const arrayBufferToBase64 = (buffer) => {
        let binary = '';
        const bytes = new Uint8Array(buffer);
        const len = bytes.byteLength;
        for (let i = 0; i < len; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return window.btoa(binary);
    };

    const validateForm = () => {
        const errors = {};

        if (!username.trim()) {
            errors.username = 'Username is required';
        }

        if (!password.trim()) {
            errors.password = 'Password is required';
        }

        return errors;
    };

    const [isPassShow, setPassShow] = useState(false);
    const [passType, setPassType] = useState('password');

    const passShowHide = () => {
        setPassShow(!isPassShow);
        setPassType(isPassShow ? 'password' : 'text');
    };
    return (
        <>
            <div className="login_main">
                <div className="login_left">

                </div>
                <div className="right_log">
                    <div className="left_logo">
                        <img
                            className="border_logo_log"
                            src={require("../img/border_logo_2.png")}
                            alt="border_logo"
                        />
                        <h1>Vitalcode</h1>
                        <h5>EXPLORE THE INTERNALS</h5>
                    </div>
                    <div className="form_login">
                        <form onSubmit={handleLogin}>
                            <h1>Log In</h1>
                            <div className="login_labels">
                                <label>username </label><br />
                                <input type="text" className="log_user" value={username} onChange={(e) => setUsername(e.target.value)} /><br />
                                <label>password</label><br />
                                <input type="password" className="log_pass" value={password} onChange={(e) => setPassword(e.target.value)} /><br />
                                <label>forgot password ?</label>
                                {/* <label style={{marginLeft:'10vw', fontSize:'2vw', textDecoration:'none'}}><Link to="/signup">Sign Up</Link></label><br /> */}

                                <div className="button_container">
                                    <button className="button_log" >Log In</button>
                                </div>
                            </div>
                        </form>
                    </div>

                </div>

            </div>
        </>
    );
};

export default LoginFinal;