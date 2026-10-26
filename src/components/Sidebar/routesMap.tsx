import {
  MdDashboard,
  MdPointOfSale,
  MdFastfood,
  MdListAlt,
  MdTableRestaurant,
  MdStore,
  MdPeople,
  MdDeliveryDining,
  MdAssessment,
  MdAccountBalance,
  MdHistory,
} from "react-icons/md";

export const vendasLinks = [
  { to: "/pos", label: "POS", icon: <MdPointOfSale size={20} /> },
  { to: "/orders", label: "Pedidos", icon: <MdListAlt size={20} /> },
  { to: "/comandas", label: "Comandas", icon: <MdTableRestaurant size={20} /> },
];

const homeLink = {
  to: "/home",
  label: "Início",
  icon: <MdDashboard size={20} />,
};

export const adminLinks = [
  homeLink,
  {
    to: "/financeiro",
    label: "Financeiro",
    icon: <MdAccountBalance size={20} />,
  },
  {
    to: "/dashboard",
    label: "Histórico de Pedidos",
    icon: <MdHistory size={20} />,
  },
  {
    to: "/establishment-info-edit",
    label: "Estabelecimento",
    icon: <MdStore size={20} />,
  },
  { to: "/usuarios", label: "Usuários", icon: <MdPeople size={20} /> },
  { to: "/pacotes", label: "Pacotes", icon: <MdDeliveryDining size={20} /> },
  { to: "/products", label: "Produtos", icon: <MdFastfood size={20} /> },
  {
    to: "/entregas",
    label: "Pacotes em entrega",
    icon: <MdDeliveryDining size={20} />,
  },
  { to: "/dre", label: "Relatório DRE", icon: <MdAssessment size={20} /> },
];

export function getSidebarLinks(role_type?: string) {
  if (role_type === "delivery") {
    return [
      homeLink,
      {
        to: "/pacotes",
        label: "Pacotes",
        icon: <MdDeliveryDining size={20} />,
      },
      {
        to: "/entregas",
        label: "Pacotes em entrega",
        icon: <MdDeliveryDining size={20} />,
      },
    ];
  }
  if (role_type === "owner") {
    // Remove Pacotes e Pacotes em entrega
    return [...adminLinks, ...vendasLinks].filter(
      (item) => item.to !== "/pacotes" && item.to !== "/entregas"
    );
  }
  if (role_type === "kitchen") return [homeLink, ...vendasLinks.filter((item) => item.to === "/orders")];
  return [homeLink];
}
