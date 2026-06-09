import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from "axios";

export const getcommandes=createAsyncThunk("commande/get", async()=>{
  try {
    let result=axios.get("http://localhost:5000/commande");
    return result
  } catch (error) {
   console.log(error) 
  }
});


export const deletecommande=createAsyncThunk("commande/delete", async(id)=>{
  try {
    let result=axios.delete(`http://localhost:5000/commande/${id}`);
    return result
  } catch (error) {
   console.log(error) 
  }
});




export const addcommande=createAsyncThunk("commande/add", async(newcommande)=>{
  try {
    let result=axios.post("http://localhost:5000/commande/add", newcommande);
    return result
  } catch (error) {
   console.log(error) 
  }
});

 export const editcommande=createAsyncThunk("commande/edit", async({id, edited})=>{
  try {
    let result=axios.put(`http://localhost:5000/commande/${id}`, edited);
    return result
  } catch (error) {
   console.log(error) 
  }
});

const initialState = {
  commandelist: [],
  status: null
}

export const commandeSlice = createSlice({
  name: 'commande',
  initialState,
  reducers: {
  
  },

 

  extraReducers: (builder) => {
    builder
    .addCase(getcommandes.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(getcommandes.fulfilled, (State, action) =>{
      State.Status = "success";
      State.commandelist = action.payload.data.commande;
    })
    .addCase(getcommandes.rejected, (State) => {
      State.Status = "fail";
    })


    .addCase(deletecommande.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(deletecommande.fulfilled, (State, action) =>{
      State.Status = "success";
    
    })
    .addCase(deletecommande.rejected, (State) => {
      State.Status = "fail";
    })




     .addCase(addcommande.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(addcommande.fulfilled, (State, action) =>{
      State.Status = "success";
    
    })
    .addCase(addcommande.rejected, (State) => {
      State.Status = "fail";
    })


      .addCase(editcommande.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(editcommande.fulfilled, (State, action) =>{
      State.Status = "success";
    
    })
    .addCase(editcommande.rejected, (State) => {
      State.Status = "fail";
    });
  },

  
})

// Action creators are generated for each case reducer function
export const { } = commandeSlice.actions

export default commandeSlice.reducer