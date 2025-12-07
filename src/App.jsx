import { CartComponent } from "./Component/CartComponent";
import { Home } from "./pages/home";
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return (
    <>
      {/* <Home /> */}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/cart" element={<CartComponent />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
