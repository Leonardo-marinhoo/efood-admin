import type { ReactNode } from "react";
import { MdAccountBalance, MdDashboard, MdDeliveryDining, MdFastfood, MdPointOfSale, MdSettings } from "react-icons/md";

export type SidebarLink = { to: string; label: string; icon?: ReactNode };
export type SidebarGroup = { id: string; label: string; icon: ReactNode; children: SidebarLink[] };
export type SidebarEntry = SidebarLink | SidebarGroup;

const homeLink: SidebarLink = { to: "/home", label: "Início", icon: <MdDashboard size={20} /> };

const ownerNavigation: SidebarEntry[] = [
  homeLink,
  {
    id: "operation",
    label: "Operação",
    icon: <MdPointOfSale size={20} />,
    children: [
      { to: "/pos", label: "Ponto de venda" },
      { to: "/orders", label: "Pedidos" },
      { to: "/comandas", label: "Comandas" },
      { to: "/dashboard", label: "Histórico de pedidos" },
    ],
  },
  {
    id: "catalog",
    label: "Cardápio",
    icon: <MdFastfood size={20} />,
    children: [
      { to: "/products", label: "Produtos" },
      { to: "/components", label: "Componentes" },
      { to: "/rotating-menu", label: "Menu Rotativo" },
      { to: "/daily-menu", label: "Cardápio do dia" },
    ],
  },
  {
    id: "finance",
    label: "Financeiro",
    icon: <MdAccountBalance size={20} />,
    children: [
      { to: "/financeiro", label: "Visão financeira" },
      { to: "/dre", label: "Relatório DRE" },
    ],
  },
  {
    id: "settings",
    label: "Configurações",
    icon: <MdSettings size={20} />,
    children: [
      { to: "/establishment-info-edit", label: "Estabelecimento" },
      { to: "/usuarios", label: "Usuários" },
    ],
  },
];

export function getSidebarNavigation(roleType?: string): SidebarEntry[] {
  if (roleType === "owner") return ownerNavigation;
  if (roleType === "delivery") return [
    homeLink,
    {
      id: "deliveries",
      label: "Entregas",
      icon: <MdDeliveryDining size={20} />,
      children: [
        { to: "/pacotes", label: "Pacotes" },
        { to: "/entregas", label: "Em entrega" },
      ],
    },
  ];
  if (roleType === "kitchen") return [homeLink, { to: "/orders", label: "Pedidos", icon: <MdPointOfSale size={20} /> }];
  return [homeLink];
}

export function getSidebarLinks(roleType?: string): SidebarLink[] {
  return getSidebarNavigation(roleType).flatMap(entry => "children" in entry ? entry.children : [entry]);
}
