import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    NavLink,
    useNavigate
} from "react-router-dom";

function Navbar() {
    return (
        <div>
            <NavLink
                to="/"
                style={({ isActive }) => ({
                    fontWeight: isActive ? "bold" : "normal",
                    marginRight: "15px"
                })}
            >
                Home
            </NavLink>

            <NavLink
                to="/about"
                style={({ isActive }) => ({
                    fontWeight: isActive ? "bold" : "normal",
                    marginRight: "15px"
                })}
            >
                About
            </NavLink>

            <NavLink
                to="/contact"
                style={({ isActive }) => ({
                    fontWeight: isActive ? "bold" : "normal"
                })}
            >
                Contact
            </NavLink>

            <hr />
        </div>
    );
}

function Home() {
    const navigate = useNavigate();

    return (
        <div>
            <h2>Home Page</h2>
            <button onClick={() => navigate("/contact")}>
                Go to Contact
            </button>
        </div>
    );
}

function About() {
    return (
        <div>
            <h2>About Page</h2>
        </div>
    );
}

function Contact() {
    const navigate = useNavigate();

    function handleSubmit() {
        alert("Form Submitted");
        navigate("/");
    }

    return (
        <div>
            <h2>Contact Page</h2>
            <input type="text" placeholder="Enter Name" />
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>React Router App</h1>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;