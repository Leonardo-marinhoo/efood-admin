import * as S from "./styles";
import Swal from "sweetalert2";
import { IoCamera, IoClose } from "react-icons/io5";
import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  useCreateIngredientMutation,
  useUpdateIngredientMutation,
} from "@/services/api/ingredientsApi";
import type { Ingredient } from "@/types/product/Ingredient";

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
  EditIngredient?: Ingredient;
};

const IngredientEditor = ({
  onClose,
  EditIngredient,
}: IngredientEditorProps) => {
  const [createIngredient] = useCreateIngredientMutation();
  const [updateIngredient] = useUpdateIngredientMutation();
  const { register, handleSubmit, watch, reset } = useForm(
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

  useEffect(() => {
    if (EditIngredient) {
      reset({
        name: EditIngredient.name || "",
        unit: EditIngredient.unit || "g",
        unit_price: Number(EditIngredient.unit_price) || 0,
        stock_quantity: Number(EditIngredient.stock_quantity) || 0,
        thumbnail: undefined,
      });
    }
  }, [EditIngredient, reset]);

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
      if (EditIngredient) {
        await updateIngredient({
          id: EditIngredient.id,
          data: formData,
        }).unwrap();
        Swal.fire({
          icon: "success",
          title: "Ingrediente atualizado",
          showConfirmButton: false,
          timer: 800,
        });
      } else {
        await createIngredient(formData).unwrap();
        Swal.fire({
          icon: "success",
          title: "Ingrediente cadastrado",
          showConfirmButton: false,
          timer: 800,
        });
      }
      reset();
      onClose();
    } catch {
      Swal.fire({
        icon: "error",
        title: EditIngredient
          ? "Erro ao atualizar ingrediente"
          : "Erro ao cadastrar ingrediente",
        showConfirmButton: true,
      });
    }
    setUploading(false);
  };

  return createPortal(
    <S.Modal>
      <S.Content onSubmit={handleSubmit(onSubmit)}>
        <S.ContentHeader>
          <span>{EditIngredient ? "Editar ingrediente" : "Novo ingrediente"}</span>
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
                ) : EditIngredient ? (
                  <img
                    src={EditIngredient.thumbnail}
                    alt={EditIngredient.name}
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
                  placeholder="Ex.: arroz, bacon, queijo"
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
              <S.InputLabel>Custo por unidade</S.InputLabel>
              <S.TextInput
                type="number"
                step="0.01"
                {...register("unit_price", { valueAsNumber: true })}
              />
            </S.InputGroup>
            <S.InputGroup>
              <S.InputLabel>Quantidade em estoque</S.InputLabel>
              <S.TextInput
                type="number"
                {...register("stock_quantity", { valueAsNumber: true })}
              />
            </S.InputGroup>
          </S.Row>
        </S.ContentBody>
        <S.ContentFooter>
          <S.CancelButton type="button" onClick={onClose}>
            Cancelar
          </S.CancelButton>
          <S.SubmitButton type="submit">
            {EditIngredient ? "Salvar alterações" : "Cadastrar ingrediente"}
          </S.SubmitButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>,
    document.body
  );
};

export default IngredientEditor;
