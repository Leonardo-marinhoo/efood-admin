import type { ReactNode } from "react";
import * as S from "./style";
import { Sidebar } from "@/components/Sidebar";
import Header from "../Header";

type LayoutProps = {
  children: ReactNode;
};
const LayoutContainer = ({ children }: LayoutProps) => {
  return (
    <S.Layout>
      <Sidebar />
      <S.SideLayout>
        <Header />
        <S.MainContent>{children}</S.MainContent>
      </S.SideLayout>
    </S.Layout>
  );
};

export default LayoutContainer;
