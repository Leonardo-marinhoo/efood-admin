import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from './styles/theme';
import { AuthProvider } from './contexts/AuthContext';
import { Routes } from './routes';
import { GlobalStyle } from './styles/globalStyles';
import { Header } from './components/Header';
import styled from 'styled-components';

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: ${theme.colors.background};
`;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Router>
        <AuthProvider>
          <AppContainer>
            <Header />
            <Routes />
          </AppContainer>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}
