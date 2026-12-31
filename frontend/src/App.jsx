// import React, { useState } from "react";
// import axios from "axios";
// import "./App.css";
 
// // const API = "https://jwt-student-app.onrender.com/api";
// const API = "https://jwt-student-app-3hp4.onrender.com/api";
 
// function App() {
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");
//     const [token, setToken] = useState(
//         localStorage.getItem("token") || ""
//     );
//     const [students, setStudents] = useState([]);
//     const [name, setName] = useState("");
//     const [course, setCourse] = useState("");
//     const [message, setMessage] = useState("");
 
//     // Login and receive the JWT from Express
//     const handleLogin = async (e) => {
//         e.preventDefault();
 
//         try {
//             const response = await axios.post(
//                 `${API}/login`,
//                 { "username":username, "password":password }
//             );
 
//             const receivedToken = response.data.token;
 
//             localStorage.setItem("token", receivedToken);
//             setToken(receivedToken);
//             setMessage("Login successful!");
 
//             await fetchStudents(receivedToken);
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message || "Login failed"
//             );
//         }
//     };
 
//     // Call a protected API with the Bearer token
//     const fetchStudents = async (jwtToken = token) => {
//         try {
//             const response = await axios.get(
//                 `${API}/students`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${jwtToken}`
//                     }
//                 }
//             );
 
//             setStudents(response.data.students);
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message ||
//                 "Unable to fetch students"
//             );
//         }
//     };
 
//     // Add a student
//     const addStudent = async (e) => {
//         e.preventDefault();
 
//         try {
//             await axios.post(
//                 `${API}/students`,
//                 { name, course },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             );
 
//             setName("");
//             setCourse("");
//             setMessage("Student added successfully!");
//             await fetchStudents();
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message ||
//                 "Unable to add student"
//             );
//         }
//     };
 
//     // Delete a student
//     const deleteStudent = async (id) => {
//         try {
//             await axios.delete(
//                 `${API}/students/${id}`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             );
 
//             await fetchStudents();
//             setMessage("Student deleted successfully!");
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message || "Delete failed"
//             );
//         }
//     };
 
//     // Logout
//     const logout = () => {
//         localStorage.removeItem("token");
//         setToken("");
//         setStudents([]);
//         setMessage("Logged out successfully");
//     };
 
//     return (
//         <div className="container">
//             <h1>Secure Student Management</h1>
//             <p className="message">{message}</p>
 
//             {!token ? (
//                 <form onSubmit={handleLogin} className="login">
//                     <h2>User Login</h2>
 
//                     <input
//                         type="text"
//                         placeholder="Username"
//                         value={username}
//                         onChange={e => setUsername(e.target.value)}
//                         required
//                     />
 
//                     <input
//                         type="password"
//                         placeholder="Password"
//                         value={password}
//                         onChange={e => setPassword(e.target.value)}
//                         required
//                     />
 
//                     <button type="submit">Login</button>
//                 </form>
//             ) : (
//                 <div>
//                     <h2>Student Dashboard</h2>
//                     <p>JWT Authentication Successful!</p>
 
//                     <button onClick={logout}>Logout</button>
//                     <button onClick={() => fetchStudents()}>
//                         Get Students
//                     </button>
 
//                     <form onSubmit={addStudent} className="add-form">
//                         <h3>Add New Student</h3>
 
//                         <input
//                             placeholder="Student Name"
//                             value={name}
//                             onChange={e => setName(e.target.value)}
//                             required
//                         />
 
//                         <input
//                             placeholder="Course"
//                             value={course}
//                             onChange={e => setCourse(e.target.value)}
//                             required
//                         />
 
//                         <button type="submit">Add Student</button>
//                     </form>
 
//                     <h3>Student List</h3>
 
//                     <table>
//                         <thead>
//                             <tr>
//                                 <th>ID</th>
//                                 <th>Name</th>
//                                 <th>Course</th>
//                                 <th>Action</th>
//                             </tr>
//                         </thead>
 
//                         <tbody>
//                             {students.map(student => (
//                                 <tr key={student.id}>
//                                     <td>{student.id}</td>
//                                     <td>{student.name}</td>
//                                     <td>{student.course}</td>
//                                     <td>
//                                         <button
//                                             onClick={() =>
//                                                 deleteStudent(student.id)
//                                             }
//                                         >
//                                             Delete
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}
//         </div>
//     );
// }
 
