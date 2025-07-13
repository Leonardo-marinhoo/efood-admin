import React from "react";
import { PageTitleWrapper } from "./styles";

interface PageTitleProps {
  children: React.ReactNode;
}

export const PageTitle: React.FC<PageTitleProps> = ({ children }) => (
  <PageTitleWrapper>{children}</PageTitleWrapper>
);
