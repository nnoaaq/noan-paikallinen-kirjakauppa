import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import DeleteIcon from "@mui/icons-material/Delete";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { useState } from "react";
ModuleRegistry.registerModules([AllCommunityModule]);
function Booktable({ books, setBooks }) {
  function deleteBook(isbn) {
    setBooks((prevBooks) =>
      prevBooks.filter((prevBook) => prevBook.isbn !== isbn)
    );
  }
  const [columnDefinitions, setColumnDefinitions] = useState([
    { field: "title" },
    { field: "author" },
    { field: "year" },
    { field: "isbn" },
    { field: "price", valueFormatter: (params) => params.value + " €" },
    {
      cellRenderer: (params) => {
        return (
          <Button
            color="error"
            onClick={() => {
              deleteBook(params.data.isbn);
            }}
          >
            <DeleteIcon fontSize="medium" />
          </Button>
        );
      },
    },
  ]);
  return (
    <>
      <Box style={{ width: "100%", height: "100%" }}>
        <AgGridReact
          rowData={books}
          columnDefs={columnDefinitions}
          defaultColDef={{ sortable: true, filter: true, resizable: true }}
        />
      </Box>
    </>
  );
}
export default Booktable;
