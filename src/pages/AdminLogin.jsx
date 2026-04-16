import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../slices/authSlice'
import { useNavigate } from 'react-router-dom'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const AdminLogin = () => {
    const [user, setUser] = useState({ email: "", password: "" })
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const loginHandle = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    }

    const formHandle = async(e) => {
        e.preventDefault();
        const auth = getAuth(); // Initialize Firebase Auth
        
      try {
        // This actually logs you into Firebase properly
        const userCredential = await signInWithEmailAndPassword(auth, user.email, user.password);
        const firebaseUser = userCredential.user;

        const adminData = { 
            email: firebaseUser.email, 
            uid: firebaseUser.uid, 
            role: "admin" 
        }; 
        
        dispatch(login(adminData));
        navigate("/admin");
    } catch (error) {
        console.error(error.message);
        alert("Login Failed: " + error.message);
    }
    }

    // --- STYLING OBJECTS ---
    const styles = {
        container: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#f0f2f5',
            fontFamily: 'Arial, sans-serif'
        },
        card: {
            backgroundColor: 'white',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            width: '100%',
            maxWidth: '350px',
            textAlign: 'center'
        },
        title: {
            color: '#1a73e8',
            marginBottom: '20px',
            fontSize: '24px'
        },
        form: {
            display: 'flex',
            flexDirection: 'column',
            gap: '15px'
        },
        input: {
            padding: '12px',
            borderRadius: '6px',
            border: '1px solid #ccc',
            fontSize: '16px',
            outline: 'none'
        },
        button: {
            padding: '12px',
            backgroundColor: '#1a73e8',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
        },
        homeLink: {
            marginTop: '20px',
            display: 'block',
            color: '#5f6368',
            textDecoration: 'none',
            fontSize: '14px'
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Admin Login</h2>
                <form onSubmit={formHandle} style={styles.form}>
                    <input 
                        type="email" 
                        name='email' 
                        value={user.email} 
                        placeholder='Email' 
                        onChange={loginHandle}
                        style={styles.input}
                        required
                    />
                    <input 
                        type="password" 
                        name='password' 
                        value={user.password} 
                        placeholder='Password' 
                        onChange={loginHandle}
                        style={styles.input}
                        required
                    />
                    <button type='submit' style={styles.button}>
                        Login
                    </button>
                </form>
                <a href="/" style={styles.homeLink}>← Back to Questions</a>
            </div>
        </div>
    )
}

export default AdminLogin
