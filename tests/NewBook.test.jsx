import { findByText, getByText, render, screen } from "@testing-library/react";
import App from "../src/App";
import { expect, test } from "vitest";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
test("Uuden kirjan lisäys", async () => {
  render(<App />); // Tuodaan testiin puhdas <App /> komponentti
  const addNewBookButton = screen.getByTestId("newBookButton"); // Painike, jolla avataan lomake
  await userEvent.click(addNewBookButton); // Simuloidaan painikkeen painallusta
  const isbnField = await screen.getByLabelText("Isbn"); // Haetaan näytölle avautuneesta lomakkeesta isbn-kenttä
  const testIsbn = crypto.randomUUID(); // Luodaan tastausta varten uniikki ISBN
  await userEvent.type(isbnField, testIsbn); // Simuloidaan lomakkeen kirjoitusta > voisi myös täyttää muut kentät (nimi, tekijä, hinta, vuosi)
  const addBookButton = screen.getByTestId("addButton"); // Painike, jolla lisätään kirja
  await userEvent.click(addBookButton); // Simuloidaan painikkeen painallusta
  const newBookIsbn = await screen.findByText(testIsbn); // Odotetaan että näytölle ilmestyy aiemmin luotu ISBN
  expect(newBookIsbn).toBeInTheDocument(); // Varmennetaan että se on näytöllä.
});
test("Kaikkien kirjojen poisto", async () => {
  render(<App />);
  const deleteAllBooksButton = screen.getByTestId("deleteAllButton");
  await userEvent.click(deleteAllBooksButton);
  expect(JSON.parse(localStorage.getItem("books"))).toEqual([]); // Localstorage vastaa books-muuttujaa.
});
