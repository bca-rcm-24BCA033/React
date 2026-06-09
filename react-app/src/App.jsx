import { useState } from "react";
import "./App.css";

function App() {
  const [student, setstudent] = useState({
    name : "",
    age:"",
    course:"",
  });

  const [students,setStudents] = useState([]);

   const handleChange = (e) => {
    setstudent({
      ...student,
      [e.target.name] : e.target.value,
    });
   };

   const addStudent = () => {
    if (!student.name || !student.age || !student.course) {
      alert("please fill all fields");
      return;
    }
    setStudents([...students, student]);

    setstudent({
      name : "",
      age : "",
      course : "",
    });
   };


   //HTML
   return(
    <div>

      <header className="header">
        <h1>Student Management Portal</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#students">Student</a>
          <a href="#courses">Courses</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Welcome To Student Portal </h2>
        <p>
          Manage student records easily using react.
        </p>
      </section>

      <section className="cards">
        <div className="card">
          <h3>Students</h3>
          <p> Track entolled courses and batches</p>
        </div>
        <div className="card">
          <h3>Courses</h3>
          <p>Track enrolled courses and batches</p>
        </div>
        <div className="card">
          <h3>Reports</h3>
          <p> Generate reports and monitor in one places </p>
        </div>
        <div className="card">
          <h3>Skils</h3>
          <p>Learn about more skill like Web Devlopmet,Data Analysic</p>
        </div>
      </section>

      <section className="form-container">
        <h2>Add Student</h2>
        <input 
        type="text" 
        name="name"
        placeholder="Student Name"
        value={student.name} 
        onChange={handleChange}
        />

        <input 
        type="number" 
        name="age"
        placeholder="Age"
        value={student.age} 
        onChange={handleChange}
        />

        <input 
        type="text" 
        name="course"
        placeholder="Course"
        value={student.course} 
        onChange={handleChange}
        />
        <button onClick={addStudent}>
          Add Student
        </button>
      </section>

      <section className="table-container">
        <h2>Student Records</h2>

        {students.length === 0 ? (
          <p>No Records Found!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
              </tr>
            </thead>

          <tbody>
            { students.map((stu, index) => (
              <tr key={index}>
                <td>{stu.name}</td>
                <td>{stu.age}</td>
                <td>{stu.course}</td>
              </tr>
            ))}
          </tbody>
          </table>
        )}   
      </section>
      <section className="links">
        <h2>Learning Resources</h2>
        <a 
        href="https://react.dev"
        target="_blank"
        rel="noreferrer">
          MDN Web Docs
        </a>
        <a 
        href="https://react.dev"
        target="_blank"
        rel="noreferrer">
          MDN Web Docs
        </a>
        <a 
        href="https://react.dev"
        target="_blank"
        rel="noreferrer">
          React Documentaion
        </a>
        <a 
        href="https://react.dev"
        target="_blank"
        rel="noreferrer">
          Vite Documentaion
        </a>
      </section>

      <footer className="footer">
        <p>
          @ 2020 student managment Potal | Bulit with React
        </p>
      </footer>
    </div>
   )
   
}
export default App;