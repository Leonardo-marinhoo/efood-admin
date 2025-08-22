import React, { useState, useEffect } from "react";
import {
  MdSearch,
  MdFilterList,
  MdFavoriteBorder,
  MdShoppingCart,
  MdDelete,
} from "react-icons/md";
import * as S from "./styles";
import { useGetCategoriesQuery } from "@/services/api/productCategoriesApi";
import type { Category } from "@/services/api/productCategoriesApi";
import { useGetProductsByCategoryQuery } from "@/services/api/productsApi";
import { useGetTableSessionsQuery } from "@/services/api/tableSessionsApi";
import {
  useUpdatePaymentStatusMutation,
  useAddOrderToSessionMutation,
} from "@/services/api/ordersApi";
import type { Product, ProductAddonRelation } from "@/types/product";
import type {
  ProductOption,
  OptionValue,
} from "@/services/api/productOptionsApi";
import ProductDetailsModal from "@/containers/ProductDetailsModal";
import OrderCheckoutModal from "@/containers/OrderCheckoutModal";
import type { LocalCartItem } from "@/types/order";
import LayoutContainer from "@/layout/LayoutContainer";
import { Container } from "@/styles/globalStyles";

// Componente para listar comandas
const ComandasList: React.FC<{
  onOpenComandaModal: (comanda: any) => void;
}> = ({ onOpenComandaModal }) => {
  const { data: sessions, isLoading, error } = useGetTableSessionsQuery();

  if (isLoading) {
    return <S.ComandasLoading>Carregando comandas...</S.ComandasLoading>;
  }

  if (error) {
    return <S.ComandasError>Erro ao carregar comandas</S.ComandasError>;
  }

  if (!sessions || sessions.length === 0) {
    return <S.ComandasEmpty>Nenhuma comanda encontrada</S.ComandasEmpty>;
  }

  // Filtrar apenas comandas abertas
  const openSessions = sessions.filter((session) => session.status === "open");

  if (openSessions.length === 0) {
    return <S.ComandasEmpty>Nenhuma comanda aberta no momento</S.ComandasEmpty>;
  }

  return (
    <S.ComandasGrid>
      {openSessions.map((session) => (
        <S.ComandaCard key={session.id}>
          <S.ComandaHeader>
            <S.ComandaTable>Mesa {session.table}</S.ComandaTable>
            <S.ComandaStatus $isOpen={session.status === "open"}>
              {session.status === "open" ? "Aberta" : "Fechada"}
            </S.ComandaStatus>
          </S.ComandaHeader>

          <S.ComandaOrders>
            <S.ComandaOrdersTitle>
              Comanda Aberta - Pedidos:
            </S.ComandaOrdersTitle>
            {session.orders && session.orders.length > 0 ? (
              session.orders.map((order) => (
                <S.ComandaOrderItem key={order.id}>
                  <S.ComandaOrderInfo>
                    <S.ComandaOrderStatus $status={order.status}>
                      {order.status === "pending"
                        ? "Pendente"
                        : order.status === "processing"
                        ? "Processando"
                        : order.status === "completed"
                        ? "Concluído"
                        : "Cancelado"}
                    </S.ComandaOrderStatus>
                    <S.ComandaOrderTotal>
                      R$ {parseFloat(order.total_amount || "0").toFixed(2)}
                    </S.ComandaOrderTotal>
                  </S.ComandaOrderInfo>
                  <S.ComandaOrderPaymentStatus $status={order.payment_status}>
                    {order.payment_status === "paid"
                      ? "Pago"
                      : order.payment_status === "pending"
                      ? "Pendente"
                      : "Cancelado"}
                  </S.ComandaOrderPaymentStatus>
                </S.ComandaOrderItem>
              ))
            ) : (
              <S.ComandaNoOrders>Nenhum pedido na comanda</S.ComandaNoOrders>
            )}
          </S.ComandaOrders>

          <S.ComandaActions>
            <S.ViewComandaButton onClick={() => onOpenComandaModal(session)}>
              Ver Detalhes
            </S.ViewComandaButton>
          </S.ComandaActions>
        </S.ComandaCard>
      ))}
    </S.ComandasGrid>
  );
};

