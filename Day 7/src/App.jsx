import { useState, useEffect } from "react";
import "./App.css";
import API from "./services/api";
/*
function App() {

    // Store form data
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        role: "student"
    });

    // Store all users
    const [users, setUsers] = useState([]);

    // Store selected image
    const [image, setImage] = useState(null);

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    // GET - Fetch all users using Axios
    async function fetchUsers() {
        try {
            const response = await API.get("/");
            setUsers(response.data);

        } catch (error) {
            console.log("Error fetching users:", error);
        }
    }

    // POST - Create new user using Axios
    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append("name", formData.name);
            data.append("email", formData.email);
            data.append("age", Number(formData.age));
            data.append("role", formData.role);

            if (image) {
                data.append("image", image);
            }

            const response = await API.post("/", data);

            alert(response.data.message);

            // Clear form
            setFormData({
                name: "",
                email: "",
                age: "",
                role: "student"
            });

            setImage(null);
            e.target.reset();

            // Refresh user list
            fetchUsers();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "User creation failed"
            );
        }
    }

    // DELETE - Delete user using Axios
    
async function deleteUser(id) {
    try {
        const response = await API.delete(`/${id}`, {
            data: {
                role: "admin"
            }
        });

        alert(response.data.message);

        fetchUsers();

    } catch (error) {
        alert(
            error.response?.data?.message ||
            "Unable to delete user"
        );
    }
}


    // Load users when page opens
    useEffect(() => {
        fetchUsers();
    }, []);


    return (
        <div className="container">

            <h1>User Management System</h1>

            <p className="subtitle">
                Manage Your Users
            </p>

            {/* Add New User *//*}
            <div className="form-container">

                <h2>Add New User</h2>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Age</label>
                    <input
                        type="number"
                        name="age"
                        placeholder="Enter age"
                        value={formData.age}
                        onChange={handleChange}
                        min="1"
                        required
                    />

                    <label>Role</label>
                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="student">Student</option>
                        <option value="admin">Admin</option>
                    </select>

                    <label>Profile Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            setImage(e.target.files[0] || null);
                        }}
                    />

                    <button type="submit">
                        Create User
                    </button>

                </form>

            </div>

            {/* Display All Users *//*}
            <div className="users-container">

                <h2>All Users</h2>

                <button onClick={fetchUsers}>
                    Refresh Users
                </button>

                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan="6">
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            users.map((user) => (
                                <tr key={user._id}>

                                    <td>
                                        {user.imageUrl ? (
                                            <img
                                                src={user.imageUrl}
                                                alt={user.name}
                                                width="60"
                                                height="60"
                                                style={{
                                                    objectFit: "cover",
                                                    borderRadius: "50%"
                                                }}
                                            />
                                        ) : (
                                            "No image"
                                        )}
                                    </td>

                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.age}</td>
                                    <td>{user.role}</td>

                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() => deleteUser(user._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

            </div>

        </div>
    );
}*/

function App() {
    const [name, setName] = useState(localStorage.getItem("kaviya") || "kaviya");
    const [age, setAge] = useState(localStorage.getItem("age") || 18);

    return(
        <div>
            <h1>name:{name}</h1>
            <h1>age:{age}</h1>
        </div>
    );

}

export default App;