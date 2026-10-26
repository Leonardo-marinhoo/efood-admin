import { theme } from "@/styles/theme";
import styled from "styled-components";

export const Layout = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 100dvh;
  /* padding-left: ${theme.sidebarWidth}px; */

  @media (max-width: ${theme.breakpoints.md}) {
    padding-left: 0;
  }
`;

export const SideLayout = styled.div`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  width: 100%;
  min-width: 0;
  background: ${theme.colors.background};
`;

export const MainContent = styled.main`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 0;
  flex: 1;
  overflow: auto;
`;
