import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
  }

  body {
    background-color: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.text};
    font-family: ${(props) => props.theme.typography.fontFamily};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4 {
    font-weight: 500;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  button, input, textarea {
    font-family: ${(props) => props.theme.typography.fontFamily};
  }

  button {
    font-weight: 500;
  }

  input, textarea, select {
    font-size: ${(props) => props.theme.typography.fontSize.md};
  }

  a {
    color: inherit;
    text-decoration: none;
    transition: color ${(props) => props.theme.transitions.default};

    &:hover {
      color: inherit;
    }
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${(props) => props.theme.colors.background};
    border-radius: ${(props) => props.theme.borderRadius.sm};
  }

  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.borderRadius.sm};
    
    &:hover {
      background: ${(props) => props.theme.colors.textLight};
    }
  }

  /* Remove outline for non-keyboard focus */
  :focus:not(:focus-visible) {
    outline: none;
  }

  /* Show outline for keyboard focus */
  :focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.primary};
    outline-offset: 2px;
  }
`;

type ContainerProps = {
  $flexDirection?: "row" | "column";
};

export const Container = styled.div<ContainerProps>`
  display: flex;
  flex-direction: ${(props) =>
    props.$flexDirection ? props.$flexDirection : "column"};
  padding: clamp(1rem, 2.25vw, 2.5rem);
  margin: 0 auto;
  width: 100%;
  height: 100%;
  padding-bottom: 2rem;
  overflow: visible;
`;
