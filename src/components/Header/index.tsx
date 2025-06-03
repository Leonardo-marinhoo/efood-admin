import { Link, useNavigate } from 'react-router-dom';
import * as S from './styles';
import { theme } from '../../styles/theme';
import { useAuth } from '../../contexts/AuthContext';

export function Header() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/login');
  };

  return (
    <S.HeaderContainer>
      <S.HeaderContent>
        <S.Logo as={Link} to="/">
          Food<S.LogoIA>IA</S.LogoIA>
        </S.Logo>
        <S.Nav>
          <S.NavLink as={Link} to="/pdv">PDV</S.NavLink>
          <S.NavLink as={Link} to="/products">Produtos</S.NavLink>
          <S.NavLink as={Link} to="/categories">Categorias</S.NavLink>
          <S.NavLink as={Link} to="/orders">Pedidos</S.NavLink>
          <S.LogoutButton onClick={handleSignOut}>Sair</S.LogoutButton>
        </S.Nav>
      </S.HeaderContent>
    </S.HeaderContainer>
  );
} 