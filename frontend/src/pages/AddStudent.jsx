import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function AddStudent() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    status: "Active"
  });

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state) {
      setStudent(location.state);
    }
  }, []);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const submitStudent = async (e) => {
    e.preventDefault();

    if (student._id) {
      await axios.put(
        `http://localhost:5000/api/students/${student._id}`,
        student
      );
    } else {
      await axios.post("http://localhost:5000/api/students", student);
    }

    navigate("/students");
  };

  return (
    <div>
      <h2>{student._id ? "Edit Student" : "Add Student"}</h2>

      <form onSubmit={submitStudent}>

        <input name="name" placeholder="Name"
          value={student.name}
          onChange={handleChange}
        /><br/>

        <input name="email" placeholder="Email"
          value={student.email}
          onChange={handleChange}
        /><br/>

        <input name="course" placeholder="Course"
          value={student.course}
          onChange={handleChange}
        /><br/>

        <select name="status"
          value={student.status}
          onChange={handleChange}
        >
          <option>Active</option>
          <option>Inactive</option>
        </select><br/>

        <button type="submit">
          {student._id ? "Update" : "Add"}
        </button>

      </form>
    </div>
  );
}

export default AddStudent;