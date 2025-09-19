import React, { useState } from "react";
import { Edit } from "@mui/icons-material"; // 👈 add this import
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Switch,
  TablePagination,
  IconButton,
  TextField,
  Button,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { ArrowBack, ArrowForward, Visibility, Add } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

type Contact = {
  id: number;
  logo?: string | null;
  company: string;
  contactPerson: string;
  mobile: string;
  landline?: string;
  primaryEmail: string;
  secondaryEmail?: string;
  website?: string;
  category: string;
  subCategory?: string;
  keyOffering?: string;
  address?: string;
  description?: string;
  profile?: string;
  status: boolean;
};

const ContactPage: React.FC = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 1,
      logo: null,
      company: "Vibe Copilot",
      contactPerson: "Aniket Parker",
      mobile: "9876567890",
      landline: "87654",
      primaryEmail: "aniket@example.com",
      secondaryEmail: "aniket.secondary@example.com",
      website: "www.vibecopilot.com",
      category: "Sales",
      subCategory: "Software",
      keyOffering: "Digital Marketing",
      address: "123 Street, City",
      description: "Best in class sales solutions",
      profile: "Company profile here...",
      status: true,
    },
    {
      id: 2,
      logo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_light_color_92x30dp.png",
      company: "Google",
      contactPerson: "Sundar Pichai",
      mobile: "8888888888",
      landline: "0224567890",
      primaryEmail: "sundar.pichai@google.com",
      secondaryEmail: "contact@google.com",
      website: "www.google.com",
      category: "Marketing",
      subCategory: "Tech",
      keyOffering: "Marketing",
      address: "1600 Amphitheatre Parkway",
      description: "Search engine giant",
      profile: "Company profile here...",
      status: true,
    },
  ]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Dialog state
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const handleStatusChange = (id: number) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: !c.status } : c))
    );
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewClick = (contact: Contact) => {
    setSelectedContact(contact);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedContact(null);
  };

  const filteredContacts = contacts.filter((c) =>
    c.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Paper sx={{ p: 4, maxWidth: 1900, mx: "auto", mt: 4 }}>
      
      <Typography
        variant="h5"
        align="center"
        sx={{ fontWeight: "bold", mb: 3, color: "primary.main" }}
      >
        Contact List
      </Typography>

      <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search by Company name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: "400px" }}
        />
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{ backgroundColor: "#4f46e5", textTransform: "none" }}
          onClick={() => navigate("/add-contact")}
        >
          Add
        </Button>
      </Box>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "hsla(49, 11%, 79%, 1.00)" }}>
              <TableCell>Actions</TableCell>
              <TableCell>Logo</TableCell>
              <TableCell>Company Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Sub Category</TableCell>
              <TableCell>Contact Person</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Landline</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Key Offering</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredContacts
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((c) => (
                <TableRow key={c.id}>
                  <TableCell>
                    <IconButton onClick={() => handleViewClick(c)}>
                      <Visibility />
                    </IconButton>
                  </TableCell>
                  <TableCell>
                    {c.logo ? (
                      <img
                        src={c.logo}
                        alt="logo"
                        style={{ width: 40, height: 40, borderRadius: "50%" }}
                      />
                    ) : (
                      "No logo"
                    )}
                  </TableCell>
                  <TableCell>{c.company}</TableCell>
                  <TableCell>{c.category}</TableCell>
                  <TableCell>{c.subCategory || "-"}</TableCell>
                  <TableCell>{c.contactPerson}</TableCell>
                  <TableCell>{c.mobile}</TableCell>
                  <TableCell>{c.landline || "-"}</TableCell>
                  <TableCell>{c.primaryEmail}</TableCell>
                  <TableCell>{c.keyOffering || "-"}</TableCell>
                  <TableCell>
                    <Switch
                      checked={c.status}
                      onChange={() => handleStatusChange(c.id)}
                      color="success"
                    />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filteredContacts.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        ActionsComponent={({ count, page, rowsPerPage, onPageChange }) => (
          <div style={{ flexShrink: 0, marginLeft: "16px" }}>
            <IconButton
              onClick={(e) => onPageChange(e, page - 1)}
              disabled={page === 0}
            >
              <ArrowBack />
            </IconButton>
            <IconButton
              onClick={(e) => onPageChange(e, page + 1)}
              disabled={page >= Math.ceil(count / rowsPerPage) - 1}
            >
              <ArrowForward />
            </IconButton>
          </div>
        )}
      />

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
  <DialogTitle sx={{ textAlign: "center", fontWeight: "bold" }}>
    Contact Details
  </DialogTitle>
  
  <DialogContent dividers>
    {selectedContact && (
      <Paper sx={{ p: 3, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 3 }}>
        {/* Edit Button at Top Right */}
<Button
  variant="outlined"
  size="small"
  startIcon={<Edit />}
  sx={{
    position: "absolute",
    right: 16,
    top: 12,
    color: "black",
    borderColor: "black",
    backgroundColor: "white",
    textTransform: "none",
    "&:hover": { backgroundColor: "#f3f4f6" },
  }}
  onClick={() => {
    handleCloseDialog();
    navigate("/add-contact", { state: { contact: selectedContact } }); // 👈 pass contact data
  }}
>
  Edit
</Button>

        
        {/* Logo */}
        <Box sx={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center" }}>

        
          {selectedContact.logo ? (
            <img
              src={selectedContact.logo}
              alt="Logo"
              style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: "2px solid #ccc" }}
            />
          ) : (
            
            <Box sx={{ width: 120, height: 120, borderRadius: "50%", border: "2px dashed gray", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: "gray" }}>
              👤
            </Box>
          )}
        </Box>

        {/* Company Name */}
 <Typography><strong>Company Name:</strong> {selectedContact.company}</Typography>
              <Typography><strong>Contact Person:</strong> {selectedContact.contactPerson}</Typography>
              <Typography><strong>Mobile:</strong> {selectedContact.mobile}</Typography>
              <Typography><strong>Landline:</strong> {selectedContact.landline || "-"}</Typography>
              <Typography><strong>Primary Email:</strong> {selectedContact.primaryEmail}</Typography>
              <Typography><strong>Secondary Email:</strong> {selectedContact.secondaryEmail || "-"}</Typography>
              <Typography><strong>Website:</strong> {selectedContact.website || "-"}</Typography>
              <Typography><strong>Category:</strong> {selectedContact.category}</Typography>
              <Typography><strong>Sub Category:</strong> {selectedContact.subCategory || "-"}</Typography>
              <Typography><strong>Key Offering:</strong> {selectedContact.keyOffering || "-"}</Typography>
              <Typography sx={{ gridColumn: "1 / -1" }}><strong>Address:</strong> {selectedContact.address || "-"}</Typography>
              <Typography sx={{ gridColumn: "1 / -1" }}><strong>Description:</strong> {selectedContact.description || "-"}</Typography>
              <Typography sx={{ gridColumn: "1 / -1" }}><strong>Profile:</strong> {selectedContact.profile || "-"}</Typography>
              <Typography><strong>Status:</strong> {selectedContact.status ? "Active" : "Inactive"}</Typography>

      </Paper>
    )}
  </DialogContent>
  <DialogActions>
    <Button onClick={handleCloseDialog} variant="contained" color="primary" sx={{ mx: "auto" }}>
      Close
    </Button>
  </DialogActions>
</Dialog>

    </Paper>
  );
};

export default ContactPage;
