import { theme } from "@/styles/theme";
import styled from "styled-components";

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
