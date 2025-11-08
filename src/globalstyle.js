import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
*{
    margin: 0;
    padding 0;
    box-sizing: border-box;
    font-family: sans-serif, 'Poppins';
}
body{
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: ${(props) => props.theme.primaryColor};
    height: 100vh
}

button{
    cursor: pointer;
    margin-bottom: 20px;
    padding: 12px 16px;
    border-radius: 8px;
    background-color: #c2ac0bff;
    color: white;
}


`;

export default GlobalStyle;