// Modal de detalhes da comanda
const ComandaDetailsModal: React.FC<{
  comanda: any;
  onClose: () => void;
  onPaymentMethodChange: (
    orderId: number,
    method: "pix" | "credit" | "debit" | "cash" | ""
  ) => void;
  onMarkAsPaid: (orderId: number) => void;
  orderPaymentMethod: {
    [orderId: number]: "pix" | "credit" | "debit" | "cash" | "";
  };
}> = ({
  comanda,
  onClose,
  onPaymentMethodChange,
  onMarkAsPaid,
  orderPaymentMethod,
}) => {
  if (!comanda) return null;

  const totalComanda =
    comanda.orders?.reduce((sum: number, order: any) => {
      return sum + parseFloat(order.total_amount || "0");
    }, 0) || 0;

  const pedidosPendentes =
    comanda.orders?.filter(
      (order: any) =>
        order.status === "pending" || order.status === "processing"
    ).length || 0;

  const pedidosPagos =
    comanda.orders?.filter((order: any) => order.payment_status === "paid")
      .length || 0;

  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalHeader>
          <S.ModalTitle>
            Detalhes da Comanda - Mesa {comanda.table}
          </S.ModalTitle>
          <S.CloseButton onClick={onClose}>×</S.CloseButton>
        </S.ModalHeader>

        <S.ModalBody>
          {/* Resumo da Comanda */}
          <S.ComandaSummary>
            <S.SummaryItem>
              <S.SummaryLabel>Status:</S.SummaryLabel>
              <S.SummaryValue $status={comanda.status}>
                {comanda.status === "open" ? "Aberta" : "Fechada"}
              </S.SummaryValue>
            </S.SummaryItem>
            <S.SummaryItem>
              <S.SummaryLabel>Aberta em:</S.SummaryLabel>
              <S.SummaryValue>
                {new Date(comanda.opened_at).toLocaleString("pt-BR")}
              </S.SummaryValue>
            </S.SummaryItem>
            <S.SummaryItem>
              <S.SummaryLabel>Total da Comanda:</S.SummaryLabel>
              <S.SummaryValue $isTotal>
                R$ {totalComanda.toFixed(2)}
              </S.SummaryValue>
            </S.SummaryItem>
            <S.SummaryItem>
              <S.SummaryLabel>Pedidos Pendentes:</S.SummaryLabel>
              <S.SummaryValue $isPending>{pedidosPendentes}</S.SummaryValue>
            </S.SummaryItem>
            <S.SummaryItem>
              <S.SummaryLabel>Pedidos Pagos:</S.SummaryLabel>
              <S.SummaryValue $isPaid>{pedidosPagos}</S.SummaryValue>
            </S.SummaryItem>
          </S.ComandaSummary>

          {/* Lista Detalhada de Pedidos */}
          <S.PedidosSection>
            <S.PedidosTitle>Pedidos da Comanda:</S.PedidosTitle>
            {comanda.orders && comanda.orders.length > 0 ? (
              comanda.orders.map((order: any) => (
                <S.PedidoCard key={order.id}>
                  <S.PedidoHeader>
                    <S.PedidoId>Pedido #{order.id}</S.PedidoId>
                    <S.PedidoStatus $status={order.status}>
                      {order.status === "pending"
                        ? "Pendente"
                        : order.status === "processing"
                        ? "Processando"
                        : order.status === "completed"
                        ? "Concluído"
                        : "Cancelado"}
                    </S.PedidoStatus>
                  </S.PedidoHeader>

                  <S.PedidoInfo>
                    <S.PedidoTotal>
                      Total: R${" "}
                      {parseFloat(order.total_amount || "0").toFixed(2)}
                    </S.PedidoTotal>
                    <S.PedidoPaymentStatus $status={order.payment_status}>
                      {order.payment_status === "paid"
                        ? "Pago"
                        : order.payment_status === "pending"
                        ? "Pendente"
                        : "Cancelado"}
                    </S.PedidoPaymentStatus>
                  </S.PedidoInfo>

                  {/* Itens do Pedido */}
                  {order.items && order.items.length > 0 && (
                    <S.PedidoItems>
                      <S.ItemsTitle>Itens:</S.ItemsTitle>
                      {order.items.map((item: any) => (
                        <S.ItemRow key={item.id}>
                          <S.ItemInfo>
                            <S.ModalItemName>
                              {item.product?.name || "Produto"}
                            </S.ModalItemName>
                            <S.ModalItemQuantity>
                              x{item.quantity}
                            </S.ModalItemQuantity>
                          </S.ItemInfo>
                          <S.ModalItemPrice>
                            R$ {parseFloat(item.subtotal || "0").toFixed(2)}
                          </S.ModalItemPrice>
                        </S.ItemRow>
                      ))}
                    </S.PedidoItems>
                  )}

                  {/* Observações do Pedido */}
                  {order.notes && (
                    <S.PedidoNotes>
                      <S.NotesLabel>Observações:</S.NotesLabel>
                      <S.NotesText>{order.notes}</S.NotesText>
                    </S.PedidoNotes>
                  )}

                  {/* Controles de Pagamento */}
                  {order.payment_status !== "paid" &&
                    order.status !== "cancelled" && (
                      <S.PaymentControls>
                        <S.PaymentMethodSelector>
                          <S.PaymentMethodLabel>
                            Método de Pagamento:
                          </S.PaymentMethodLabel>
                          <S.PaymentMethodOptions>
                            <S.PaymentMethodOption
                              $isSelected={
                                orderPaymentMethod[order.id] === "pix"
                              }
                              onClick={() =>
                                onPaymentMethodChange(order.id, "pix")
                              }
                            >
                              <S.PaymentIcon>📱</S.PaymentIcon>
                              PIX
                            </S.PaymentMethodOption>
                            <S.PaymentMethodOption
                              $isSelected={
                                orderPaymentMethod[order.id] === "credit"
                              }
                              onClick={() =>
                                onPaymentMethodChange(order.id, "credit")
                              }
                            >
                              <S.PaymentIcon>💳</S.PaymentIcon>
                              Crédito
                            </S.PaymentMethodOption>
                            <S.PaymentMethodOption
                              $isSelected={
                                orderPaymentMethod[order.id] === "debit"
                              }
                              onClick={() =>
                                onPaymentMethodChange(order.id, "debit")
                              }
                            >
                              <S.PaymentIcon>💳</S.PaymentIcon>
                              Débito
                            </S.PaymentMethodOption>
                            <S.PaymentMethodOption
                              $isSelected={
                                orderPaymentMethod[order.id] === "cash"
                              }
                              onClick={() =>
                                onPaymentMethodChange(order.id, "cash")
                              }
                            >
                              <S.PaymentIcon>💰</S.PaymentIcon>
                              Dinheiro
                            </S.PaymentMethodOption>
                          </S.PaymentMethodOptions>
                        </S.PaymentMethodSelector>

                        <S.MarkAsPaidButton
                          onClick={() => onMarkAsPaid(order.id)}
                          disabled={!orderPaymentMethod[order.id]}
                        >
                          Marcar como Pago
                        </S.MarkAsPaidButton>
                      </S.PaymentControls>
                    )}

                  {/* Status de Pagamento */}
                  {order.payment_status === "paid" && (
                    <S.PaymentStatusPaid>
                      ✅ Pedido pago com sucesso
                    </S.PaymentStatusPaid>
                  )}
                </S.PedidoCard>
              ))
            ) : (
              <S.NoPedidos>Nenhum pedido nesta comanda</S.NoPedidos>
            )}
          </S.PedidosSection>
        </S.ModalBody>

        <S.ModalFooter>
          <S.ModalButton onClick={onClose}>Fechar</S.ModalButton>
        </S.ModalFooter>
      </S.ModalContent>
    </S.ModalOverlay>
  );
};

