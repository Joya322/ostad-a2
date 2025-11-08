import  { ThemeProvider } from "styled-components";
import ProductCard from "./components/ProductCard/ProductCard";
import { useState } from "react";
import { darkTheme, lightTheme } from "./themes";

function App() {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <button onClick={toggleTheme}>Dark Mode / Light Mode</button>
      <ProductCard />
    </ThemeProvider>
  );
}

export default App;
