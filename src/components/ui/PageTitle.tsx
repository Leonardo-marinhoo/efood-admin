import React from "react";
import styled from "styled-components";
import { theme } from "@/styles/theme";

const PageTitleWrapper = styled.h2`
  font-size: 1.25rem;
  font-weight: 500;
  color: ${theme.colors.text};
  letter-spacing: -0.035em;
  margin: 0;
`;

interface PageTitleProps {
  children: React.ReactNode;
}

export const PageTitle: React.FC<PageTitleProps> = ({ children }) => (
  <PageTitleWrapper>{children}</PageTitleWrapper>
);

export default PageTitle;