// Modal de seleção de modo de checkout
const CheckoutModeSelectionModal: React.FC<{
  cartItems: LocalCartItem[];
  total: number;
  onClose: () => void;
  onModeSelection: (mode: "new-order" | "existing-session") => void;
  onAddToExistingSession: () => void;
  tableSessions: any[];
  selectedExistingSession: any;
}> = ({
  cartItems,
  total,
  onClose,
  onModeSelection,
  onAddToExistingSession,
  tableSessions,
  selectedExistingSession,
}) => {
  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalHeader>
          <S.ModalTitle>Finalizar Pedido</S.ModalTitle>
          <S.CloseButton onClick={onClose}>×</S.CloseButton>
        </S.ModalHeader>

        <S.ModalBody>
          <S.CheckoutModeSection>
            {!selectedExistingSession ? (
              <>
                <S.ModeTitle>Selecione o tipo de pedido:</S.ModeTitle>

                <S.ModeOptions>
                  <S.ModeOption onClick={() => onModeSelection("new-order")}>
                    <S.ModeIcon>🆕</S.ModeIcon>
                    <S.ModeContent>
                      <S.ModeLabel>Nova Comanda</S.ModeLabel>
                      <S.ModeDescription>
                        Criar uma nova comanda para consumo no local
                      </S.ModeDescription>
                    </S.ModeContent>
                  </S.ModeOption>

                  <S.ModeOption
                    onClick={() => onModeSelection("existing-session")}
                    disabled={tableSessions.length === 0}
                  >
                    <S.ModeIcon>📋</S.ModeIcon>
                    <S.ModeContent>
                      <S.ModeLabel>Comanda Existente</S.ModeLabel>
                      <S.ModeDescription>
                        Adicionar pedidos a uma comanda já aberta
                        {tableSessions.length === 0 &&
                          " (Nenhuma comanda aberta)"}
                      </S.ModeDescription>
                    </S.ModeContent>
                  </S.ModeOption>
                </S.ModeOptions>
              </>
            ) : (
              <S.SelectedSessionSummary>
                <S.SelectedSessionTitle>
                  Comanda Selecionada: Mesa {selectedExistingSession.table}
                </S.SelectedSessionTitle>
                <S.SelectedSessionDetails>
                  Aberta em:{" "}
                  {new Date(selectedExistingSession.opened_at).toLocaleString(
                    "pt-BR"
                  )}
                </S.SelectedSessionDetails>
                <S.ChangeSessionButton
                  onClick={() => onModeSelection("existing-session")}
                >
                  Trocar Comanda
                </S.ChangeSessionButton>
              </S.SelectedSessionSummary>
            )}
          </S.CheckoutModeSection>

          <S.CartSummary>
            <S.SummaryTitle>Resumo do Carrinho:</S.SummaryTitle>
            <S.CartItemsList>
              {cartItems.map((item) => (
                <S.CartSummaryItem key={item.id}>
                  <S.CartItemName>{item.product.name}</S.CartItemName>
                  <S.CartItemDetails>
                    <S.CartItemQuantity>x{item.quantity}</S.CartItemQuantity>
                    <S.CartItemPrice>
                      R$ {item.totalPrice.toFixed(2)}
                    </S.CartItemPrice>
                  </S.CartItemDetails>
                </S.CartSummaryItem>
              ))}
            </S.CartItemsList>
            <S.CartTotal>
              <S.TotalLabel>Total:</S.TotalLabel>
              <S.TotalValue>R$ {total.toFixed(2)}</S.TotalValue>
            </S.CartTotal>
          </S.CartSummary>
        </S.ModalBody>

        <S.ModalFooter>
          {selectedExistingSession ? (
            <>
              <S.ModalButton onClick={onClose}>Cancelar</S.ModalButton>
              <S.ProceedToCheckoutButton onClick={onAddToExistingSession}>
                Continuar com Esta Comanda
              </S.ProceedToCheckoutButton>
            </>
          ) : (
            <S.ModalButton onClick={onClose}>Cancelar</S.ModalButton>
          )}
        </S.ModalFooter>
      </S.ModalContent>
    </S.ModalOverlay>
  );
};

