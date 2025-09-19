import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";

const CategoriesPage: React.FC = () => {
  const [mode, setMode] = useState<"category" | "subcategory">("category");

  const [categories, setCategories] = useState([
    { id: 1, name: "Accounts" },
    { id: 2, name: "Operation" },
    { id: 3, name: "Sales" },
  ]);

  const [subCategories, setSubCategories] = useState([
    { id: 1, category: "Accounts", name: "Software" },
    { id: 2, category: "Sales", name: "AMC-test" },
  ]);

  const [newCategory, setNewCategory] = useState("");
  const [newSubCategory, setNewSubCategory] = useState("");

  const handleModeChange = (_: React.MouseEvent<HTMLElement>, newMode: string | null) => {
    if (newMode !== null) {
      setMode(newMode as "category" | "subcategory");
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          textAlign: "center",
          fontSize: "20px",
          fontWeight: "bold",
          mb: 3,
          p: 1.5,
          borderRadius: "6px",
          background: "linear-gradient(to right,rgba(196, 199, 203, 1))",
          color: "black",
        }}
      >
        Setup Categories
      </Box>

     {/* Toggle Category / SubCategory */}
<Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
  <ToggleButtonGroup
    value={mode}
    exclusive
    onChange={handleModeChange}
  >
    <ToggleButton value="category">Category</ToggleButton>
    <ToggleButton value="subcategory">Sub Category</ToggleButton>
  </ToggleButtonGroup>
</Box>


{/* Input Fields */}
{mode === "category" ? (
  <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 3 }}>
    <TextField
      label="Enter Category"
      value={newCategory}
      onChange={(e) => setNewCategory(e.target.value)}
      size="small"
    />
    <Button variant="contained" color="primary">
      Add Category
    </Button>
  </Box>
) : (
  <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 3 }}>
    <TextField
      select
      label="Select Category"
      value={newCategory}
      onChange={(e) => setNewCategory(e.target.value)}
      size="small"
      sx={{ minWidth: 200 }}
    >
      {categories.map((cat) => (
        <MenuItem key={cat.id} value={cat.name}>
          {cat.name}
        </MenuItem>
      ))}
    </TextField>

    <TextField
      label="Enter Sub Category"
      value={newSubCategory}
      onChange={(e) => setNewSubCategory(e.target.value)}
      size="small"
      sx={{ minWidth: 200 }}
    />

    <Button variant="contained" color="primary">
      Add Sub Category
    </Button>
  </Box>
)}


      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: "linear-gradient(to right, rgba(196, 199, 203, 1))" }}>
              <TableCell sx={{ color: "black" }}>Sr. No.</TableCell>
              <TableCell sx={{ color: "black" }}>Category</TableCell>
              {mode === "subcategory" && (
                <TableCell sx={{ color: "black" }}>Sub Category</TableCell>
              )}
              <TableCell sx={{ color: "black" }}>Actions</TableCell>
            </TableRow>
          </TableHead>

       <TableBody>
  {(mode === "category" ? categories : subCategories).map((row, index) => (
    <TableRow key={row.id}>
      <TableCell>{index + 1}</TableCell>

      {/* Show Category column */}
     <TableCell>
  {row.name}
</TableCell>


      {/* Show Sub Category column only if mode=subcategory */} 
      {mode === "subcategory" && <TableCell>{row.name}</TableCell>}

      <TableCell>
        <IconButton color="primary">
          <EditIcon />
        </IconButton>
        <IconButton color="secondary">
          <VisibilityIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  ))}
</TableBody>


        </Table>
      </TableContainer>
    </Box>
  );
};

export default CategoriesPage;
