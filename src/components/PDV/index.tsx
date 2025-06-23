import { useState } from "react";
import * as S from "./styles";
import { theme } from "../../styles/theme";
import { useGetProductsQuery } from "../../services/api/productsApi";
import { useCreateOrderMutation } from "../../services/api/ordersApi";
import { useGetCategoriesQuery } from "../../services/api/productCategoriesApi";
import type { Product } from "../../services/api/productsApi";
import Modal from "../ui/Modal";
import styled from "styled-components";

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

const Select = S.Select;

const TextArea = S.TextArea;

const SubmitButton = S.SubmitButton;

const ErrorMessage = S.ErrorMessage;

const CategoryButton = S.CategoryButton;

const CategoriesNav = S.CategoriesNav;

const ModalProductImage = styled.img`
  width: 220px;
  height: 140px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.lg};
  margin-bottom: ${theme.spacing.lg};
  background: ${theme.colors.background};
  box-shadow: ${theme.shadows.sm};
  @media (max-width: 600px) {
    width: 100%;
    height: 120px;
  }
`;

const ModalDescription = styled.div`
  margin-bottom: ${theme.spacing.md};
  color: ${theme.colors.textSecondary};
  text-align: center;
  font-size: ${theme.typography.fontSize.md};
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
`;

const QuantityRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${theme.spacing.md};
  margin-bottom: ${theme.spacing.md};
`;

const QuantityValue = styled.span`
  font-size: 1.2rem;
  font-weight: 600;
  min-width: 32px;
  text-align: center;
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
`;

const CartItemThumbnail = S.CartItemThumbnail;

type CartItem = {
  product_id: number;
  quantity: number;
  name: string;
  price: number;
  note?: string;
  thumbnail: string;
};

export default function PDV() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const { data: categories = [], isLoading: isLoadingCategories } =
    useGetCategoriesQuery();
  const [createOrder] = useCreateOrderMutation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [productNote, setProductNote] = useState("");
  const [modalQuantity, setModalQuantity] = useState(1);

  const [formData, setFormData] = useState({
    payment_method: "pix",
    delivery_name: "",
    delivery_address: "",
    delivery_phone: "",
    notes: "",
  });

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product_id === product.id
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.product_id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevCart,
        {
          product_id: product.id,
          quantity: 1,
          name: product.name,
          price: Number(product.price),
          thumbnail: product.thumbnail,
        },
      ];
    });
  };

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

      await createOrder(orderData).unwrap();
      setCart([]);
      setFormData({
        payment_method: "pix",
        delivery_name: "",
        delivery_address: "",
        delivery_phone: "",
        notes: "",
      });
    } catch {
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

  if (isLoading || isLoadingCategories)
    return <div>Carregando produtos...</div>;

  return (
    <Container>
      <div style={{ gridColumn: "1/2", width: "100%" }}>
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
      </div>

      <CartContainer>
        <CartTitle>Carrinho</CartTitle>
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
                    <CartItemPrice>R$ {item.price.toFixed(2)}</CartItemPrice>
                  </CartItemInfo>
                  <CartItemQuantity>
                    <QuantityButton
                      onClick={() => handleUpdateQuantity(item.product_id, -1)}
                    >
                      -
                    </QuantityButton>
                    <span>{item.quantity}</span>
                    <QuantityButton
                      onClick={() => handleUpdateQuantity(item.product_id, 1)}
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

            <SubmitButton onClick={handleContinue} disabled={cart.length === 0}>
              Continuar Pedido
            </SubmitButton>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label>Nome do Cliente</Label>
              <Input
                type="text"
                name="delivery_name"
                value={formData.delivery_name}
                onChange={handleInputChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Endereço de Entrega</Label>
              <Input
                type="text"
                name="delivery_address"
                value={formData.delivery_address}
                onChange={handleInputChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Telefone</Label>
              <Input
                type="tel"
                name="delivery_phone"
                value={formData.delivery_phone}
                onChange={handleInputChange}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label>Método de Pagamento</Label>
              <Select
                name="payment_method"
                value={formData.payment_method}
                onChange={handleInputChange}
                required
              >
                <option value="pix">PIX</option>
                <option value="credit_card">Cartão de Crédito</option>
                <option value="debit_card">Cartão de Débito</option>
                <option value="cash">Dinheiro</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Observações</Label>
              <TextArea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Ex: Chamar no interfone, não tocar a campainha, etc."
              />
            </FormGroup>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <SubmitButton type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Finalizar Pedido"}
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
