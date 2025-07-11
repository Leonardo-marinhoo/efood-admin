import { useState, useEffect } from "react";
import * as S from "./styles";
import { theme } from "../../styles/theme";
import { useGetProductsQuery } from "../../services/api/productsApi";
import {
  useCreateOrderMutation,
  useAddOrderToSessionMutation,
} from "../../services/api/ordersApi";
import { useGetCategoriesQuery } from "../../services/api/productCategoriesApi";
import { useGetTableSessionsQuery } from "../../services/api/tableSessionsApi";
import type { Product } from "../../services/api/productsApi";
import type { TableSession } from "../../services/api/tableSessionsApi";
import { useSubscriptionError } from "../../hooks/useSubscriptionError";
import Modal from "../ui/Modal";
import styled from "styled-components";
import { handlePrintOrder } from "../../utils/print";
import Swal from "sweetalert2";

const Container = S.Container;

const ProductsGrid = S.ProductsGrid;

const ProductCard = S.ProductCard;

const ProductImage = S.ProductImage;

const ProductName = S.ProductName;

const ProductPrice = S.ProductPrice;

const CartContainer = S.CartContainer;

const CartTitle = S.CartTitle;

const CartItems = S.CartItems;

const CartItem = S.CartItem;

const CartItemInfo = S.CartItemInfo;

const CartItemName = S.CartItemName;

const CartItemPrice = S.CartItemPrice;

const CartItemQuantity = S.CartItemQuantity;

const QuantityButton = S.QuantityButton;

const CartTotal = S.CartTotal;

const FormGroup = S.FormGroup;

const Label = S.Label;

const Input = S.Input;

const TextArea = S.TextArea;

const SubmitButton = S.SubmitButton;

const ErrorMessage = S.ErrorMessage;

const CategoryButton = S.CategoryButton;

const CategoriesNav = S.CategoriesNav;

const CartItemThumbnail = S.CartItemThumbnail;

const ModalProductImage = styled.img`
  width: 220px;
  height: 140px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.lg};
  margin-bottom: ${theme.spacing.lg};
  background: ${theme.colors.background};
  box-shadow: ${theme.shadows.sm};

  @media (max-width: ${theme.breakpoints.md}) {
    width: 180px;
    height: 120px;
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    width: 100%;
    height: 120px;
  }

  @media (max-width: 480px) {
    height: 100px;
  }
`;

const ModalDescription = styled.div`
  margin-bottom: ${theme.spacing.md};
  color: ${theme.colors.textSecondary};
  text-align: center;
  font-size: ${theme.typography.fontSize.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: ${theme.typography.fontSize.sm};
    margin-bottom: ${theme.spacing.sm};
  }

  @media (max-width: 480px) {
    font-size: ${theme.typography.fontSize.xs};
  }
`;

const ModalTextarea = styled.textarea`
  width: 100%;
  min-height: 60px;
  border-radius: ${theme.borderRadius.md};
  border: 1px solid ${theme.colors.border};
  padding: ${theme.spacing.sm};
  margin-bottom: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.md};
  resize: vertical;

  @media (max-width: ${theme.breakpoints.sm}) {
    min-height: 80px;
    padding: ${theme.spacing.md};
    font-size: ${theme.typography.fontSize.sm};
  }

  @media (max-width: 480px) {
    min-height: 70px;
    padding: ${theme.spacing.sm};
  }
`;

const QuantityRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.sm};
  }

  @media (max-width: 480px) {
    gap: ${theme.spacing.xs};
  }
`;

const QuantityValue = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  min-width: 32px;
  text-align: center;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 1.1rem;
    min-width: 28px;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    min-width: 24px;
  }
`;

const AddToCartButton = styled.button`
  background: ${theme.colors.primary};
  color: #fff;
  border: none;
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.md} 0;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  margin-top: ${theme.spacing.md};
  transition: background ${theme.transitions.default};

  &:hover {
    background: ${theme.colors.primaryDark};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.md};
    font-size: 1rem;
    min-height: 48px;
  }

  @media (max-width: 480px) {
    padding: ${theme.spacing.sm};
    font-size: 0.95rem;
    min-height: 44px;
  }
`;

