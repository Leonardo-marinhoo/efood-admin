import { useState } from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import { useGetProductsQuery } from '../../services/api/productsApi';
import { useCreateOrderMutation } from '../../services/api/ordersApi';
import type { Product } from '../../services/api/productsApi';

const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
  padding-top: calc(80px + ${theme.spacing.lg});
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: ${theme.spacing.lg};
  height: calc(100vh - 80px);
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: ${theme.spacing.md};
  overflow-y: auto;
  padding-right: ${theme.spacing.md};
  height: 100%;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${theme.colors.background};
    border-radius: ${theme.borderRadius.sm};
  }

  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    
    &:hover {
      background: ${theme.colors.textLight};
    }
  }
`;

const ProductCard = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.md};
  box-shadow: ${theme.shadows.sm};
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  height: 220px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 120px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.sm};
  margin-bottom: ${theme.spacing.sm};
`;

const ProductName = styled.h3`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.xs};
  font-size: 0.9rem;
  font-weight: 500;
  flex: 1;
`;

const ProductPrice = styled.div`
  color: ${theme.colors.primary};
  font-weight: bold;
  font-size: 1.1rem;
  margin-top: auto;
`;

const CartContainer = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.lg};
  box-shadow: ${theme.shadows.md};
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const CartTitle = styled.h2`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.sm};
  border-bottom: 2px solid ${theme.colors.primary};
  font-size: 1.5rem;
`;

const CartItems = styled.div`
  flex: 1;
  overflow-y: auto;
  margin: -${theme.spacing.sm} 0;
  padding: ${theme.spacing.sm} 0;

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: ${theme.colors.background};
    border-radius: ${theme.borderRadius.sm};
  }

  &::-webkit-scrollbar-thumb {
    background: ${theme.colors.border};
    border-radius: ${theme.borderRadius.sm};
    
    &:hover {
      background: ${theme.colors.textLight};
    }
  }
`;

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${theme.spacing.sm} 0;
  border-bottom: 1px solid ${theme.colors.border};
`;

const CartItemInfo = styled.div`
  flex: 1;
`;

const CartItemName = styled.div`
  font-weight: 500;
  color: ${theme.colors.text};
  font-size: 0.95rem;
`;

const CartItemPrice = styled.div`
  color: ${theme.colors.textSecondary};
  font-size: 0.85rem;
  margin-top: 2px;
`;

const CartItemQuantity = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin: 0 ${theme.spacing.md};
  background: ${theme.colors.background};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.sm};
`;

const QuantityButton = styled.button`
  background: ${theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.sm};
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s ease;

  &:hover {
    background: ${theme.colors.primaryDark};
  }
`;

const CartTotal = styled.div`
  margin-top: ${theme.spacing.lg};
  padding-top: ${theme.spacing.md};
  border-top: 2px solid ${theme.colors.border};
  font-size: 1.2rem;
  font-weight: bold;
  color: ${theme.colors.text};
  display: flex;
  justify-content: space-between;
  background: ${theme.colors.background};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.md};
`;

const FormGroup = styled.div`
  margin-bottom: ${theme.spacing.md};
`;

const Label = styled.label`
  display: block;
  margin-bottom: ${theme.spacing.xs};
  color: ${theme.colors.text};
  font-weight: 500;
  font-size: 0.9rem;
`;

const Input = styled.input`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  font-size: 0.95rem;
  background: ${theme.colors.background};
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 2px ${theme.colors.primaryLight}20;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  font-size: 0.95rem;
  background: ${theme.colors.background};
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 2px ${theme.colors.primaryLight}20;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  font-size: 0.95rem;
  resize: vertical;
  min-height: 80px;
  background: ${theme.colors.background};
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 2px ${theme.colors.primaryLight}20;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: ${theme.spacing.md};
  background: ${theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  margin-top: ${theme.spacing.lg};
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.primaryDark};
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  color: ${theme.colors.error};
  margin-top: ${theme.spacing.sm};
  text-align: center;
  font-size: 0.9rem;
  padding: ${theme.spacing.sm};
  background: ${theme.colors.error}10;
  border-radius: ${theme.borderRadius.sm};
`;

type CartItem = {
  product_id: number;
  quantity: number;
  name: string;
  price: number;
};

export default function PDV() {
  const { data: products = [], isLoading } = useGetProductsQuery();
  const [createOrder] = useCreateOrderMutation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    payment_method: 'pix',
    delivery_name: '',
    delivery_address: '',
    delivery_phone: '',
    notes: '',
  });

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product_id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product_id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, {
        product_id: product.id,
        quantity: 1,
        name: product.name,
        price: Number(product.price)
      }];
    });
  };

  const handleUpdateQuantity = (productId: number, change: number) => {
    setCart(prevCart => {
      const updatedCart = prevCart.map(item => {
        if (item.product_id === productId) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
      return updatedCart.filter(item => item.quantity > 0);
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setError('Adicione pelo menos um item ao carrinho');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const orderData = {
        ...formData,
        items: cart.map(item => ({
          product_id: item.product_id,
          quantity: item.quantity
        }))
      };

      await createOrder(orderData).unwrap();
      setCart([]);
      setFormData({
        payment_method: 'pix',
        delivery_name: '',
        delivery_address: '',
        delivery_phone: '',
        notes: '',
      });
    } catch {
      setError('Erro ao criar pedido. Tente novamente.');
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

  if (isLoading) return <div>Carregando produtos...</div>;

  return (
    <Container>
      <ProductsGrid>
        {products.map(product => (
          <ProductCard key={product.id} onClick={() => handleAddToCart(product)}>
            <ProductImage src={product.thumbnail} alt={product.name} />
            <ProductName>{product.name}</ProductName>
            <ProductPrice>R$ {Number(product.price).toFixed(2)}</ProductPrice>
          </ProductCard>
        ))}
      </ProductsGrid>

      <CartContainer>
        <CartTitle>Carrinho</CartTitle>
        {!showForm ? (
          <>
            <CartItems>
              {cart.map(item => (
                <CartItem key={item.product_id}>
                  <CartItemInfo>
                    <CartItemName>{item.name}</CartItemName>
                    <CartItemPrice>R$ {item.price.toFixed(2)}</CartItemPrice>
                  </CartItemInfo>
                  <CartItemQuantity>
                    <QuantityButton onClick={() => handleUpdateQuantity(item.product_id, -1)}>-</QuantityButton>
                    <span>{item.quantity}</span>
                    <QuantityButton onClick={() => handleUpdateQuantity(item.product_id, 1)}>+</QuantityButton>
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
              {isSubmitting ? 'Enviando...' : 'Finalizar Pedido'}
            </SubmitButton>

            <SubmitButton 
              type="button" 
              onClick={handleBack}
              style={{ background: theme.colors.background, color: theme.colors.text, border: `1px solid ${theme.colors.border}` }}
            >
              Voltar ao Carrinho
            </SubmitButton>
          </form>
        )}
      </CartContainer>
    </Container>
  );
} 