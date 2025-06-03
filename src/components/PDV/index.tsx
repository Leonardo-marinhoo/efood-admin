import { useState } from 'react';
import * as S from './styles';
import { theme } from '../../styles/theme';
import { useGetProductsQuery } from '../../services/api/productsApi';
import { useCreateOrderMutation } from '../../services/api/ordersApi';
import type { Product } from '../../services/api/productsApi';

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