const SelectionButton = styled.button<{ variant?: "primary" | "secondary" }>`
  background: ${(props) =>
    props.variant === "secondary"
      ? theme.colors.background
      : theme.colors.primary};
  color: ${(props) =>
    props.variant === "secondary" ? theme.colors.text : "#fff"};
  border: 2px solid
    ${(props) =>
      props.variant === "secondary"
        ? theme.colors.border
        : theme.colors.primary};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all ${theme.transitions.default};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.md};
  min-height: 80px;
  width: 100%;

  &:hover {
    background: ${(props) =>
      props.variant === "secondary"
        ? theme.colors.border
        : theme.colors.primaryDark};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.lg};
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: ${theme.breakpoints.md}) {
    padding: ${theme.spacing.md};
    font-size: 1rem;
    min-height: 70px;
    gap: ${theme.spacing.sm};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.sm};
    font-size: 0.95rem;
    min-height: 60px;
    gap: ${theme.spacing.xs};
  }

  @media (max-width: 480px) {
    padding: ${theme.spacing.sm};
    font-size: 0.9rem;
    min-height: 55px;
  }
`;

const SessionSelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  height: 100%;
  overflow-y: auto;
  flex: 1;

  @media (max-width: ${theme.breakpoints.sm}) {
    gap: ${theme.spacing.sm};
    max-height: 300px;
  }

  @media (max-width: 480px) {
    gap: ${theme.spacing.xs};
  }
`;

const SessionName = styled.div`
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 4px;

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const SessionInfo = styled.div`
  font-size: 0.9rem;
  color: ${theme.colors.textSecondary};

  @media (max-width: ${theme.breakpoints.sm}) {
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const BackButton = styled.button`
  background: ${theme.colors.background};
  color: ${theme.colors.text};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  cursor: pointer;
  transition: all ${theme.transitions.default};
  font-size: 0.9rem;

  &:hover {
    background: ${theme.colors.border};
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    padding: ${theme.spacing.xs};
    font-size: 0.8rem;
  }
`;

const CartHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${theme.spacing.sm};
    margin-bottom: ${theme.spacing.sm};
  }
`;

const CartMode = styled.div`
  background: ${theme.colors.primary};
  color: #fff;
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
  font-size: 0.8rem;
  font-weight: 600;

  @media (max-width: ${theme.breakpoints.sm}) {
    padding: ${theme.spacing.xs} ${theme.spacing.sm};
    font-size: 0.75rem;
  }

  @media (max-width: 480px) {
    padding: ${theme.spacing.xs};
    font-size: 0.7rem;
  }
`;

type CartItem = {
  product_id: number;
  quantity: number;
  name: string;
  price: number;
  note?: string;
  thumbnail: string;
};

type PDVMode = "selection" | "new-session" | "existing-session" | "cart";

