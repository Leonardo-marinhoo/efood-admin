import { theme } from "@/styles/theme";
import styled from "styled-components";
import mobileLogo from "@/assets/logo.png";

export const Header = styled.header`
  width: 100%;
  min-height: ${theme.headerHeight}px;
  height: ${theme.headerHeight}px;
  background: white;
`;
export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  height: 100%;
`;

export const MobileLogo = styled.div`
  display: none;

  @media (max-width: ${theme.breakpoints.md}) {
    display: block;
    width: 100%;
    height: 100%;
    background-image: url("${mobileLogo}");
    background-repeat: no-repeat;
    background-size: contain;
  }
`;

export const SidebarToggle = styled.div`
  display: none;
  @media (max-width: ${theme.breakpoints.md}) {
    display: block;
  }
`;
