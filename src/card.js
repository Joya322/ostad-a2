import styled from "styled-components";
 const Card = styled.div`
  padding: 20px;
  border: 1px solid skyblue;
  border-radius: 12px;
  width: 350px;
  margin: auto;
  box-shadow: 0 0 12px #ddd;
  background-color: ${(props) => props.theme.primaryColor};

  img {
    border: 1px solid skyblue;
    width: 100%;
    border-radius: 12px;
  }

  h2 {
    font-size: 20px;
    font-weight: 700;
    margin-top: 12px;
    color: ${(props) => props.theme.secondaryColor};
  }

  p {
    font-size: 18px;
    font-weight: 500;
    margin: 12px 0;
    color: ${(props) => props.theme.secondaryColor};
  }

  button {
    border: 1px solid skyblue;
    padding: 8px 12px;
    border-radius: 8px;
    background-color: ${(props) => props.theme.secondaryColor};
    color: white;
    cursor: pointer;
  }
`;
export default Card;