export type SelectedModifier = {
  groupId: number;
  groupName: string;
  itemId: number;
  itemName: string;
  includedQuantity: number;
  paidQuantity: number;
  extraPriceCents: number;
  totalPriceDeltaCents: number;
  quantity: number;
};

export const modifierUnitTotalCents = (
  basePriceCents: number,
  modifiers: SelectedModifier[]
) =>
  basePriceCents +
  modifiers.reduce(
    (sum, modifier) => sum + modifier.totalPriceDeltaCents,
    0
  );

export const serializeModifiers = (modifiers: SelectedModifier[]) =>
  modifiers.map((modifier) => ({
    modifier_group_id: modifier.groupId,
    modifier_item_id: modifier.itemId,
    quantity: modifier.quantity,
  }));
