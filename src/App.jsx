import { Route, Routes } from "react-router-dom";
import Nav from "./Components/Nav";
import ProductPage from "./Pages/ProductPage";
import CartPage from "./Pages/CartPage";

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </>
  );
}
