import React, { useState } from "react";
import { useLocation } from "react-router-dom";

import {
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  Typography,
  Box,
  Paper,
  SelectChangeEvent,
} from "@mui/material";



const AddContact: React.FC = () => {

     const location = useLocation();
const contactData = location.state?.contact; // 👈 get contact data from navigation

  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    mobile: "",
    landline: "",
    primaryEmail: "",
    secondaryEmail: "",
    website: "",
    category: "",
    subCategory: "",
    keyOffering: "",
    address: "",
    description: "",
    profile: "",
  });


  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [documentName, setDocumentName] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSelectChange = (e: SelectChangeEvent) => {
    const name = e.target.name as string;
    setFormData({
      ...formData,
      [name]: e.target.value,
    });
  };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setLogoPreview(URL.createObjectURL(file));
    }
  };

  const handleDocumentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setDocumentName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted:", formData);
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 1000, mx: "auto", mt: 4 }}>
      {/* Heading */}
      <Typography
        variant="h5"
        align="center"
        sx={{ fontWeight: "bold", mb: 3, color: "primary.main" }}
      >
        Add Business Contact
      </Typography>

      {/* Company Logo */}
      <Box display="flex" justifyContent="center" mb={4}>
        <input
          type="file"
          accept="image/*"
          id="logo-input"
          style={{ display: "none" }}
          onChange={handleLogoChange}
        />
        <Box
          onClick={() => document.getElementById("logo-input")?.click()}
          sx={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: "2px dashed gray",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            color: "gray",
            cursor: "pointer",
            overflow: "hidden",
          }}
        >
          {logoPreview ? (
            <img
              src={logoPreview}
              alt="Logo"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            "👤"
          )}
        </Box>
        
      </Box>
     
      {/* Form */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          gap: 3,
        }}
      >
        {/* Company Name */}
        <Box>
          <Typography sx={{ mb: 1 }}>Company Name :</Typography>
          <TextField
            fullWidth
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
          />
        </Box>

        {/* Contact Person */}
        <Box>
          <Typography sx={{ mb: 1 }}>Contact Person Name :</Typography>
          <TextField
            fullWidth
            name="contactPerson"
            value={formData.contactPerson}
            onChange={handleChange}
          />
        </Box>

        {/* Mobile */}
        <Box>
          <Typography sx={{ mb: 1 }}>Mobile Number :</Typography>
          <TextField
            fullWidth
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
          />
        </Box>

        {/* Landline */}
        <Box>
          <Typography sx={{ mb: 1 }}>Landline :</Typography>
          <TextField
            fullWidth
            name="landline"
            value={formData.landline}
            onChange={handleChange}
          />
        </Box>

        {/* Primary Email */}
        <Box>
          <Typography sx={{ mb: 1 }}>Primary Email :</Typography>
          <TextField
            fullWidth
            type="email"
            name="primaryEmail"
            value={formData.primaryEmail}
            onChange={handleChange}
          />
        </Box>

        {/* Secondary Email */}
        <Box>
          <Typography sx={{ mb: 1 }}>Secondary Email :</Typography>
          <TextField
            fullWidth
            type="email"
            name="secondaryEmail"
            value={formData.secondaryEmail}
            onChange={handleChange}
          />
        </Box>

        {/* Website */}
        <Box>
          <Typography sx={{ mb: 1 }}>Website :</Typography>
          <TextField
            fullWidth
            name="website"
            value={formData.website}
            onChange={handleChange}
          />
        </Box>

        {/* Category */}
        <Box>
          <Typography sx={{ mb: 1 }}>Category :</Typography>
          <FormControl fullWidth>
            <Select
              name="category"
              value={formData.category}
              onChange={handleSelectChange}
            >
              <MenuItem value="IT">IT</MenuItem>
              <MenuItem value="Finance">Finance</MenuItem>
              <MenuItem value="Education">Education</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Sub Category */}
        <Box>
          <Typography sx={{ mb: 1 }}>Sub Category :</Typography>
          <FormControl fullWidth>
            <Select
              name="subCategory"
              value={formData.subCategory}
              onChange={handleSelectChange}
            >
              <MenuItem value="Software">Software</MenuItem>
              <MenuItem value="Hardware">Hardware</MenuItem>
              <MenuItem value="Consulting">Consulting</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Key Offering */}
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography sx={{ mb: 1 }}>Key Offering :</Typography>
          <TextField
            fullWidth
            name="keyOffering"
            value={formData.keyOffering}
            onChange={handleChange}
          />
        </Box>

        {/* Address */}
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography sx={{ mb: 1 }}>Address :</Typography>
          <TextField
            fullWidth
            multiline
            rows={2}
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </Box>

        {/* Description */}
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography sx={{ mb: 1 }}>Description :</Typography>
          <TextField
            fullWidth
            multiline
            rows={2}
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </Box>

        {/* Profile */}
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography sx={{ mb: 1 }}>Profile :</Typography>
          <TextField
            fullWidth
            multiline
            rows={2}
            name="profile"
            value={formData.profile}
            onChange={handleChange}
          />
        </Box>

       {/* Upload Document */}
        <Box sx={{ gridColumn: "1 / -1" }}>
          <Typography sx={{ mb: 1 }}>Upload Document</Typography>
          <input
            type="file"
            id="document-input"
            style={{ display: "none" }}
            onChange={handleDocumentChange}
          />
          <Box
            onClick={() => document.getElementById("document-input")?.click()}
            sx={{
              border: "2px dashed gray",
              textAlign: "center",
              p: 4,
              borderRadius: 2,
              color: "text.secondary",
              cursor: "pointer",
            }}
          >
            {documentName ? documentName : "📂 Click to upload document"}
          </Box>
        </Box>

        {/* Submit Button */}
        <Box sx={{ textAlign: "center", gridColumn: "1 / -1" }}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default AddContact;