// Modal de seleção de comanda existente
const ExistingSessionSelectionModal: React.FC<{
  cartItems: LocalCartItem[];
  total: number;
  onClose: () => void;
  onSessionSelection: (session: any) => void;
  selectedSession: any;
  tableSessions: any[];
}> = ({
  cartItems,
  total,
  onClose,
  onSessionSelection,
  selectedSession,
  tableSessions,
}) => {
  return (
    <S.ModalOverlay onClick={onClose}>
      <S.ModalContent onClick={(e) => e.stopPropagation()}>
        <S.ModalHeader>
          <S.ModalTitle>Selecionar Comanda Existente</S.ModalTitle>
          <S.CloseButton onClick={onClose}>×</S.CloseButton>
        </S.ModalHeader>

        <S.ModalBody>
          <S.SessionsSection>
            <S.SessionsTitle>Comandas Abertas:</S.SessionsTitle>
            {tableSessions.length === 0 ? (
              <S.NoSessions>Nenhuma comanda aberta no momento</S.NoSessions>
            ) : (
              <S.SessionsList>
                {tableSessions.map((session) => (
                  <S.SessionOption
                    key={session.id}
                    $isSelected={selectedSession?.id === session.id}
                    onClick={() => onSessionSelection(session)}
                  >
                    <S.SessionInfo>
                      <S.SessionTable>Mesa {session.table}</S.SessionTable>
                      <S.SessionDetails>
                        Aberta em:{" "}
                        {new Date(session.opened_at).toLocaleString("pt-BR")}
                      </S.SessionDetails>
                    </S.SessionInfo>
                    <S.SessionStatus>
                      {selectedSession?.id === session.id
                        ? "✓ Selecionada"
                        : "Clique para selecionar"}
                    </S.SessionStatus>
                  </S.SessionOption>
                ))}
              </S.SessionsList>
            )}
          </S.SessionsSection>

          {selectedSession && (
            <S.SelectedSessionInfo>
              <S.SelectedSessionTitle>
                Comanda Selecionada: Mesa {selectedSession.table}
              </S.SelectedSessionTitle>
              <S.ConfirmSelectionButton onClick={onClose}>
                Confirmar Seleção
              </S.ConfirmSelectionButton>
            </S.SelectedSessionInfo>
          )}
        </S.ModalBody>

        <S.ModalFooter>
          <S.ModalButton onClick={onClose}>Cancelar</S.ModalButton>
        </S.ModalFooter>
      </S.ModalContent>
    </S.ModalOverlay>
  );
};

