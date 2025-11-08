import styled, { ThemeProvider } from "styled-components";
import ProductCard from "./components/ProductCard/ProductCard";
import { useState } from "react";
import { darkTheme, lightTheme } from "./themes";
import GlobalStyle from "./globalstyle";

function App() {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);

  const ToggleButton = styled.button`
     
      border: 1px solid skyblue;
      padding: 8px 12px;
      border-radius: 8px;
      background-color: ${(props) => props.theme.secondaryColor};
      color: white;
      cursor: pointer;
    
  `;

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyle />
      <div>
        <ToggleButton onClick={toggleTheme}>Toggle Theme</ToggleButton>
        <ProductCard />
      </div>
    </ThemeProvider>
  );
}

export default App;
