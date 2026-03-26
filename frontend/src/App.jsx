import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddStudent from "./pages/AddStudent";
import StudentList from "./pages/StudentList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AddStudent />} />
        <Route path="/students" element={<StudentList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;