// export default App;



// import React, { useState } from "react";
// import axios from "axios";
// import "./App.css";

// const API = "https://jwt-student-app-3hp4.onrender.com/api";

// function App() {
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");
//     const [token, setToken] = useState(
//         localStorage.getItem("token") || ""
//     );
//     const [students, setStudents] = useState([]);
//     const [name, setName] = useState("");
//     const [course, setCourse] = useState("");
//     const [message, setMessage] = useState("");

//     const handleLogin = async (e) => {
//         e.preventDefault();

//         try {
//             const response = await axios.post(
//                 `${API}/login`,
//                 { username, password }
//             );

//             const receivedToken = response.data.token;

//             localStorage.setItem("token", receivedToken);
//             setToken(receivedToken);
//             setMessage("Login successful!");

//             await fetchStudents(receivedToken);
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message || "Login failed"
//             );
//         }
//     };

//     const fetchStudents = async (jwtToken = token) => {
//         try {
//             const response = await axios.get(
//                 `${API}/students`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${jwtToken}`
//                     }
//                 }
//             );

//             setStudents(response.data.students);
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message ||
//                 "Unable to fetch students"
//             );
//         }
//     };

//     // Add student with duplicate validation
//     const addStudent = async (e) => {
//         e.preventDefault();

//         try {
//             const response = await axios.post(
//                 `${API}/students`,
//                 { name, course },
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             );

//             setName("");
//             setCourse("");
//             setMessage("Student successfully added!");

//             alert("Success!\nStudent successfully added.");

//             await fetchStudents();

//         } catch (error) {
//             if (error.response?.status === 409) {
//                 alert(
//                     "Duplicate Record!\nA student with the same name and course already exists."
//                 );
//                 setMessage("Duplicate Record!");
//             } else {
//                 setMessage(
//                     error.response?.data?.message ||
//                     "Unable to add student"
//                 );
//             }
//         }
//     };

//     const deleteStudent = async (id) => {
//         try {
//             await axios.delete(
//                 `${API}/students/${id}`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 }
//             );

//             await fetchStudents();
//             setMessage("Student deleted successfully!");
//         } catch (error) {
//             setMessage(
//                 error.response?.data?.message || "Delete failed"
//             );
//         }
//     };

//     const logout = () => {
//         localStorage.removeItem("token");
//         setToken("");
//         setStudents([]);
//         setMessage("Logged out successfully");
//     };

//     return (
//         <div className="container">
//             <h1>Secure Student Management</h1>

//             <p className="message">{message}</p>

//             {!token ? (
//                 <form onSubmit={handleLogin} className="login">
//                     <h2>User Login</h2>

//                     <input
//                         type="text"
//                         placeholder="Username"
//                         value={username}
//                         onChange={e => setUsername(e.target.value)}
//                         required
//                     />

//                     <input
//                         type="password"
//                         placeholder="Password"
//                         value={password}
//                         onChange={e => setPassword(e.target.value)}
//                         required
//                     />

//                     <button type="submit">Login</button>
//                 </form>
//             ) : (
//                 <div>
//                     <h2>Student Dashboard</h2>
//                     <p>JWT Authentication Successful!</p>

//                     <button onClick={logout}>Logout</button>

//                     <button onClick={() => fetchStudents()}>
//                         Get Students
//                     </button>

//                     <form onSubmit={addStudent} className="add-form">
//                         <h3>Add New Student</h3>

//                         <input
//                             placeholder="Student Name"
//                             value={name}
//                             onChange={e => setName(e.target.value)}
//                             required
//                         />

//                         <input
//                             placeholder="Course"
//                             value={course}
//                             onChange={e => setCourse(e.target.value)}
//                             required
//                         />

//                         <button type="submit">Add Student</button>
//                     </form>

//                     <h3>Student List</h3>

//                     <table>
//                         <thead>
//                             <tr>
//                                 <th>ID</th>
//                                 <th>Name</th>
//                                 <th>Course</th>
//                                 <th>Action</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {students.map(student => (
//                                 <tr key={student.id}>
//                                     <td>{student.id}</td>
//                                     <td>{student.name}</td>
//                                     <td>{student.course}</td>
//                                     <td>
//                                         <button
//                                             onClick={() =>
//                                                 deleteStudent(student.id)
//                                             }
//                                         >
//                                             Delete
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default App;



