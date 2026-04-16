import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchQuestions } from '../slices/DataSlice';
import { logout } from '../slices/authSlice';

const User = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const qaList = useSelector((state) => state.qa.list);
  const totalQuestions = qaList.length; // Get the total count
  const { isLoggedIn } = useSelector((state) => state.auth);
  const [searchTerm, setSearchTerm] = useState(""); 

  // Helper to generate consistent light colors based on index
  const getCardStyle = (index) => {
    const colors = [
      { bg: '#E3F2FD', border: '#2196F3' }, // Blue
      { bg: '#F1F8E9', border: '#8BC34A' }, // Green
      { bg: '#FFF3E0', border: '#FF9800' }, // Orange
      { bg: '#FCE4EC', border: '#E91E63' }, // Pink
      { bg: '#F3E5F5', border: '#9C27B0' }, // Purple
      { bg: '#E0F2F1', border: '#009688' }, // Teal
      { bg: '#FFFDE7', border: '#FBC02D' }, // Yellow
    ];
    return colors[index % colors.length];
  };

  const filteredList = qaList.filter((item, index) => {
    const questionNumber = (index + 1).toString();
    return questionNumber.includes(searchTerm);
  });

  useEffect(() => {
    dispatch(fetchQuestions());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const styles = {
    page: { minHeight: '100vh', backgroundColor: '#f4f7f6', padding: '20px' },
    container: { maxWidth: '800px', margin: '0 auto', fontFamily: '"Poppins", sans-serif' },
    header: { 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      backgroundColor: '#ffffff', padding: '20px', borderRadius: '15px', 
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)', marginBottom: '30px' 
    },
    navBtn: { padding: '10px 20px', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '12px', transition: '0.3s' },
    searchBar: { 
      width: 'auto', padding: '15px 25px', borderRadius: '30px', border: 'none', 
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)', fontSize: '13px', marginBottom: '30px', outline: 'none' 
    },
    card: { 
      padding: '25px', borderRadius: '15px', marginBottom: '20px', 
      boxShadow: '0 4px 10px rgba(0,0,0,0.05)', borderLeft: '8px solid' 
    },
    qText: { fontSize: '18px', fontWeight: '700', color: '#2c3e50', marginBottom: '12px' },
    aBox: { backgroundColor: 'rgba(255,255,255,0.6)', padding: '15px', borderRadius: '10px', fontSize: '16px', color: '#34495e', border: '1px solid rgba(0,0,0,0.05)' },
    searchSection: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center', // Centers search and badge on mobile
      marginBottom: '30px',
      gap: '12px'
    },
    searchBar: { 
      width: '100%', // Makes it full width on mobile
      maxWidth: '400px',
      padding: '14px 25px', 
      borderRadius: '30px', 
      border: 'none', 
      boxShadow: '0 4px 12px rgba(0,0,0,0.08)', 
      fontSize: '16px', 
      outline: 'none',
      boxSizing: 'border-box',
      marginBottom:'10px'
    },
    badge: {
      fontSize: '14px',
      fontWeight: '600',
      color: '#ffffff',
      backgroundColor: '#1a73e8', // Matching your primary blue
      padding: '6px 16px',
      borderRadius: '20px',
      boxShadow: '0 2px 8px rgba(26, 115, 232, 0.3)',
      display: 'inline-block',
      letterSpacing: '0.5px'
    }
    
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header Section */}
        <header style={styles.header}>
          <h1 style={{ margin: 0, color: '#2c3e50', fontSize: '28px' }}>Bible Quizz</h1>

          <div style={{ display: 'flex', gap: '10px' }}>
            {isLoggedIn ? (
              <>
                <Link to="/admin" style={{ ...styles.navBtn, backgroundColor: '#e8f0fe', color: '#1a73e8' }}>Admin</Link>
                <button onClick={handleLogout} style={{ ...styles.navBtn, backgroundColor: '#ffebee', color: '#c62828', border: 'none', cursor: 'pointer' }}>Logout</button>
              </>
            ) : (
              <Link to="/login" style={{ ...styles.navBtn, backgroundColor: '#1a73e8', color: '#fff' }}><h3>N.PoulRaju</h3></Link>
            )}
          </div>
        </header>

        <span style={{ 
                fontSize: '13px', 
                color: 'var(--text-muted)', 
                backgroundColor: 'rgba(255,255,255,0.1)', 
                padding: '2px 8px', 
                borderRadius: '10px',
                margin:'0px 50px 5px 50px',
                display: 'inline-block'
        }}>
              Total: {totalQuestions} Questions
        </span>

        {/* Search Section */}
        <input 
          type="number" placeholder="🔍 Search question by number..." 
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchBar}
        />

        {/* List Section */}
        {filteredList.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#7f8c8d', fontSize: '18px' }}>No questions found matching your search.</p>
        ) : (
          filteredList.map((item) => {
            // const originalIndex = qaList.findIndex(q => q.id === item.id);
            // const displayIndex = index + 1;
            // Find the position in the main list to get the real Q-Number
            const qIndex = qaList.findIndex(q => q.id === item.id);
            const design = getCardStyle(qIndex);
            
            return (
              <div key={item.id} style={{ ...styles.card, backgroundColor: design.bg, borderLeftColor: design.border }}>
                <div style={styles.qText}>
                  <span style={{ color: design.border, marginRight: '10px' }}>Q-{qIndex + 1}</span>
                  {item.question}
                </div>
                <div style={styles.aBox}>
                  <strong>Answer:</strong> {item.answer}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default User;
