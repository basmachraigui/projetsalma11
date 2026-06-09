import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from "axios";

export const getproducts=createAsyncThunk("product/get", async()=>{
  try {
    let result=axios.get("http://localhost:5000/product");
    return result
  } catch (error) {
   console.log(error) 
  }
});


export const deleteproduct=createAsyncThunk("product/delete", async(id)=>{
  try {
    let result=axios.delete(`http://localhost:5000/product/${id}`);
    return result
  } catch (error) {
   console.log(error) 
  }
});




export const addproduct=createAsyncThunk("product/add", async(newproduct)=>{
  try {
    let result=axios.post("http://localhost:5000/product/add", newproduct);
    return result
  } catch (error) {
   console.log(error) 
  }
});

 export const editproduct=createAsyncThunk("product/edit", async({id, edited})=>{
  try {
    let result=axios.put(`http://localhost:5000/product/${id}`, edited);
    return result
  } catch (error) {
   console.log(error) 
  }
});

const initialState = {
  productlist: [],
  status: null
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  
  },

 

  extraReducers: (builder) => {
    builder
    .addCase(getproducts.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(getproducts.fulfilled, (State, action) =>{
      State.Status = "success";
      State.productlist = action.payload.data.products;
    })
    .addCase(getproducts.rejected, (State) => {
      State.Status = "fail";
    })


    .addCase(deleteproduct.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(deleteproduct.fulfilled, (State, action) =>{
      State.Status = "success";
    
    })
    .addCase(deleteproduct.rejected, (State) => {
      State.Status = "fail";
    })




     .addCase(addproduct.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(addproduct.fulfilled, (State, action) =>{
      State.Status = "success";
    
    })
    .addCase(addproduct.rejected, (State) => {
      State.Status = "fail";
    })


      .addCase(editproduct.pending, (State) => {
      State.Sattus = "pending";
    })
    .addCase(editproduct.fulfilled, (State, action) =>{
      State.Status = "success";
    
    })
    .addCase(editproduct.rejected, (State) => {
      State.Status = "fail";
    });
  },

  
})

// Action creators are generated for each case reducer function
export const { } = productSlice.actions

export default productSlice.reducer