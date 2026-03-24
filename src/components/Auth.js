import React, { useState } from 'react';
import { auth, provider, database } from '../config';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth'; 
import '../Auth.css';
import { TextField, Button } from '@mui/material';
import { ref, set } from 'firebase/database';

function Auth({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [nickname, setNickname] = useState('');

    const handleChangeEmail = (event) => {
        setEmail(event.target.value);
    };

    const handleChangePassword = (event) => {
        setPassword(event.target.value);
    };

    // const handleChangeNickname = (event) => {
    //     setNickname(event.target.value);
    // };

    const handleLogin = async () => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            alert('Sign in successful!');
            onLogin(user); // 傳遞用戶物件給 onLogin 函數
        } catch (error) {
            alert(error.message);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const userCredential = await signInWithPopup(auth, provider);
            const user = userCredential.user;
            alert('Sign in with Google successful!');
            onLogin(user); // 傳遞用戶物件給 onLogin 函數
        } catch (error) {
            alert(error.message);
        }
    };

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
    
            // 如果用戶的 displayName 屬性不存在，則要求輸入暱稱
            if (!user.displayName) {
                const inputNickname = prompt("Please enter your nickname:");
                if (inputNickname && inputNickname.trim() !== '') {
                    const trimmedNickname = inputNickname.trim();
    
                    // 在這裡直接設置 nickname 並存入 database
                    setNickname(trimmedNickname);
                    const userId = user.uid; // 取得用戶的唯一ID
                    const userRef = ref(database, `users/${userId}`);
                    await set(userRef, {
                        nickname: trimmedNickname
                    });
    
                    // 更新用戶的 displayName 屬性
                    await updateProfile(user, { displayName: trimmedNickname });
                } else {
                    alert("Nickname cannot be empty. Please try again.");
                    return;
                }
            }
            // console.log("Nickname:", nickname);
    
            alert('Sign up successful!');
            onLogin(user); // 傳遞用戶物件給 onLogin 函數
        } catch (error) {
            alert(error.message);
        }
    };
    

    return (
        <div className="container">
            <div className="logo-container">
                <label className="logo animation" style={{ fontSize: '28px' }}>CHATROOM</label>
            </div>
            <div className="input-container">
                <TextField
                    className="inputField"
                    id="outlined-basic"
                    label="Email address"
                    variant="outlined"
                    value={email}
                    onChange={handleChangeEmail}
                    required
                    InputProps={{ style: { borderColor: '#000000' } }}
                />
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <TextField
                    className="inputField"
                    id="outlined-basic"
                    label="Password"
                    variant="outlined"
                    value={password}
                    onChange={handleChangePassword}
                    required
                    InputProps={{ style: { borderColor: '#000000' } }}
                />
            </div>
            <div className="button-container">
                <Button variant="contained" onClick={handleLogin} className="buttonField">Sign in</Button>
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <Button variant="contained" onClick={handleGoogleLogin} className="buttonField">Login with Google</Button>
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <div className="space"></div> {/* 添加一個空的 div 元素 */}  
                <Button variant="contained" onClick={handleSignUp} className="buttonField">Sign Up</Button>
            </div>
        </div>
    );
    
}

export default Auth;