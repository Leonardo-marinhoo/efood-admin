import { describe, expect, it } from "vitest";
import { modifierUnitTotalCents, serializeModifiers } from "./modifiers";

const modifiers = [
  {
    groupId: 10,
    groupName: "Escolha a carne",
    itemId: 11,
    itemName: "Carne de panela",
    includedQuantity: 0,
    paidQuantity: 1,
    extraPriceCents: 300,
    totalPriceDeltaCents: 300,
    quantity: 1,
  },
  {
    groupId: 20,
    groupName: "Adicionais",
    itemId: 21,
    itemName: "Bacon crocante",
    includedQuantity: 0,
    paidQuantity: 2,
    extraPriceCents: 450,
    totalPriceDeltaCents: 900,
    quantity: 2,
  },
];

describe("modificadores do POS", () => {
  it("soma o adicional com quantidade uma única vez", () => {
    expect(modifierUnitTotalCents(2590, modifiers)).toBe(3790);
  });

  it("gera um único contrato de modificadores para a API", () => {
    expect(serializeModifiers(modifiers)).toEqual([
      { modifier_group_id: 10, modifier_item_id: 11, quantity: 1 },
      { modifier_group_id: 20, modifier_item_id: 21, quantity: 2 },
    ]);
  });
});
