import { useState } from "react";
import { createUser } from "../api/userApi";
import { userFormFields } from "../config/userFormConfig";
import {
  TextField,
  Button,
  Box,
  Paper,
  Typography,
  CircularProgress,
  MenuItem,
} from "@mui/material";

interface Props {
  onUserAdded: () => void;
}

const countryCodes = [
  { label: "India (+91)", value: "+91" },
  { label: "United States (+1)", value: "+1" },
  { label: "United Kingdom (+44)", value: "+44" },
  { label: "Australia (+61)", value: "+61" },
  { label: "Canada (+1)", value: "+1" },
];

const UserForm = ({ onUserAdded }: Props) => {
  const [formData, setFormData] = useState<any>({});
  const [countryCode, setCountryCode] = useState("+91");
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: any = {};

    userFormFields.forEach((field) => {
      if (field.required && !formData[field.name]) {
        newErrors[field.name] = `${field.label} is required`;
      }
    });

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    await createUser({
      ...formData,
      phone: `${countryCode} ${formData.phone}`,
    });

    setLoading(false);
    setFormData({});
    onUserAdded();
  };

  return (
    <Paper
      sx={{
        padding: 5,
        borderRadius: 3,
        border: "1px solid #e2e8f0",
      }}
    >
      <Typography
        variant="h5"
        fontWeight="700"
        mb={4}
        textAlign="center"
      >
        Add New User
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        display="flex"
        flexDirection="column"
        gap={3}
      >
        {userFormFields
          .filter((field) => field.name !== "phone")
          .map((field) => (
            <TextField
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.type}
              value={formData[field.name] || ""}
              onChange={handleChange}
              fullWidth
              error={Boolean(errors[field.name])}
              helperText={errors[field.name]}
            />
          ))}

        {/* Phone with Country Code */}
        <Box
          display="flex"
          gap={2}
          flexDirection={{ xs: "column", sm: "row" }}
        >
          <TextField
            select
            label="Country Code"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            sx={{ minWidth: 180 }}
          >
            {countryCodes.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Phone Number"
            name="phone"
            value={formData.phone || ""}
            onChange={handleChange}
            fullWidth
            error={Boolean(errors.phone)}
            helperText={errors.phone}
          />
        </Box>

        <Button
          variant="contained"
          size="large"
          type="submit"
          disabled={loading}
          sx={{
            height: 48,
            fontWeight: 600,
            fontSize: "1rem",
            backgroundColor: "#1976d2",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
          }}
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Register User"
          )}
        </Button>
      </Box>
    </Paper>
  );
};

export default UserForm;
