import React from 'react'

function Register() {
    return (
        <div style={{ textAlign: "center" }}>
            <h1 style={{ color: "blue" }}>Registration Form</h1>
            <div style={{ marginTop: "10px", marginLeft: " 10px", padding: "10px" }}>
                <label>
                    Username :
                    <input type="text" placeholder='Enter Username' style={{}} />
                </label>
            </div>
            <div style={{ marginTop: "10px", marginLeft: " 10px", padding: "10px" }}>
                <label>
                    Password :
                    <input type="password" placeholder='Enter Password' style={{}} />
                </label>
            </div>

            <div>
                <button style={{ marginTop: "10px", color: "green", backgroundColor: "white" }}>Register</button>
            </div>
        </div>
    )
}

export default Register
