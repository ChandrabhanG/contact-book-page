import { BrowserRouter, Routes, Route } from "react-router-dom";
import ContactList from "./components/ContactPage";
import AddContact from "./components/AddContact";
import CategoryPage from "./components/CategoryPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        

        <Route path="/" element={<ContactList />} />
        <Route path="/add-contact" element={<AddContact />} />
        <Route path="/categoryPage" element={<CategoryPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
