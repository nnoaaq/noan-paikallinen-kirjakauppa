import Appbar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import Box from "@mui/material/Box";
function Header({ setOpenNewBookDialog, setBoooks }) {
  return (
    <Appbar position="static" color="warning">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h4">Noan paikallinen kirjakauppa</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            onClick={() => setBoooks([])}
            variant="contained"
            color="error"
            endIcon={<DeleteIcon />}
            data-testid="deleteAllButton"
          >
            Poista kirjat
          </Button>
          <Button
            onClick={() => setOpenNewBookDialog(true)}
            variant="contained"
            color="success"
            endIcon={<AddIcon />}
            data-testid="newBookButton"
          >
            Lisää kirja
          </Button>
        </Box>
      </Toolbar>
    </Appbar>
  );
}
export default Header;
