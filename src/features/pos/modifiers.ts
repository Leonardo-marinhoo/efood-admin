export type SelectedModifier = {
  groupId: number;
  groupName: string;
  itemId: number;
  itemName: string;
  priceDeltaCents: number;
  quantity: number;
};

export const modifierUnitTotalCents = (
  basePriceCents: number,
  modifiers: SelectedModifier[]
) =>
  basePriceCents +
  modifiers.reduce(
    (sum, modifier) => sum + modifier.priceDeltaCents * modifier.quantity,
    0
  );

export const serializeModifiers = (modifiers: SelectedModifier[]) =>
  modifiers.map((modifier) => ({
    modifier_group_id: modifier.groupId,
    modifier_item_id: modifier.itemId,
    quantity: modifier.quantity,
  }));
