import { useState, type ReactNode } from "react";
import * as S from "./style";
import { Sidebar } from "@/components/Sidebar";
import Header from "../Header";

type LayoutProps = {
  children: ReactNode;
};
const LayoutContainer = ({ children }: LayoutProps) => {
  const [collapsedSidebar, setCollapsedSidebar] = useState(false);
  return (
    <S.Layout>
      <Sidebar
        collapsed={collapsedSidebar}
        toggleCollapse={() => setCollapsedSidebar(!collapsedSidebar)}
      />
      <S.SideLayout>
        <Header toggleCollapse={() => setCollapsedSidebar(!collapsedSidebar)} />
        <S.MainContent>{children}</S.MainContent>
      </S.SideLayout>
    </S.Layout>
  );
};

export default LayoutContainer;
