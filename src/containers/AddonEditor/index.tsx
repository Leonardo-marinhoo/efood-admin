import * as S from "./styles";
import Swal from "sweetalert2";
import { IoClose } from "react-icons/io5";
import React from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  useCreateAddonMutation,
  useGetAddonsQuery,
} from "@/services/api/productAddonsApi";
import { useGetIngredientsQuery } from "@/services/api/ingredientsApi";

const addonSchema = z.object({
  name: z.string().min(1, "Nome obrigatório"),
  ingredient_id: z.number().min(1, "Selecione um insumo"),
  extra_price: z.number().min(0, "Preço obrigatório"),
  max_quantity: z.number().min(1, "Quantidade obrigatória"),
  is_required: z.boolean(),
});

type AddonFormData = z.infer<typeof addonSchema>;

type AddonEditorProps = {
  onClose: () => void;
};

const AddonEditor = ({ onClose }: AddonEditorProps) => {
  const [createAddon] = useCreateAddonMutation();
  const { data: ingredients, isLoading: loadingIngredients } =
    useGetIngredientsQuery();
  const { register, handleSubmit, reset, formState, watch, setValue } = useForm(
    {
      resolver: zodResolver(addonSchema),
      defaultValues: {
        name: "",
        ingredient_id: 0,
        extra_price: 0,
        max_quantity: 1,
        is_required: false,
      },
    }
  );

  const onSubmit = async (data: AddonFormData) => {
    console.log("AddonEditor onSubmit chamado");
    console.log("Dados enviados:", data);
    try {
      const result = await createAddon({ ...data, order: 1 }).unwrap();
      console.log("Resultado da criação do addon:", result);
      Swal.fire({
        icon: "success",
        title: "Adicional criado com sucesso!",
        showConfirmButton: false,
        timer: 800,
      });
      reset();
      onClose();
    } catch (error) {
      console.error("Erro ao criar addon:", error);
      Swal.fire({
        icon: "error",
        title: "Erro ao criar adicional",
        showConfirmButton: true,
      });
    }
  };

  return (
    <S.Modal>
      <S.Content onSubmit={handleSubmit(onSubmit)}>
        <S.ContentHeader>
          <span>Novo Adicional</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>
        <S.ContentBody>
          <S.Row>
            <S.Column>
              <S.InputGroup>
                <S.InputLabel>Nome do Adicional</S.InputLabel>
                <S.TextInput placeholder="Nome" {...register("name")} />
              </S.InputGroup>
              <S.InputGroup>
                <S.InputLabel>Insumo</S.InputLabel>
                {/* Lista de ingredientes como cards para seleção */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 12,
                    marginBottom: 8,
                  }}
                >
                  {ingredients?.map((ingredient) => {
                    const selected =
                      Number(watch("ingredient_id")) === ingredient.id;
                    return (
                      <div
                        key={ingredient.id}
                        onClick={() => {
                          // Corrige: use setValue do react-hook-form
                          setValue("ingredient_id", ingredient.id);
                        }}
                        style={{
                          border: selected
                            ? "2px solid #4caf50"
                            : "1px solid #eee",
                          borderRadius: 8,
                          padding: 8,
                          minWidth: 180,
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          cursor: "pointer",
                          background: selected ? "#eafbe7" : "#fff",
                        }}
                        title="Selecionar insumo"
                      >
                        <input
                          type="radio"
                          id={`addon-ingredient-${ingredient.id}`}
                          value={ingredient.id}
                          {...register("ingredient_id", {
                            valueAsNumber: true,
                          })}
                          style={{ marginRight: 8 }}
                        />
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
                        >
                          <span style={{ fontWeight: 500 }}>
                            {ingredient.name}
                          </span>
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
                    );
                  })}
                  {(!ingredients || ingredients.length === 0) && (
                    <span style={{ color: "#aaa" }}>
                      Nenhum insumo cadastrado.
                    </span>
                  )}
                </div>
              </S.InputGroup>
              <S.InputGroup>
                <S.InputLabel>Preço extra</S.InputLabel>
                <S.TextInput
                  type="number"
                  step="0.01"
                  {...register("extra_price", { valueAsNumber: true })}
                />
              </S.InputGroup>
              <S.InputGroup>
                <S.InputLabel>Quantidade máxima</S.InputLabel>
                <S.TextInput
                  type="number"
                  {...register("max_quantity", { valueAsNumber: true })}
                />
              </S.InputGroup>
              <S.InputGroup>
                <S.InputLabel>Obrigatório?</S.InputLabel>
                <input type="checkbox" {...register("is_required")} />
              </S.InputGroup>
            </S.Column>
          </S.Row>
        </S.ContentBody>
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

export default AddonEditor;
