import * as S from "./styles";
import Swal from "sweetalert2";
import { IoCamera, IoClose } from "react-icons/io5";
import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  useCreateIngredientMutation,
  useGetIngredientsQuery,
  useUpdateIngredientMutation,
  useDeleteIngredientMutation,
} from "@/services/api/ingredientsApi";

const ingredientSchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  unit: z.string().min(1, "Unidade obrigatória"),
  unit_price: z.number().min(0, "Preço obrigatório"),
  stock_quantity: z.number().min(0, "Estoque obrigatório"),
  thumbnail: z.instanceof(FileList).optional(),
});

type IngredientFormData = z.infer<typeof ingredientSchema>;

type IngredientEditorProps = {
  onClose: () => void;
};

const IngredientEditor = ({ onClose }: IngredientEditorProps) => {
  const [createIngredient] = useCreateIngredientMutation();
  const [editIngredientId, setEditIngredientId] = React.useState<number | null>(
    null
  );
  const [updateIngredient] = useUpdateIngredientMutation();
  const { register, handleSubmit, watch, reset, formState, setValue } = useForm(
    {
      resolver: zodResolver(ingredientSchema),
      defaultValues: {
        name: "",
        unit: "g",
        unit_price: 0,
        stock_quantity: 0,
      },
    }
  );
  const thumbnailPreview = watch("thumbnail");
  const [uploading, setUploading] = React.useState(false);
  const {
    data: ingredients,
    isLoading: loadingIngredients,
    refetch,
  } = useGetIngredientsQuery();
  const [deleteIngredient] = useDeleteIngredientMutation();

  const onSubmit = async (data: IngredientFormData) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("unit", data.unit);
    formData.append("unit_price", String(data.unit_price));
    formData.append("stock_quantity", String(data.stock_quantity));
    if (data.thumbnail && data.thumbnail.length > 0) {
      formData.append("thumbnail", data.thumbnail[0]);
    }
    setUploading(true);
    try {
      if (editIngredientId) {
        await updateIngredient({
          id: editIngredientId,
          data: formData,
        }).unwrap();
        Swal.fire({
          icon: "success",
          title: "Insumo atualizado com sucesso!",
          showConfirmButton: false,
          timer: 800,
        });
      } else {
        await createIngredient(formData).unwrap();
        Swal.fire({
          icon: "success",
          title: "Insumo criado com sucesso!",
          showConfirmButton: false,
          timer: 800,
        });
      }
      reset();
      setEditIngredientId(null);
      onClose();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: editIngredientId
          ? "Erro ao atualizar insumo"
          : "Erro ao criar insumo",
        showConfirmButton: true,
      });
    }
    setUploading(false);
  };

  return (
    <S.Modal>
      <S.Content onSubmit={handleSubmit(onSubmit)}>
        <S.ContentHeader>
          <span>Novo Insumo</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>
        <S.ContentBody>
          <S.Row>
            <S.InputGroup>
              <S.FilePlaceholder htmlFor="ingredient-file">
                {thumbnailPreview?.length ? (
                  <img
                    src={URL.createObjectURL(thumbnailPreview[0])}
                    style={{
                      maxWidth: "120px",
                      maxHeight: "120px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <>
                    <IoCamera />
                    <span>Adicionar Foto</span>
                  </>
                )}
              </S.FilePlaceholder>
              <S.FileInput
                id="ingredient-file"
                type="file"
                {...register("thumbnail")}
              />
              {uploading && (
                <span style={{ fontSize: 12, color: "#4caf50" }}>
                  Enviando...
                </span>
              )}
            </S.InputGroup>
            <S.Column>
              <S.InputGroup>
                <S.InputLabel>Nome</S.InputLabel>
                <S.TextInput
                  placeholder="Nome do Insumo"
                  {...register("name")}
                />
              </S.InputGroup>
              <S.InputGroup>
                <S.InputLabel>Unidade</S.InputLabel>
                <S.TextInput placeholder="g, ml, un..." {...register("unit")} />
              </S.InputGroup>
            </S.Column>
          </S.Row>
          <S.Row>
            <S.InputGroup>
              <S.InputLabel>Preço Unitário</S.InputLabel>
              <S.TextInput
                type="number"
                step="0.01"
                {...register("unit_price", { valueAsNumber: true })}
              />
            </S.InputGroup>
            <S.InputGroup>
              <S.InputLabel>Estoque</S.InputLabel>
              <S.TextInput
                type="number"
                {...register("stock_quantity", { valueAsNumber: true })}
              />
            </S.InputGroup>
          </S.Row>
        </S.ContentBody>
        {/* Lista de ingredientes existentes */}
        <div style={{ padding: "1rem 2rem" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: 8 }}>
            Insumos existentes
          </h3>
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
                    cursor: "pointer",
                    position: "relative",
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
                  <div
                    style={{ display: "flex", flexDirection: "column" }}
                    onClick={() => {
                      setEditIngredientId(ingredient.id);
                      setValue("name", ingredient.name);
                      setValue("unit", ingredient.unit);
                      setValue("unit_price", ingredient.unit_price);
                      setValue("stock_quantity", ingredient.stock_quantity);
                    }}
                    title="Editar insumo"
                  >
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
                  <button
                    type="button"
                    style={{
                      position: "absolute",
                      top: 6,
                      right: 6,
                      background: "#ffeded",
                      color: "#d00",
                      border: "none",
                      borderRadius: 4,
                      padding: "2px 8px",
                      fontSize: 12,
                      cursor: "pointer",
                    }}
                    title="Excluir insumo"
                    onClick={async (e) => {
                      e.stopPropagation();
                      const confirm = window.confirm(
                        `Deseja realmente excluir o insumo "${ingredient.name}"?`
                      );
                      if (!confirm) return;
                      try {
                        await deleteIngredient(ingredient.id).unwrap();
                        await refetch();
                        Swal.fire({
                          icon: "success",
                          title: "Insumo excluído!",
                          showConfirmButton: false,
                          timer: 800,
                        });
                      } catch {
                        Swal.fire({
                          icon: "error",
                          title: "Erro ao excluir insumo",
                          showConfirmButton: true,
                        });
                      }
                    }}
                  >
                    Excluir
                  </button>
                </div>
              ))}
              {(!ingredients || ingredients.length === 0) && (
                <span style={{ color: "#aaa" }}>Nenhum insumo cadastrado.</span>
              )}
            </div>
          )}
        </div>
        <S.ContentFooter>
          <S.CancelButton type="button" onClick={onClose}>
            Cancelar
          </S.CancelButton>
          <S.SubmitButton type="submit">Cadastrar</S.SubmitButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default IngredientEditor;
