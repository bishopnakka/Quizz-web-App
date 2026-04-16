import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy } from "firebase/firestore";

// 1. FETCH
export const fetchQuestions = createAsyncThunk('qa/fetch', async () => {
  // Use a query to sort by createdAt
  const q = query(collection(db, "questions"), orderBy("createdAt", "asc"));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
});

// 2. ADD
export const addQuestionToFirebase = createAsyncThunk('qa/add', async (newQA) => {
  const dataWithTime = {
    ...newQA,
    createdAt: Date.now() // Adds a number representing the exact time added
  };
  const docRef = await addDoc(collection(db, "questions"), dataWithTime);
  return { id: docRef.id, ...dataWithTime };
});

// 3. DELETE
export const deleteQuestion = createAsyncThunk('qa/delete', async (id) => {
  await deleteDoc(doc(db, "questions", id));
  return id;
});

// 4. UPDATE
export const updateQuestion = createAsyncThunk('qa/update', async ({ id, updatedData }) => {
  const docRef = doc(db, "questions", id);
  await updateDoc(docRef, updatedData);
  return { id, updatedData };
});

const DataSlice = createSlice({
  name: 'qa',
  initialState: { list: [], status: 'idle' },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(addQuestionToFirebase.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteQuestion.fulfilled, (state, action) => {
        state.list = state.list.filter(item => item.id !== action.payload);
      })
      .addCase(updateQuestion.fulfilled, (state, action) => {
        const index = state.list.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = { ...state.list[index], ...action.payload.updatedData };
        }
      });
  }
});

export default DataSlice.reducer;
