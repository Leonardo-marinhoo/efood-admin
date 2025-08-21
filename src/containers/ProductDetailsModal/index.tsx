import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { MdAdd, MdRemove, MdShoppingCart } from "react-icons/md";
import * as S from "./styles";
import type { Product } from "@/types/product";
import type { ProductAddonRelation } from "@/types/product";
import type {
  ProductOption,
  OptionValue,
} from "@/services/api/productOptionsApi";

type ProductDetailsModalProps = {
  product: Product;
  onClose: () => void;
  onAddToCart: (productData: {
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
  }) => void;
};

type SelectedAddon = {
  addon: ProductAddonRelation;
  quantity: number;
};

type SelectedOption = {
  option: ProductOption;
  selectedValues: OptionValue[];
};

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [itemNote, setItemNote] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<SelectedOption[]>([]);

  const handleQuantityChange = (increment: boolean) => {
    if (increment) {
      setQuantity((prev) => prev + 1);
    } else if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddonToggle = (addon: ProductAddonRelation) => {
    setSelectedAddons((prev) => {
      const existing = prev.find((item) => item.addon.id === addon.id);
      if (existing) {
        return prev.filter((item) => item.addon.id !== addon.id);
      } else {
        return [...prev, { addon, quantity: 1 }];
      }
    });
  };

  const handleAddonQuantityChange = (addonId: number, increment: boolean) => {
    setSelectedAddons((prev) => {
      return prev.map((item) => {
        if (item.addon.id === addonId) {
          const newQuantity = increment
            ? item.quantity + 1
            : Math.max(1, item.quantity - 1);
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
    });
  };

  const handleOptionValueToggle = (
    option: ProductOption,
    value: OptionValue
  ) => {
    setSelectedOptions((prev) => {
      const existingOption = prev.find((item) => item.option.id === option.id);

      if (existingOption) {
        const updatedValues =
          option.type === "single"
            ? [value] // Single selection: replace current value
            : existingOption.selectedValues.some((v) => v.id === value.id)
            ? existingOption.selectedValues.filter((v) => v.id !== value.id) // Remove if already selected
            : [...existingOption.selectedValues, value]; // Add if not selected

        if (updatedValues.length === 0) {
          // Remove option if no values selected
          return prev.filter((item) => item.option.id !== option.id);
        } else {
          // Update existing option
          return prev.map((item) =>
            item.option.id === option.id
              ? { ...item, selectedValues: updatedValues }
              : item
          );
        }
      } else {
        // Add new option
        return [...prev, { option, selectedValues: [value] }];
      }
    });
  };

  const calculateTotalPrice = () => {
    let total = parseFloat(product.price) * quantity;

    // Add addon costs
    selectedAddons.forEach(({ addon, quantity: addonQty }) => {
      total += parseFloat(addon.addon.extra_price) * addonQty;
    });

    // Add option costs
    selectedOptions.forEach(({ selectedValues }) => {
      selectedValues.forEach((value) => {
        total += Number(value.price_increment) || 0;
      });
    });

    return total;
  };

  const handleAddToCart = () => {
    // Validar options obrigatórias
    if (!validateRequiredOptions()) {
      alert(
        "Por favor, selecione todas as opções obrigatórias antes de adicionar ao carrinho."
      );
      return;
    }

    onAddToCart({
      product,
      quantity,
      note: itemNote.trim() || undefined,
      selectedAddons,
      selectedOptions,
    });
    onClose();
  };

  const isAddonSelected = (addonId: number) => {
    return selectedAddons.some((item) => item.addon.id === addonId);
  };

  const getAddonQuantity = (addonId: number) => {
    const selected = selectedAddons.find((item) => item.addon.id === addonId);
    return selected ? selected.quantity : 0;
  };

  const isOptionValueSelected = (optionId: number, valueId: number) => {
    const option = selectedOptions.find((item) => item.option.id === optionId);
    return option ? option.selectedValues.some((v) => v.id === valueId) : false;
  };

  // Verificar se todas as options obrigatórias foram selecionadas
  const validateRequiredOptions = () => {
    if (!product.options) return true;

    const requiredOptions = product.options.filter((option) => option.required);

    for (const requiredOption of requiredOptions) {
      const selectedOption = selectedOptions.find(
        (item) => item.option.id === requiredOption.id
      );
      if (!selectedOption || selectedOption.selectedValues.length === 0) {
        return false;
      }
    }

    return true;
  };

  // Verificar se uma option específica foi selecionada
  const isOptionSelected = (optionId: number) => {
    const option = selectedOptions.find((item) => item.option.id === optionId);
    return option && option.selectedValues.length > 0;
  };

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Detalhes do Produto</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>

        <S.ContentBody>
          {/* Informações básicas do produto */}
          <S.ProductInfo>
            <S.ProductImage
              src={
                product.thumbnail ||
                "https://via.placeholder.com/200x200/CCCCCC/FFFFFF?text=Sem+Imagem"
              }
              alt={product.name}
            />
            <S.ProductDetails>
              <S.ProductName>{product.name}</S.ProductName>
              <S.ProductDescription>{product.description}</S.ProductDescription>
              <S.ProductPrice>
                R$ {parseFloat(product.price).toFixed(2)}
              </S.ProductPrice>
            </S.ProductDetails>
          </S.ProductInfo>

          {/* Controle de quantidade */}
          <S.QuantitySection>
            <S.SectionTitle>Quantidade</S.SectionTitle>
            <S.QuantityControl>
              <S.QuantityButton onClick={() => handleQuantityChange(false)}>
                <MdRemove size={20} />
              </S.QuantityButton>
              <S.QuantityDisplay>{quantity}</S.QuantityDisplay>
              <S.QuantityButton onClick={() => handleQuantityChange(true)}>
                <MdAdd size={20} />
              </S.QuantityButton>
            </S.QuantityControl>
          </S.QuantitySection>

          {/* Observações do Item */}
          <S.NotesSection>
            <S.SectionTitle>Observações do Item</S.SectionTitle>
            <S.NotesTextarea
              placeholder="Ex: Bem passado, sem cebola, sem milho, etc. (opcional)"
              value={itemNote}
              onChange={(e) => setItemNote(e.target.value)}
              rows={3}
            />
          </S.NotesSection>

          {/* Addons */}
          {product.addons && product.addons.length > 0 && (
            <S.AddonsSection>
              <S.SectionTitle>Adicionais</S.SectionTitle>
              <S.AddonsList>
                {product.addons.map((addon) => (
                  <S.AddonItem key={addon.id}>
                    <S.AddonInfo>
                      <S.AddonName>{addon.addon.name}</S.AddonName>
                      <S.AddonPrice>
                        +R$ {parseFloat(addon.addon.extra_price).toFixed(2)}
                      </S.AddonPrice>
                    </S.AddonInfo>
                    <S.AddonActions>
                      <S.AddonToggleButton
                        $isSelected={isAddonSelected(addon.id)}
                        onClick={() => handleAddonToggle(addon)}
                      >
                        {isAddonSelected(addon.id)
                          ? "Selecionado"
                          : "Adicionar"}
                      </S.AddonToggleButton>
                      {isAddonSelected(addon.id) && (
                        <S.AddonQuantityControl>
                          <S.QuantityButton
                            onClick={() =>
                              handleAddonQuantityChange(addon.id, false)
                            }
                            disabled={getAddonQuantity(addon.id) <= 1}
                          >
                            <MdRemove size={16} />
                          </S.QuantityButton>
                          <S.QuantityDisplay>
                            {getAddonQuantity(addon.id)}
                          </S.QuantityDisplay>
                          <S.QuantityButton
                            onClick={() =>
                              handleAddonQuantityChange(addon.id, true)
                            }
                            disabled={
                              getAddonQuantity(addon.id) >=
                              addon.addon.max_quantity
                            }
                          >
                            <MdAdd size={16} />
                          </S.QuantityButton>
                        </S.AddonQuantityControl>
                      )}
                    </S.AddonActions>
                  </S.AddonItem>
                ))}
              </S.AddonsList>
            </S.AddonsSection>
          )}

          {/* Options */}
          {product.options && product.options.length > 0 && (
            <S.OptionsSection>
              <S.SectionTitle>Opções</S.SectionTitle>
              <S.OptionsList>
                {product.options.map((option) => (
                  <S.OptionItem key={option.id}>
                    <S.OptionHeader>
                      <S.OptionName>{option.name}</S.OptionName>
                      {option.required && (
                        <S.RequiredBadge
                          $isSelected={isOptionSelected(option.id!)}
                        >
                          {isOptionSelected(option.id!)
                            ? "✓ Selecionado"
                            : "Obrigatório"}
                        </S.RequiredBadge>
                      )}
                    </S.OptionHeader>
                    <S.OptionValues>
                      {option.values.map((value) => (
                        <S.OptionValue
                          key={value.id}
                          $isSelected={isOptionValueSelected(
                            option.id!,
                            value.id!
                          )}
                          $isSingle={option.type === "single"}
                          onClick={() => handleOptionValueToggle(option, value)}
                        >
                          <S.OptionValueName>{value.name}</S.OptionValueName>
                          {parseFloat(value.price_increment) > 0 && (
                            <S.OptionValuePrice>
                              +R$ {parseFloat(value.price_increment).toFixed(2)}
                            </S.OptionValuePrice>
                          )}
                        </S.OptionValue>
                      ))}
                    </S.OptionValues>
                  </S.OptionItem>
                ))}
              </S.OptionsList>
            </S.OptionsSection>
          )}
        </S.ContentBody>

        <S.ContentFooter>
          <S.TotalPrice>
            Total: R$ {calculateTotalPrice().toFixed(2)}
          </S.TotalPrice>
          <S.AddToCartButton
            onClick={handleAddToCart}
            disabled={!validateRequiredOptions()}
          >
            <MdShoppingCart size={20} />
            {validateRequiredOptions()
              ? "Adicionar ao Carrinho"
              : "Selecione as opções obrigatórias"}
          </S.AddToCartButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default ProductDetailsModal;