export default function PDV() {
  const {
    data: products = [],
    isLoading,
    error: productsError,
  } = useGetProductsQuery();
  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    error: categoriesError,
  } = useGetCategoriesQuery();
  const {
    data: tableSessions = [],
    isLoading: isLoadingSessions,
    refetch: refetchTableSessions,
    error: sessionsError,
  } = useGetTableSessionsQuery();
  const [createOrder] = useCreateOrderMutation();
  const [addOrderToSession] = useAddOrderToSessionMutation();

  // Verificar erros de assinatura
  useSubscriptionError(productsError);
  useSubscriptionError(categoriesError);
  useSubscriptionError(sessionsError);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [productNote, setProductNote] = useState("");
  const [modalQuantity, setModalQuantity] = useState(1);
  const [pdvMode, setPdvMode] = useState<PDVMode>("selection");
  const [selectedSession, setSelectedSession] = useState<TableSession | null>(
    null
  );

  const [formData, setFormData] = useState({
    table: "",
    notes: "",
  });

  const handleUpdateQuantity = (productId: number, change: number) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.map((item) => {
        if (item.product_id === productId) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
      return updatedCart.filter((item) => item.quantity > 0);
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError("Adicione pelo menos um item ao carrinho");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const orderData = {
        ...formData,
        items: cart.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          note: item.note || "",
        })),
      };

      // Verificar se é nova comanda
      if (pdvMode === "new-session") {
        try {
          const createdOrder = await createOrder(orderData).unwrap();
          if (createdOrder) {
            const orderForPrint = {
              ...createdOrder,
              total_amount: calculateTotal().toFixed(2),
              payment_method: "",
              items: cart.map((cartItem) => ({
                quantity: cartItem.quantity,
                note: cartItem.note,
                product: {
                  name: cartItem.name,
                },
              })),
              table_session: {
                table: formData.table,
              },
              type: "dinein",
            };
            handlePrintOrder(orderForPrint as any);
            Swal.fire({
              icon: "success",
              title: "Pedido enviado!",
              showConfirmButton: false,
              timer: 1800,
              timerProgressBar: true,
            });
          }
          setCart([]);
          setFormData({
            table: "",
            notes: "",
          });
          setPdvMode("selection");
          setSelectedSession(null);
          setShowForm(false);
        } catch (error) {
          setError("Erro ao criar pedido. Tente novamente.");
        }
      }
      // Verificar se é adição a comanda existente
      else if (selectedSession) {
        const sessionData = {
          sessionId: selectedSession.id,
          body: {
            notes: formData.notes,
            items: orderData.items,
          },
        };
        await addOrderToSession(sessionData).unwrap();
        setCart([]);
        setFormData({
          table: "",
          notes: "",
        });
        setPdvMode("selection");
        setSelectedSession(null);
        setShowForm(false);
        Swal.fire({
          icon: "success",
          title: "Pedido enviado!",
          showConfirmButton: false,
          timer: 1800,
          timerProgressBar: true,
        });
      } else {
        throw new Error("Modo inválido ou sessão não selecionada");
      }
    } catch (error) {
      setError("Erro ao criar pedido. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinue = () => {
    setShowForm(true);
  };

  const handleBack = () => {
    setShowForm(false);
  };

  const handleModeSelection = (mode: "new-session" | "existing-session") => {
    setPdvMode(mode);
    if (mode === "new-session") {
      setShowForm(false);
    } else if (mode === "existing-session") {
      // Fazer refetch das comandas quando selecionar esta opção
      refetchTableSessions();
    }
  };

  const handleSessionSelection = (session: TableSession) => {
    setSelectedSession(session);
    setPdvMode("cart");
    setShowForm(false);
  };

  const handleBackToSelection = () => {
    setPdvMode("selection");
    setSelectedSession(null);
    setCart([]);
    setFormData({
      table: "",
      notes: "",
    });
    // Fazer refetch das comandas quando voltar para a seleção
    refetchTableSessions();
  };

  // Filtrar produtos pela categoria selecionada
  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category_id === selectedCategory)
    : products;

  const handleProductClick = (product: Product) => {
    setModalProduct(product);
    setProductNote("");
    setModalQuantity(1);
  };

  const handleAddToCartWithNote = () => {
    if (modalProduct) {
      setCart((prevCart) => {
        const existingItem = prevCart.find(
          (item) =>
            item.product_id === modalProduct.id && item.note === productNote
        );
        if (existingItem) {
          return prevCart.map((item) =>
            item.product_id === modalProduct.id && item.note === productNote
              ? { ...item, quantity: item.quantity + modalQuantity }
              : item
          );
        }
        return [
          ...prevCart,
          {
            product_id: modalProduct.id,
            quantity: modalQuantity,
            name: modalProduct.name,
            price: Number(modalProduct.price),
            note: productNote,
            thumbnail: modalProduct.thumbnail,
          },
        ];
      });
      setModalProduct(null);
      setProductNote("");
      setModalQuantity(1);
    }
  };

  useEffect(() => {
    if (pdvMode === "selection") {
      refetchTableSessions();
    }
  }, [pdvMode, refetchTableSessions]);

  // Refetch das comandas quando o componente for montado
  useEffect(() => {
    refetchTableSessions();
  }, [refetchTableSessions]);

  if (isLoading || isLoadingCategories || isLoadingSessions)
    return <div>Carregando produtos...</div>;

  return (
    <Container>
      <S.ProductsContainer>
        <CategoriesNav>
          <CategoryButton
            active={selectedCategory === null}
            onClick={() => setSelectedCategory(null)}
          >
            Todos
          </CategoryButton>
          {categories.map((category) => (
            <CategoryButton
              key={category.id}
              active={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.icon_image && (
                <img src={category.icon_image} alt={category.name} />
              )}
              {category.name}
            </CategoryButton>
          ))}
        </CategoriesNav>
        <ProductsGrid>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              onClick={() => handleProductClick(product)}
            >
              <ProductImage src={product.thumbnail} alt={product.name} />
              <ProductName>{product.name}</ProductName>
              <ProductPrice>R$ {Number(product.price).toFixed(2)}</ProductPrice>
            </ProductCard>
          ))}
        </ProductsGrid>
      </S.ProductsContainer>

      <CartContainer>
        {pdvMode === "selection" ? (
          <>
            <CartTitle>Selecionar Ação</CartTitle>

            <SelectionButton
              onClick={() => handleModeSelection("new-session")}
              style={{ marginBottom: theme.spacing.md }}
            >
              🆕 Abrir Nova Comanda
            </SelectionButton>

            <div
              style={{
                marginBottom: theme.spacing.lg,
                display: "flex",
                flexDirection: "column",
                height: "100%",
                flex: 1,
              }}
            >
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  marginBottom: theme.spacing.sm,
                  color: theme.colors.text,
                }}
              >
                Comandas Abertas
              </h3>

              {tableSessions.filter((s) => s.status === "open").length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    color: theme.colors.textSecondary,
                    padding: theme.spacing.md,
                    fontSize: "0.9rem",
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  Nenhuma comanda aberta
                </div>
              ) : (
                <SessionSelectionContainer>
                  {tableSessions
                    .filter((s) => s.status === "open")
                    .sort(
                      (a, b) =>
                        new Date(b.opened_at).getTime() -
                        new Date(a.opened_at).getTime()
                    )
                    .map((session) => (
                      <div
                        key={session.id}
                        onClick={() => handleSessionSelection(session)}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: theme.spacing.md,
                          marginBottom: theme.spacing.sm,
                          background: theme.colors.background,
                          border: `1px solid ${theme.colors.border}`,
                          borderRadius: theme.borderRadius.md,
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <div>
                          <SessionName>{session.table}</SessionName>
                          <SessionInfo>
                            Aberta em:{" "}
                            {new Date(session.opened_at).toLocaleString(
                              "pt-BR"
                            )}
                          </SessionInfo>
                        </div>
                        <button
                          style={{
                            background: theme.colors.primary,
                            color: "#fff",
                            border: "none",
                            borderRadius: theme.borderRadius.sm,
                            padding: `${theme.spacing.sm} ${theme.spacing.md}`,
                            fontSize: "0.8rem",
                            fontWeight: "600",
                            cursor: "pointer",
                          }}
                        >
                          Novo Pedido
                        </button>
                      </div>
                    ))}
                </SessionSelectionContainer>
              )}
            </div>
          </>
        ) : (
          <>
            <CartHeader>
              <CartTitle>Carrinho</CartTitle>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: theme.spacing.sm,
                }}
              >
                <CartMode>
                  {pdvMode === "new-session"
                    ? "🆕 Nova Comanda"
                    : `📋 ${selectedSession?.table}`}
                </CartMode>
                <BackButton onClick={handleBackToSelection}>
                  ← Voltar
                </BackButton>
              </div>
            </CartHeader>

            {!showForm ? (
              <>
                <CartItems>
                  {cart.map((item) => (
                    <CartItem key={item.product_id + (item.note || "")}>
                      <CartItemThumbnail src={item.thumbnail} alt={item.name} />
                      <CartItemInfo>
                        <CartItemName>{item.name}</CartItemName>
                        {item.note && (
                          <div
                            style={{
                              fontSize: "0.85rem",
                              color: "#888",
                              margin: "2px 0 0 0",
                              fontStyle: "italic",
                            }}
                          >
                            {item.note}
                          </div>
                        )}
                        <CartItemPrice>
                          R$ {item.price.toFixed(2)}
                        </CartItemPrice>
                      </CartItemInfo>
                      <CartItemQuantity>
                        <QuantityButton
                          onClick={() =>
                            handleUpdateQuantity(item.product_id, -1)
                          }
                        >
                          -
                        </QuantityButton>
                        <span>{item.quantity}</span>
                        <QuantityButton
                          onClick={() =>
                            handleUpdateQuantity(item.product_id, 1)
                          }
                        >
                          +
                        </QuantityButton>
                      </CartItemQuantity>
                    </CartItem>
                  ))}
                </CartItems>

                <CartTotal>
                  <span>Total:</span>
                  <span>R$ {calculateTotal().toFixed(2)}</span>
                </CartTotal>

                <SubmitButton
                  onClick={handleContinue}
                  disabled={cart.length === 0}
                >
                  Continuar Pedido
                </SubmitButton>
              </>
            ) : (
              (() => {
                return (
                  <form onSubmit={handleSubmit}>
                    {pdvMode === "new-session" && (
                      <FormGroup>
                        <Label>Nome da comanda / Mesa</Label>
                        <Input
                          type="text"
                          name="table"
                          value={formData.table}
                          onChange={handleInputChange}
                          required
                        />
                      </FormGroup>
                    )}

                    <FormGroup>
                      <Label>Observações</Label>
                      <TextArea
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Ex: servir refrigerante somente com o lanche."
                      />
                    </FormGroup>

                    {error && <ErrorMessage>{error}</ErrorMessage>}

                    <SubmitButton type="submit" disabled={isSubmitting}>
                      {isSubmitting
                        ? "Enviando..."
                        : pdvMode === "new-session"
                        ? "Finalizar Pedido"
                        : "Adicionar à Comanda"}
                    </SubmitButton>

                    <SubmitButton
                      type="button"
                      onClick={handleBack}
                      style={{
                        background: theme.colors.background,
                        color: theme.colors.text,
                        border: `1px solid ${theme.colors.border}`,
                      }}
                    >
                      Voltar ao Carrinho
                    </SubmitButton>
                  </form>
                );
              })()
            )}
          </>
        )}
      </CartContainer>

      <Modal
        open={!!modalProduct}
        onClose={() => setModalProduct(null)}
        title={modalProduct?.name}
        width="520px"
      >
        {modalProduct && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
            }}
          >
            <ModalProductImage
              src={modalProduct.thumbnail}
              alt={modalProduct.name}
            />
            <ModalDescription>{modalProduct.description}</ModalDescription>
            <QuantityRow>
              <QuantityButton
                onClick={() => setModalQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </QuantityButton>
              <QuantityValue>{modalQuantity}</QuantityValue>
              <QuantityButton onClick={() => setModalQuantity((q) => q + 1)}>
                +
              </QuantityButton>
            </QuantityRow>
            <ModalTextarea
              placeholder="Observações para o pedido (ex: sem cebola, ao ponto, etc)"
              value={productNote}
              onChange={(e) => setProductNote(e.target.value)}
            />
            <AddToCartButton onClick={handleAddToCartWithNote}>
              Adicionar ao Carrinho
            </AddToCartButton>
          </div>
        )}
      </Modal>
    </Container>
  );
}
