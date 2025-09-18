import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { TextField, Button, Box, Paper } from "@mui/material";

function RegistrationForm() {
  const [user, setUser] = useState({ name: "", email: "", phone: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.name || !user.email || !user.phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "users"), user);
      setUser({ name: "", email: "", phone: "" });
      alert("User Registered Successfully!");
    } catch (err) {
      console.error("Error adding user: ", err);
    }
  };

  return (
    <Paper elevation={3} sx={{ padding: 3, marginBottom: 4 }}>
      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Full Name"
            name="name"
            value={user.name}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            value={user.email}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Phone"
            name="phone"
            value={user.phone}
            onChange={handleChange}
            fullWidth
          />
          <Button variant="contained" color="primary" type="submit">
            Register
          </Button>
        </Box>
      </form>
    </Paper>
  );
}

export default RegistrationForm;
