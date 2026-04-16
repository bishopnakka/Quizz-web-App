import React, { useState,useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'; 
import { useNavigate } from 'react-router-dom';
import { logout } from '../slices/authSlice'; 
import { addQuestionToFirebase, deleteQuestion, updateQuestion,fetchQuestions } from '../slices/DataSlice'; 

const Admin = () => {
  const qaList = useSelector((state) => state.qa.list);
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState({ question: "", answer: "" });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filteredList = qaList.filter((item, index) => {
    const questionNumber = (index + 1).toString();
    return questionNumber.includes(searchTerm);
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const formHandle = (e) => {
    e.preventDefault();
    if(data.question && data.answer){
      dispatch(addQuestionToFirebase({ question: data.question, answer: data.answer }));
      setData({question:"", answer:""});
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this question?")) {
      dispatch(deleteQuestion(id));
    }
  };

  const handleEdit = (item) => {
    const newQuestion = prompt("Edit Question:", item.question);
    const newAnswer = prompt("Edit Answer:", item.answer);
    if (newQuestion && newAnswer) {
      dispatch(updateQuestion({ 
        id: item.id, 
        updatedData: { question: newQuestion, answer: newAnswer } 
      }));
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setTimeout(() => { navigate("/", { replace: true }); }, 0);
  };

    useEffect(() => {
    dispatch(fetchQuestions());
  }, [dispatch]);

  // --- STYLING OBJECTS ---
  const styles = {
    container: { maxWidth: '800px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
    logoutBtn: { padding: '8px 16px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px', backgroundColor: 'white', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' },
    input: { padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px' },
    submitBtn: { padding: '12px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' },
    searchBox: { marginTop: '30px', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eee' },
    card: { backgroundColor: 'white', padding: '15px', margin: '15px 0', borderRadius: '8px', borderLeft: '5px solid #4CAF50', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    actionBtns: { display: 'flex', gap: '10px' },
    editBtn: { padding: '6px 12px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    deleteBtn: { padding: '6px 12px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{margin: 0, color: '#333'}}>Admin Dashboard</h2>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>

      <form onSubmit={formHandle} style={styles.form}>
        <h4 style={{margin: 0}}>Add New Question</h4>
        <input 
          type="text" name="question" placeholder='Enter Question' 
          value={data.question} onChange={handleChange} required style={styles.input}
        />
        <input 
          type="text" name="answer" placeholder='Enter Answer' 
          value={data.answer} onChange={handleChange} required style={styles.input}
        />
        <button type='submit' style={styles.submitBtn}>Add to Database</button>
      </form>

      <div style={styles.searchBox}>
        <h3 style={{marginTop: 0}}>Manage Questions</h3>
        <input 
          type="number" placeholder="Search by Number..." 
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          style={{...styles.input, width: '100%', boxSizing: 'border-box'}}
        />
      </div>

      {filteredList.length === 0 ? <p style={{textAlign: 'center', color: '#777'}}>No questions found.</p> : (
        filteredList.slice().reverse().map((item) => {
          const originalNumber = qaList.findIndex(q => q.id === item.id) + 1;
          return (
            <div key={item.id} style={styles.card}>
              <div>
                <p style={{margin: '0 0 5px 0'}}><strong>Q{originalNumber}:</strong> {item.question}</p>
                <p style={{margin: 0, color: '#555'}}><strong>A:</strong> {item.answer}</p>
              </div>
              <div style={styles.actionBtns}>
                <button onClick={() => handleEdit(item)} style={styles.editBtn}>Edit</button>
                <button onClick={() => handleDelete(item.id)} style={styles.deleteBtn}>Delete</button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Admin;
