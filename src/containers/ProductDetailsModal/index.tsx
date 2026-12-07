import { useMemo, useState } from "react";
import { IoClose } from "react-icons/io5";
import { MdAdd, MdCheck, MdRemove, MdShoppingCart } from "react-icons/md";
import type { Product, ProductModifierGroup } from "@/types/product";
import {
  modifierUnitTotalCents,
  type SelectedModifier,
} from "@/features/pos/modifiers";
import * as S from "./styles";

type ProductDetailsModalProps = {
  product: Product;
  onClose: () => void;
  onAddToCart: (data: {
    product: Product;
    quantity: number;
    note?: string;
    selectedModifiers: SelectedModifier[];
  }) => void;
};

type SelectionState = Record<number, Record<number, number>>;

const money = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    cents / 100
  );

const ruleLabel = (group: ProductModifierGroup) => {
  const minimum = group.min_selections > 0 ? `Mínimo ${group.min_selections} · ` : "";
  return `${minimum}até ${group.included_selections} inclusos · máximo ${group.max_selections}`;
};

export default function ProductDetailsModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [chosen, setChosen] = useState<SelectionState>({});
  const [selectionOrder, setSelectionOrder] = useState<Record<number, number[]>>({});

  const selectedModifiers = useMemo<SelectedModifier[]>(
    () =>
      product.modifier_groups.flatMap((group) => {
        let includedRemaining = group.included_selections;
        return (selectionOrder[group.id] ?? []).flatMap((itemId) => {
          const amount = chosen[group.id]?.[itemId] ?? 0;
          const item = group.items.find((candidate) => candidate.id === itemId);
          if (!item || amount < 1) return [];
          const included = item.included_eligible ? Math.min(amount, includedRemaining) : 0;
          includedRemaining -= included;
          const paid = amount - included;
          return [{ groupId: group.id, groupName: group.name, itemId: item.id, itemName: item.name, includedQuantity: included, paidQuantity: paid, extraPriceCents: item.extra_price_cents, totalPriceDeltaCents: paid * item.extra_price_cents, quantity: amount }];
        });
      }),
    [chosen, product.modifier_groups, selectionOrder]
  );

  const unitPriceCents = modifierUnitTotalCents(
    Math.round(Number(product.price) * 100),
    selectedModifiers
  );

  const toggle = (group: ProductModifierGroup, itemId: number) => {
    setError("");
    setChosen((current) => {
      const groupValues = current[group.id] ?? {};
      const selectedCount = Object.values(groupValues).reduce((sum, amount) => sum + amount, 0);
      const isSelected = (groupValues[itemId] ?? 0) > 0;
      if (!isSelected && selectedCount >= group.max_selections) {
        setError(`${group.name}: escolha no máximo ${group.max_selections}.`);
        return current;
      }

      const nextGroup = { ...groupValues };
      if (isSelected) delete nextGroup[itemId];
      else nextGroup[itemId] = 1;
      setSelectionOrder((orders) => ({ ...orders, [group.id]: isSelected ? (orders[group.id] ?? []).filter((id) => id !== itemId) : [...(orders[group.id] ?? []), itemId] }));
      return { ...current, [group.id]: nextGroup };
    });
  };

  const changeAmount = (
    group: ProductModifierGroup,
    itemId: number,
    delta: number
  ) => {
    const item = group.items.find((candidate) => candidate.id === itemId);
    if (!item) return;
    setChosen((current) => {
      const amount = current[group.id]?.[itemId] ?? 0;
      const groupCount = Object.values(current[group.id] ?? {}).reduce((sum, value) => sum + value, 0);
      const next = Math.max(0, Math.min(item.max_quantity, amount + delta, amount + Math.max(0, group.max_selections - groupCount)));
      const nextGroup = { ...(current[group.id] ?? {}) };
      if (next === 0) { delete nextGroup[itemId]; setSelectionOrder((orders) => ({ ...orders, [group.id]: (orders[group.id] ?? []).filter((id) => id !== itemId) })); }
      else nextGroup[itemId] = next;
      return { ...current, [group.id]: nextGroup };
    });
  };

  const submit = () => {
    for (const group of product.modifier_groups) {
      const selectedCount = Object.values(chosen[group.id] ?? {}).reduce((sum, amount) => sum + amount, 0);
      if (
        selectedCount < group.min_selections ||
        selectedCount > group.max_selections
      ) {
        setError(`${group.name}: ${ruleLabel(group).toLowerCase()}.`);
        return;
      }
    }

    onAddToCart({
      product,
      quantity,
      note: note.trim() || undefined,
      selectedModifiers,
    });
    onClose();
  };

  return (
    <S.Modal role="dialog" aria-modal="true" aria-labelledby="product-title">
      <S.Content>
        <S.ContentHeader>
          <div>
            <S.Eyebrow>Personalizar item</S.Eyebrow>
            <S.ProductName id="product-title">{product.name}</S.ProductName>
          </div>
          <S.CloseButton type="button" onClick={onClose} aria-label="Fechar">
            <IoClose />
          </S.CloseButton>
        </S.ContentHeader>

        <S.ContentBody>
          <S.ProductIntro>
            {product.thumbnail ? (
              <S.ProductImage src={product.thumbnail} alt={product.name} />
            ) : (
              <S.ImagePlaceholder aria-hidden="true">MF</S.ImagePlaceholder>
            )}
            <div>
              <S.ProductDescription>{product.description}</S.ProductDescription>
              <S.ProductPrice>
                {money(Math.round(Number(product.price) * 100))}
              </S.ProductPrice>
            </div>
          </S.ProductIntro>

          {product.modifier_groups.map((group) => (
            <S.ModifierGroup key={group.id}>
              <S.GroupHeader>
                <div>
                  <S.SectionTitle>{group.name}</S.SectionTitle>
                  <S.GroupRule>{ruleLabel(group)}</S.GroupRule>
                </div>
                {group.min_selections > 0 && <S.Required>Obrigatório</S.Required>}
              </S.GroupHeader>
              <S.ChoiceList>
                {group.items.map((item) => {
                  const amount = chosen[group.id]?.[item.id] ?? 0;
                  const priced = selectedModifiers.find((modifier) => modifier.groupId === group.id && modifier.itemId === item.id);
                  return (
                    <S.ChoiceRow key={item.id} $selected={amount > 0}>
                      <S.ChoiceButton
                        type="button"
                        onClick={() => toggle(group, item.id)}
                        aria-pressed={amount > 0}
                      >
                        <S.ChoiceMark
                          $selected={amount > 0}
                          $multiple
                        >
                          {amount > 0 && <MdCheck />}
                        </S.ChoiceMark>
                        <span>{item.name}</span>
                        {amount > 0 && priced?.paidQuantity === 0 ? <strong>Incluso</strong> : item.extra_price_cents > 0 && <strong>+ {money(amount > 0 ? priced?.totalPriceDeltaCents ?? item.extra_price_cents : item.extra_price_cents)}</strong>}
                      </S.ChoiceButton>
                      {group.allow_item_quantity && amount > 0 && (
                        <S.CompactStepper>
                          <button
                            type="button"
                            onClick={() => changeAmount(group, item.id, -1)}
                            aria-label={`Remover ${item.name}`}
                          >
                            <MdRemove />
                          </button>
                          <span>{amount}</span>
                          <button
                            type="button"
                            onClick={() => changeAmount(group, item.id, 1)}
                            disabled={amount >= item.max_quantity}
                            aria-label={`Adicionar ${item.name}`}
                          >
                            <MdAdd />
                          </button>
                        </S.CompactStepper>
                      )}
                    </S.ChoiceRow>
                  );
                })}
              </S.ChoiceList>
            </S.ModifierGroup>
          ))}

          <S.NotesLabel>
            <span>Observação do item</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Ex.: sem cebola, ponto da carne…"
              rows={3}
            />
          </S.NotesLabel>
          {error && <S.FormError role="alert">{error}</S.FormError>}
        </S.ContentBody>

        <S.ContentFooter>
          <S.MainStepper aria-label="Quantidade do produto">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              aria-label="Diminuir quantidade"
            >
              <MdRemove />
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((value) => value + 1)}
              aria-label="Aumentar quantidade"
            >
              <MdAdd />
            </button>
          </S.MainStepper>
          <S.AddToCartButton type="button" onClick={submit}>
            <MdShoppingCart />
            Adicionar · {money(unitPriceCents * quantity)}
          </S.AddToCartButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
}