const POS: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"products" | "comandas">(
    "products"
  );
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<LocalCartItem[]>([]);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [selectedComanda, setSelectedComanda] = useState<any>(null);
  const [isComandaModalOpen, setIsComandaModalOpen] = useState(false);
  const [orderPaymentMethod, setOrderPaymentMethod] = useState<{
    [orderId: number]: "pix" | "credit" | "debit" | "cash" | "";
  }>({});
  const [checkoutMode, setCheckoutMode] = useState<
    "selection" | "new-order" | "existing-session"
  >("selection");
  const [selectedExistingSession, setSelectedExistingSession] =
    useState<any>(null);

  // Buscar categorias da API
  const {
    data: categories,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useGetCategoriesQuery();

  // Buscar comandas abertas para o checkout
  const {
    data: tableSessions,
    isLoading: tableSessionsLoading,
    error: tableSessionsError,
    refetch: refetchTableSessions,
  } = useGetTableSessionsQuery();

  // Hook para atualizar status de pagamento
  const [updatePaymentStatus] = useUpdatePaymentStatusMutation();

  // Hook para adicionar pedidos a comandas existentes
  const [addOrderToSession] = useAddOrderToSessionMutation();

  // Buscar produtos da categoria selecionada
  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
  } = useGetProductsByCategoryQuery(selectedCategory || 0, {
    skip: !selectedCategory, // Só busca se uma categoria estiver selecionada
  });

  const subtotal = cartItems.reduce(
    (sum: number, item: LocalCartItem) => sum + item.totalPrice,
    0
  );
  const total = subtotal;

  // Usar categorias da API
  const displayCategories = categories || [];

  // Selecionar automaticamente a primeira categoria quando carregar
  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0].id);
    }
  }, [categories, selectedCategory]);

  const handleOpenProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleCloseProductModal = () => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
  };

  const handleOpenCheckoutModal = () => {
    if (cartItems.length === 0) {
      alert("Adicione produtos ao carrinho antes de finalizar o pedido");
      return;
    }
    setCheckoutMode("selection");
    setIsCheckoutModalOpen(true);
  };

  const handleCloseCheckoutModal = () => {
    setIsCheckoutModalOpen(false);
    setCheckoutMode("selection");
    setSelectedExistingSession(null);
  };

  const handleCheckoutModeSelection = (
    mode: "new-order" | "existing-session"
  ) => {
    setCheckoutMode(mode);
  };

  const handleExistingSessionSelection = (session: any) => {
    setSelectedExistingSession(session);
    // Voltar para o modo de seleção para mostrar a comanda selecionada
    setCheckoutMode("selection");
  };

  const handleAddToExistingSession = async () => {
    if (!selectedExistingSession || cartItems.length === 0) return;

    try {
      // Converter cartItems para o formato da API
      const orderItems = cartItems.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
        note: item.note || undefined,
      }));

      await addOrderToSession({
        sessionId: selectedExistingSession.id,
        body: {
          notes: "",
          items: orderItems,
        },
      }).unwrap();

      // Refetch das comandas para atualizar os dados
      await refetchTableSessions();

      // Limpar carrinho e fechar modal
      setCartItems([]);
      setIsCheckoutModalOpen(false);
      setCheckoutMode("selection");
      setSelectedExistingSession(null);

      alert("Pedido adicionado à comanda com sucesso!");
    } catch (error) {
      console.error("Erro ao adicionar pedido à comanda:", error);
      alert("Erro ao adicionar pedido à comanda. Tente novamente.");
    }
  };

  const handleCheckoutSuccess = () => {
    // Limpar carrinho após sucesso
    setCartItems([]);
    setIsCheckoutModalOpen(false);
    alert("Pedido criado com sucesso!");
  };

  const handleOpenComandaModal = (comanda: any) => {
    setSelectedComanda(comanda);
    setIsComandaModalOpen(true);
  };

  const handleCloseComandaModal = () => {
    setIsComandaModalOpen(false);
    setSelectedComanda(null);
    setOrderPaymentMethod({});
  };

  const handlePaymentMethodChange = (
    orderId: number,
    method: "pix" | "credit" | "debit" | "cash" | ""
  ) => {
    setOrderPaymentMethod((prev) => ({ ...prev, [orderId]: method }));
  };

  const handleMarkAsPaid = async (orderId: number) => {
    const paymentMethod = orderPaymentMethod[orderId];
    if (!paymentMethod) {
      alert("Selecione um método de pagamento antes de marcar como pago");
      return;
    }

    try {
      await updatePaymentStatus({
        id: orderId,
        payment_status: "paid",
        payment_method: paymentMethod,
      }).unwrap();

      // Atualizar o estado local
      setSelectedComanda((prev: any) => {
        if (!prev) return prev;
        return {
          ...prev,
          orders: prev.orders.map((order: any) =>
            order.id === orderId ? { ...order, payment_status: "paid" } : order
          ),
        };
      });

      // Refetch das comandas para atualizar os dados
      await refetchTableSessions();

      // Limpar o método de pagamento selecionado
      setOrderPaymentMethod((prev) => ({ ...prev, [orderId]: "" }));

      alert("Pedido marcado como pago com sucesso!");
    } catch (error) {
      console.error("Erro ao marcar pedido como pago:", error);
      alert("Erro ao marcar pedido como pago. Tente novamente.");
    }
  };

  const handleAddToCart = (productData: {
    product: Product;
    quantity: number;
    note?: string;
    selectedAddons: Array<{
      addon: ProductAddonRelation;
      quantity: number;
    }>;
    selectedOptions: Array<{
      option: ProductOption;
      selectedValues: OptionValue[];
    }>;
  }) => {
    // Calcular preço total
    let totalPrice =
      parseFloat(productData.product.price) * productData.quantity;

    // Adicionar custo dos addons
    productData.selectedAddons.forEach(({ addon, quantity }) => {
      totalPrice += parseFloat(addon.addon.extra_price) * quantity;
    });

    // Adicionar custo das options
    productData.selectedOptions.forEach(({ selectedValues }) => {
      selectedValues.forEach((value) => {
        totalPrice += Number(value.price_increment) || 0;
      });
    });

    // Criar item do carrinho
    const cartItem: LocalCartItem = {
      id: `${productData.product.id}-${Date.now()}`, // ID único
      product: {
        id: productData.product.id,
        name: productData.product.name,
        price: productData.product.price,
        thumbnail: productData.product.thumbnail,
      },
      quantity: productData.quantity,
      note: productData.note,
      selectedOptions: productData.selectedOptions.map(
        ({ option, selectedValues }) => ({
          option: {
            id: option.id!,
            name: option.name,
          },
          selectedValues: selectedValues.map((value) => ({
            id: value.id!,
            name: value.name,
            price_increment: value.price_increment,
          })),
        })
      ),
      selectedAddons: productData.selectedAddons.map(({ addon, quantity }) => ({
        addon: {
          id: addon.addon.id,
          name: addon.addon.name,
          extra_price: addon.addon.extra_price,
        },
        quantity,
      })),
      totalPrice,
    };

    // Adicionar ao carrinho
    setCartItems((prev) => [...prev, cartItem]);

    console.log("Produto adicionado ao carrinho:", cartItem);
  };

  // Remover item do carrinho
  const handleRemoveFromCart = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Filtrar produtos por busca
  const filteredProducts =
    products?.filter((product: Product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesSearch;
    }) || [];

  return (
    <LayoutContainer>
      <Container>
        <S.POSContainer>
          {/* Coluna Central - Listagem de Produtos */}
          <S.MainColumn>
            {/* Barra de Busca e Filtro */}
            <S.SearchSection>
              <S.SearchContainer>
                <MdSearch size={20} color="#666" />
                <S.SearchInput
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </S.SearchContainer>
              <S.FilterButton>
                <MdFilterList size={20} />
                Filtros
              </S.FilterButton>
            </S.SearchSection>

            {/* Categorias */}
            <S.CategoriesSection>
              {categoriesLoading ? (
                <S.CategoriesLoading>
                  Carregando categorias...
                </S.CategoriesLoading>
              ) : categoriesError ? (
                <S.CategoriesError>
                  Erro ao carregar categorias
                </S.CategoriesError>
              ) : (
                <S.CategoriesList>
                  {displayCategories.map((category: Category) => (
                    <S.CategoryItem
                      key={category.id}
                      $isActive={selectedCategory === category.id}
                      onClick={() =>
                        setSelectedCategory(
                          selectedCategory === category.id ? null : category.id
                        )
                      }
                    >
                      <S.CategoryIcon>
                        {category.icon_image ? (
                          <img src={category.icon_image} alt={category.name} />
                        ) : (
                          "🍽️"
                        )}
                      </S.CategoryIcon>
                      <S.CategoryName>{category.name}</S.CategoryName>
                    </S.CategoryItem>
                  ))}
                </S.CategoriesList>
              )}
            </S.CategoriesSection>

            {/* Abas Produtos/Comandas */}
            <S.TabsSection>
              <S.TabButton
                $isActive={activeTab === "products"}
                onClick={() => setActiveTab("products")}
              >
                Produtos
              </S.TabButton>
              <S.TabButton
                $isActive={activeTab === "comandas"}
                onClick={() => setActiveTab("comandas")}
              >
                Comandas
              </S.TabButton>
            </S.TabsSection>

            {/* Conteúdo baseado na aba selecionada */}
            {activeTab === "products" ? (
              /* Grid de Produtos */
              <S.ProductsGrid>
                {productsLoading ? (
                  <S.ProductsLoading>Carregando produtos...</S.ProductsLoading>
                ) : productsError ? (
                  <S.ProductsError>Erro ao carregar produtos</S.ProductsError>
                ) : filteredProducts.length === 0 ? (
                  <S.ProductsEmpty>
                    {selectedCategory
                      ? "Nenhum produto encontrado nesta categoria"
                      : "Selecione uma categoria para ver os produtos"}
                  </S.ProductsEmpty>
                ) : (
                  filteredProducts.map((product: Product) => (
                    <S.ProductCard
                      key={product.id}
                      onClick={() => handleOpenProductModal(product)}
                    >
                      <S.ProductImage
                        src={
                          product.thumbnail ||
                          "https://via.placeholder.com/200x200/CCCCCC/FFFFFF?text=Sem+Imagem"
                        }
                        alt={product.name}
                      />
                      <S.ProductInfo>
                        <S.ProductName>{product.name}</S.ProductName>
                        <S.ProductCategory>
                          {product.category_name}
                        </S.ProductCategory>

                        <S.PriceSection>
                          <S.CurrentPrice>
                            R$ {parseFloat(product.price).toFixed(2)}
                          </S.CurrentPrice>
                        </S.PriceSection>

                        <S.ProductActions>
                          <S.WishlistButton
                            onClick={(e) => {
                              e.stopPropagation();
                              // TODO: Implementar funcionalidade de wishlist
                            }}
                          >
                            <MdFavoriteBorder size={18} />
                          </S.WishlistButton>
                          <S.OrderButton>
                            <MdShoppingCart size={18} />
                            Pedir Agora
                          </S.OrderButton>
                        </S.ProductActions>
                      </S.ProductInfo>
                    </S.ProductCard>
                  ))
                )}
              </S.ProductsGrid>
            ) : (
              /* Lista de Comandas */
              <S.ComandasSection>
                <ComandasList onOpenComandaModal={handleOpenComandaModal} />
              </S.ComandasSection>
            )}
          </S.MainColumn>

          {/* Coluna Direita - Invoice */}
          <S.InvoiceColumn>
            <S.InvoiceHeader>
              <h2>Pedido Atual</h2>
              <S.CartIcon>
                <MdShoppingCart size={24} />
                <S.CartBadge>{cartItems.length}</S.CartBadge>
              </S.CartIcon>
            </S.InvoiceHeader>

            <S.CartContent>
              {/* Lista de Itens */}
              <S.OrderItemsList>
                {cartItems.length === 0 ? (
                  <S.EmptyCart>
                    <p>Carrinho vazio</p>
                    <span>Adicione produtos para começar</span>
                  </S.EmptyCart>
                ) : (
                  cartItems.map((item) => (
                    <S.OrderItem key={item.id}>
                      <S.ItemImage
                        src={
                          item.product.thumbnail ||
                          "https://via.placeholder.com/60x60/CCCCCC/FFFFFF?text=?"
                        }
                        alt={item.product.name}
                      />
                      <S.ItemDetails>
                        <S.ItemName>{item.product.name}</S.ItemName>
                        <S.ItemPrice>
                          R$ {item.totalPrice.toFixed(2)}
                        </S.ItemPrice>
                        {item.selectedAddons.length > 0 && (
                          <S.ItemAddons>
                            {item.selectedAddons.map((addon, index) => (
                              <S.AddonTag key={index}>
                                +{addon.addon.name} (x{addon.quantity})
                              </S.AddonTag>
                            ))}
                          </S.ItemAddons>
                        )}
                        {item.selectedOptions.length > 0 && (
                          <S.ItemOptions>
                            {item.selectedOptions.map((option, index) => (
                              <S.OptionTag key={index}>
                                {option.option.name}:{" "}
                                {option.selectedValues
                                  .map((v) => v.name)
                                  .join(", ")}
                              </S.OptionTag>
                            ))}
                          </S.ItemOptions>
                        )}
                        {item.note && <S.ItemNote>📝 {item.note}</S.ItemNote>}
                      </S.ItemDetails>
                      <S.ItemActions>
                        <S.ItemQuantity>x{item.quantity}</S.ItemQuantity>
                        <S.RemoveButton
                          onClick={() => handleRemoveFromCart(item.id)}
                        >
                          <MdDelete size={16} />
                        </S.RemoveButton>
                      </S.ItemActions>
                    </S.OrderItem>
                  ))
                )}
              </S.OrderItemsList>

              {/* Resumo do Pagamento */}
              <S.PaymentSummary>
                <S.SummaryRow>
                  <span>Total:</span>
                  <span>R$ {total.toFixed(2)}</span>
                </S.SummaryRow>
              </S.PaymentSummary>
            </S.CartContent>

            {/* Botão Finalizar Pedido */}
            <S.PlaceOrderButton onClick={handleOpenCheckoutModal}>
              Finalizar Pedido Agora
            </S.PlaceOrderButton>
          </S.InvoiceColumn>

          {/* Modal de Detalhes do Produto */}
          {isProductModalOpen && selectedProduct && (
            <ProductDetailsModal
              product={selectedProduct}
              onClose={handleCloseProductModal}
              onAddToCart={handleAddToCart}
            />
          )}

          {/* Modal de Seleção de Modo de Checkout */}
          {isCheckoutModalOpen && checkoutMode === "selection" && (
            <CheckoutModeSelectionModal
              cartItems={cartItems}
              total={total}
              onClose={handleCloseCheckoutModal}
              onModeSelection={handleCheckoutModeSelection}
              onAddToExistingSession={handleAddToExistingSession}
              tableSessions={
                tableSessions?.filter((s) => s.status === "open") || []
              }
              selectedExistingSession={selectedExistingSession}
            />
          )}

          {/* Modal de Checkout para Nova Comanda */}
          {isCheckoutModalOpen && checkoutMode === "new-order" && (
            <OrderCheckoutModal
              cartItems={cartItems}
              total={total}
              onClose={handleCloseCheckoutModal}
              onSuccess={handleCheckoutSuccess}
            />
          )}

          {/* Modal de Seleção de Comanda Existente */}
          {isCheckoutModalOpen && checkoutMode === "existing-session" && (
            <ExistingSessionSelectionModal
              cartItems={cartItems}
              total={total}
              onClose={handleCloseCheckoutModal}
              onSessionSelection={handleExistingSessionSelection}
              selectedSession={selectedExistingSession}
              tableSessions={
                tableSessions?.filter((s) => s.status === "open") || []
              }
            />
          )}

          {/* Modal de Detalhes da Comanda */}
          {isComandaModalOpen && selectedComanda && (
            <ComandaDetailsModal
              comanda={selectedComanda}
              onClose={handleCloseComandaModal}
              onPaymentMethodChange={handlePaymentMethodChange}
              onMarkAsPaid={handleMarkAsPaid}
              orderPaymentMethod={orderPaymentMethod}
            />
          )}
        </S.POSContainer>
      </Container>
    </LayoutContainer>
  );
};

export default POS;
