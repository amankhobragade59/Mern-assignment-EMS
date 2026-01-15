import  {createSlice} from '@reduxjs/toolkit'

const initialState = {
    employees: [],
    selectedEmployee:null,
}

export const employeeSlice = createSlice({
    name:"employee",
    initialState,
    reducers:{
        setEmployees: (state,action)=>{
            state.employees = action.payload ?? [];
        },
        setSelectedEmployee: (state,action)=>{
            state.selectedEmployee = action.payload ?? null;
        },
        clearSelectedEmployee: (state) => {
        state.selectedEmployee = null;
        },
    }
})

export const {setEmployees,setSelectedEmployee,clearSelectedEmployee} = employeeSlice.actions;
export default employeeSlice.reducer;