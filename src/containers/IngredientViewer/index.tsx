import * as S from "../IngredientEditor/styles";
import { IoClose } from "react-icons/io5";
import React from "react";
import { useGetIngredientsQuery } from "@/services/api/ingredientsApi";

export type IngredientViewerProps = {
  onClose: () => void;
  onOpenIngredientEditor?: () => void;
};

const IngredientViewer = ({
  onClose,
  onOpenIngredientEditor,
}: IngredientViewerProps) => {
  const { data: ingredients, isLoading: loadingIngredients } =
    useGetIngredientsQuery();

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Insumos</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>
        <S.ContentBody>
          <button
            type="button"
            style={{
              background: "#4caf50",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 16px",
              fontWeight: 500,
              cursor: "pointer",
              fontSize: 14,
              marginBottom: 16,
            }}
            onClick={onOpenIngredientEditor}
          >
            + Novo Insumo
          </button>
          <div style={{ marginBottom: 16 }}>
            {loadingIngredients ? (
              <span>Carregando insumos...</span>
            ) : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                {ingredients?.map((ingredient) => (
                  <div
                    key={ingredient.id}
                    style={{
                      border: "1px solid #eee",
                      borderRadius: 8,
                      padding: 8,
                      minWidth: 180,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      background: "#fff",
                    }}
                  >
                    <img
                      src={ingredient.thumbnail}
                      alt={ingredient.name}
                      style={{
                        width: 40,
                        height: 40,
                        objectFit: "cover",
                        borderRadius: 6,
                        background: "#f6f6f6",
                      }}
                    />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontWeight: 500 }}>{ingredient.name}</span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Unidade: {ingredient.unit}
                      </span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Preço: R$ {ingredient.unit_price}
                      </span>
                      <span style={{ fontSize: 12, color: "#888" }}>
                        Estoque: {ingredient.stock_quantity}
                      </span>
                    </div>
                  </div>
                ))}
                {(!ingredients || ingredients.length === 0) && (
                  <span style={{ color: "#aaa" }}>
                    Nenhum insumo cadastrado.
                  </span>
                )}
              </div>
            )}
          </div>
        </S.ContentBody>
      </S.Content>
    </S.Modal>
  );
};

export default IngredientViewer;
