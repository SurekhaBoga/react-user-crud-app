import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Snackbar,
  Alert,
} from "@mui/material";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [activeTab, setActiveTab] = useState(0);

  const handleUserAdded = () => {
    setRefresh(!refresh);
    setSnackbarMessage("User registered successfully");
    setActiveTab(1); // Switch to User List
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        padding: { xs: 2, md: 6 },
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Box sx={{ width: "100%", maxWidth: "900px" }}>
        <Typography
          variant="h4"
          fontWeight="700"
          textAlign="center"
          mb={4}
        >
          User Management
        </Typography>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={(e, value) => setActiveTab(value)}
          centered
          sx={{ mb: 4 }}
        >
          <Tab label="Add User" />
          <Tab label="User List" />
        </Tabs>

        {activeTab === 0 && (
          <UserForm onUserAdded={handleUserAdded} />
        )}

        {activeTab === 1 && (
          <UserList refresh={refresh} />
        )}

        <Snackbar
          open={snackbarMessage !== ""}
          autoHideDuration={3000}
          onClose={() => setSnackbarMessage("")}
        >
          <Alert
            severity="success"
            sx={{ width: "100%" }}
            onClose={() => setSnackbarMessage("")}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}

export default App;
