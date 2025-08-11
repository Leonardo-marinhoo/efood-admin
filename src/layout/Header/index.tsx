import * as S from "./style";
import { IoMdMenu } from "react-icons/io";

type HeaderProps = {
  toggleCollapse: () => void;
};

const Header = ({ toggleCollapse }: HeaderProps) => {
  return (
    <S.Header>
      <S.Container>
        <S.MobileLogo />
        <S.SidebarToggle>
          <IoMdMenu onClick={toggleCollapse} size={30} />
        </S.SidebarToggle>
      </S.Container>
    </S.Header>
  );
};

export default Header;
