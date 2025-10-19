import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
function NewBook({ openNewBookDialog, setOpenNewBookDialog, setBooks }) {
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    year: "",
    isbn: "",
    price: "",
  });

  function addNewBook() {
    setBooks((prevBooks) => [...prevBooks, newBook]);

    handleClose();
  }
  function handleClose() {
    setOpenNewBookDialog(false);
    setNewBook({
      title: "",
      author: "",
      year: "",
      isbn: "",
      price: "",
    });
  }
  function handleChange(e) {
    setNewBook({
      ...newBook,
      [e.target.name]: e.target.value,
    });
  }
  return (
    <>
      <Dialog open={openNewBookDialog}>
        <DialogTitle variant="h5">Uuden kirjan tiedot</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            <TextField
              margin="normal"
              name="title"
              label="Nimi"
              variant="outlined"
              onChange={(e) => handleChange(e)}
            ></TextField>
            <TextField
              margin="normal"
              name="author"
              label="Tekijä"
              variant="outlined"
              onChange={(e) => handleChange(e)}
            ></TextField>
            <TextField
              margin="normal"
              name="year"
              label="Vuosi"
              variant="outlined"
              onChange={(e) => handleChange(e)}
            ></TextField>
            <TextField
              margin="normal"
              name="isbn"
              label="Isbn"
              variant="outlined"
              onChange={(e) => handleChange(e)}
            ></TextField>
            <TextField
              margin="normal"
              name="price"
              label="Hinta"
              variant="outlined"
              onChange={(e) => handleChange(e)}
            ></TextField>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => handleClose()}
            variant="contained"
            color="error"
            endIcon={<CloseIcon />}
          >
            Peruuta
          </Button>
          <Button
            onClick={() => addNewBook()}
            variant="contained"
            color="success"
            data-testid="addButton"
            endIcon={<AddIcon />}
          >
            Lisää kirja
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
export default NewBook;