import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import profilePhoto from "./assets/profile.png";

const API = "https://jwt-student-app-3hp4.onrender.com/api";

function App() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [message, setMessage] = useState("");
    const [popup, setPopup] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${API}/login`,
                { username, password }
            );

            const receivedToken = response.data.token;

            localStorage.setItem("token", receivedToken);
            setToken(receivedToken);
            setMessage("Login successful!");

            await fetchStudents(receivedToken);
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    const fetchStudents = async (jwtToken = token) => {
        try {
            const response = await axios.get(
                `${API}/students`,
                {
                    headers: {
                        Authorization: `Bearer ${jwtToken}`
                    }
                }
            );

            setStudents(response.data.students);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to fetch students"
            );
        }
    };

    const addStudent = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                `${API}/students`,
                { name, course },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const addedName = name.trim();

            setName("");
            setCourse("");
            setMessage("");

            setPopup({
                type: "success",
                title: "Student Added Successfully!",
                description: `${addedName} has been added to your student list.`
            });

            await fetchStudents();

        } catch (error) {
            if (error.response?.status === 409) {
                setPopup({
                    type: "duplicate",
                    title: "Duplicate Record Found!",
                    description:
                        "A student with the same name and course already exists."
                });
            } else {
                setPopup({
                    type: "error",
                    title: "Something Went Wrong",
                    description:
                        error.response?.data?.message ||
                        "Unable to add student. Please try again."
                });
            }
        }
    };

    const deleteStudent = async (id) => {
        try {
            await axios.delete(
                `${API}/students/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchStudents();
            setMessage("Student deleted successfully!");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Delete failed"
            );
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken("");
        setStudents([]);
        setMessage("Logged out successfully");
        setPopup(null);
    };

    const closePopup = () => setPopup(null);

    return (
        <div className="container">
            <h1>Secure Student Management</h1>

            <p className="message">{message}</p>

         {!token ? (
    <div className="login-layout">

        <div className="login-left">
            <form onSubmit={handleLogin} className="login">
                <h2>User Login</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>
            </form>
        </div>

        <div className="login-right">
            <img
                src={profilePhoto}
                alt="Profile"
                className="profile-photo"
            />

            <h2>Welcome to Student Management!</h2>
            <p>Your learning journey starts here.</p>
        </div>

    </div>
) : (
                <div>
                    <h2>Student Dashboard</h2>
                    <p>JWT Authentication Successful!</p>

                    <button onClick={logout}>Logout</button>

                    <button onClick={() => fetchStudents()}>
                        Get Students
                    </button>

                    <form onSubmit={addStudent} className="add-form">
                        <h3>Add New Student</h3>

                        <input
                            placeholder="Student Name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />

                        <input
                            placeholder="Course"
                            value={course}
                            onChange={e => setCourse(e.target.value)}
                            required
                        />

                        <button type="submit">Add Student</button>
                    </form>

                    <h3>Student List</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Course</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.map(student => (
                                <tr key={student.id}>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.course}</td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                deleteStudent(student.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {popup && (
                <div className="popup-overlay">
                    <div
                        className={`popup-card ${popup.type}`}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="popup-title"
                    >
                        <button
                            className="popup-close"
                            onClick={closePopup}
                            aria-label="Close dialog"
                        >
                            ×
                        </button>

                        <div className="popup-icon">
                            {popup.type === "success"
                                ? "✓"
                                : popup.type === "duplicate"
                                ? "!"
                                : "×"}
                        </div>

                        <h2 id="popup-title">{popup.title}</h2>

                        <p>{popup.description}</p>

                        {popup.type === "success" ? (
                            <div className="popup-actions">
                                <button
                                    className="popup-primary"
                                    onClick={closePopup}
                                >
                                    View Students
                                </button>

                                <button
                                    className="popup-secondary"
                                    onClick={closePopup}
                                >
                                    Add Another
                                </button>
                            </div>
                        ) : (
                            <div className="popup-actions">
                                <button
                                    className="popup-primary"
                                    onClick={closePopup}
                                >
                                    Try Again
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
