import "./App.css";
import { Route, Routes } from "react-router-dom";
import EmpDashboard from "./components/EmpDashboard";
import EmpDetails from "./components/EmpDetails";
import EmpForm from "./components/EmpForm";
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<EmpDashboard />} />
        <Route path="/view/:id" element={<EmpDetails/>} />
        <Route path="/edit/:id" element={<EmpForm/>} />
        <Route path="/add" element={<EmpForm/>} />
        {/* <Route path="/add" element={<EmployeeForm />} />
        <Route path="/edit/:id" element={<EmployeeForm />} />
        <Route path="/view/:id" element={<EmployeeDetails />} /> */}
      </Routes>
    </div>
  );
}

export default App;
