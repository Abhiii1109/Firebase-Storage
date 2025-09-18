import React from "react";
import { Container, Typography, Box } from "@mui/material";
import RegistrationForm from "./components/RegistrationForm";
import UserList from "./components/UserList";
import "./styles/App.css";

function App() {
  return (
    <Container maxWidth="md">
      <Box textAlign="center" my={4}>
        <Typography variant="h3" gutterBottom>
          Firebase CRUD Registration
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Add, View, Update & Delete Users (Real-time)
        </Typography>
      </Box>
      <RegistrationForm />
      <UserList />
    </Container>
  );
}

export default App;
