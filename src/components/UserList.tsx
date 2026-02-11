import { useEffect, useState, useMemo } from "react";
import {
  getUsers,
  deleteUser,
  updateUser,
} from "../api/userApi";
import {
  Box,
  Paper,
  Typography,
  Avatar,
  IconButton,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Snackbar,
  Alert,
  TextField,
  Pagination,
  CircularProgress,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface Props {
  refresh: boolean;
}

const ITEMS_PER_PAGE = 5;

const UserList = ({ refresh }: Props) => {
  const [users, setUsers] = useState<any[]>([]);
  const [editingUser, setEditingUser] = useState<any | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await getUsers();
    setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, [refresh]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      `${user.firstName} ${user.lastName} ${user.email}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [users, search]);

  const paginatedUsers = filteredUsers.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleDelete = async () => {
    if (deleteId !== null) {
      await deleteUser(deleteId);
      setDeleteId(null);
      fetchUsers();
      setSnackbarMessage("User deleted successfully");
    }
  };

  const handleUpdate = async () => {
    if (!editingUser) return;
    await updateUser(editingUser.id, editingUser);
    setEditingUser(null);
    fetchUsers();
    setSnackbarMessage("User updated successfully");
  };

  return (
    <>
      <Paper sx={{ padding: 5, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight="700" mb={3}>
          User List
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={3}>
          Total Users: {users.length}
        </Typography>

        <TextField
          placeholder="Search users..."
          fullWidth
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          sx={{ mb: 4 }}
        />

        {loading && (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        )}

        {!loading &&
          paginatedUsers.map((user, index) => (
            <Box key={user.id}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  py: 2,
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: "#f5f7fa",
                    borderRadius: "8px",
                    px: 1,
                  },
                }}
              >
                <Box display="flex" gap={2}>
                  <Avatar sx={{ bgcolor: "#1976d2" }}>
                    {user.firstName?.[0]}
                    {user.lastName?.[0]}
                  </Avatar>
                  <Box>
                    <Typography fontWeight="600">
                      {user.firstName} {user.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Box>
                </Box>

                <Box>
                  <IconButton
                    color="primary"
                    onClick={() => setEditingUser(user)}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => setDeleteId(user.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>

              {index !== paginatedUsers.length - 1 && <Divider />}
            </Box>
          ))}

        {!loading && filteredUsers.length > ITEMS_PER_PAGE && (
          <Box display="flex" justifyContent="center" mt={4}>
            <Pagination
              count={Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)}
              page={page}
              onChange={(e, value) => setPage(value)}
            />
          </Box>
        )}
      </Paper>

      {/* EDIT DIALOG */}
      <Dialog
        open={editingUser !== null}
        onClose={() => setEditingUser(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          {editingUser && (
            <>
              <TextField
                label="First Name"
                fullWidth
                sx={{ mb: 2 }}
                value={editingUser.firstName}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    firstName: e.target.value,
                  })
                }
              />
              <TextField
                label="Last Name"
                fullWidth
                sx={{ mb: 2 }}
                value={editingUser.lastName}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    lastName: e.target.value,
                  })
                }
              />
              <TextField
                label="Email"
                fullWidth
                sx={{ mb: 2 }}
                value={editingUser.email}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    email: e.target.value,
                  })
                }
              />
              <TextField
                label="Phone"
                fullWidth
                value={editingUser.phone}
                onChange={(e) =>
                  setEditingUser({
                    ...editingUser,
                    phone: e.target.value,
                  })
                }
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingUser(null)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleUpdate}>
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE DIALOG */}
      <Dialog
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
      >
        <DialogTitle>Delete User</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this user?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarMessage !== ""}
        autoHideDuration={3000}
        onClose={() => setSnackbarMessage("")}
      >
        <Alert severity="success">{snackbarMessage}</Alert>
      </Snackbar>
    </>
  );
};

export default UserList;
