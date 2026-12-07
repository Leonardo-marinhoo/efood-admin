import * as S from "../IngredientEditor/styles";
import { IoClose } from "react-icons/io5";
import {
  useDeleteIngredientMutation,
  useGetIngredientsQuery,
} from "@/services/api/ingredientsApi";
import type { Ingredient } from "@/types/product/Ingredient";
import Swal from "sweetalert2";

export type IngredientViewerProps = {
  onClose: () => void;
  onOpenIngredientEditor: (EditIngredient?: Ingredient) => void;
};

const IngredientViewer = ({
  onClose,
  onOpenIngredientEditor,
}: IngredientViewerProps) => {
  const {
    data: ingredients,
    isLoading: loadingIngredients,
    refetch,
  } = useGetIngredientsQuery();

  const [deleteIngredient] = useDeleteIngredientMutation();

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>Ingredientes e materiais</span>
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
            onClick={() => onOpenIngredientEditor()}
          >
            + Novo Ingrediente ou material
          </button>
          <div style={{ marginBottom: 16 }}>
            {loadingIngredients ? (
              <span>Carregando ingredientes e materiais...</span>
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
                      <button
                        type="button"
                        onClick={() => onOpenIngredientEditor(ingredient)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        style={{
                          background: "#ffeded",
                          color: "#d00",
                          border: "none",
                          borderRadius: 4,
                          padding: "2px 8px",
                          fontSize: 12,
                          cursor: "pointer",
                        }}
                        title="Excluir ingrediente ou material"
                        onClick={async (e) => {
                          e.stopPropagation();
                          const confirm = window.confirm(
                            `Deseja realmente excluir o ingrediente ou material "${ingredient.name}"?`
                          );
                          if (!confirm) return;
                          try {
                            await deleteIngredient(ingredient.id).unwrap();
                            await refetch();
                            Swal.fire({
                              icon: "success",
                              title: "Ingrediente ou material excluído!",
                              showConfirmButton: false,
                              timer: 800,
                            });
                          } catch {
                            Swal.fire({
                              icon: "error",
                              title: "Erro ao excluir ingrediente ou material",
                              showConfirmButton: true,
                            });
                          }
                        }}
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
                {(!ingredients || ingredients.length === 0) && (
                  <span style={{ color: "#aaa" }}>
                    Nenhum ingrediente ou material cadastrado.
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
