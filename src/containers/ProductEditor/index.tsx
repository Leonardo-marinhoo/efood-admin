import * as S from "./styles";
import Swal from "sweetalert2";
import { IoCamera, IoClose } from "react-icons/io5";
import { CiCircleAlert } from "react-icons/ci";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useGetProductQuery,
  useAddProductImagesMutation,
  useSetPrimaryImageMutation,
} from "@/services/api/productsApi";
import React from "react";
import type { ProductCategory } from "@/types/product/Category";
import AddonViewer from "../AddonViewer";
import AddonAttacher from "../AddonAttacher";
import { useDetachAddonFromProductMutation } from "@/services/api/productAddonsApi";

const productSchema = z.object({
  name: z.string().min(1, "Nome Obrigatório"),
  description: z.string(),
  price: z.number().min(0, "Preço Obrigatório"),
  images: z.instanceof(FileList).optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

type ProductModalProps = {
  category: ProductCategory;
  onClose: () => void;
  productId?: number | null;
  onOpenIngredientEditor?: () => void;
};

const ProductEditor = ({
  category,
  onClose,
  productId,
  onOpenIngredientEditor,
}: ProductModalProps) => {
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [addProductImages] = useAddProductImagesMutation();
  const [setPrimaryImage] = useSetPrimaryImageMutation();
  const { data: productData, refetch } = useGetProductQuery(productId!, {
    skip: !productId,
  });
  const isEdit = !!productId && !!productData;
  const { register, handleSubmit, watch, reset, formState } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: isEdit
      ? {
          name: productData?.name || "",
          description: productData?.description || "",
          price:
            typeof productData?.price === "string"
              ? Number(productData?.price)
              : productData?.price || 0,
        }
      : undefined,
  });
  console.log("form errors:", formState.errors);
  const thumbnailPreview = watch("images");
  const [uploading, setUploading] = React.useState(false);
  const [settingPrimary, setSettingPrimary] = React.useState<number | null>(
    null
  );
  const [addonViewerOpen, setAddonViewerOpen] = React.useState(false);
  const [addonAttacherOpen, setAddonAttacherOpen] = React.useState(false);
  const [detachAddonFromProduct, { isLoading: removingAddon }] =
    useDetachAddonFromProductMutation();

  // Atualiza os valores do form ao abrir para edição
  React.useEffect(() => {
    if (isEdit && productData) {
      reset({
        name: productData.name,
        description: productData.description,
        price:
          typeof productData.price === "string"
            ? Number(productData.price)
            : productData.price,
      });
    }
  }, [isEdit, productData, reset]);

  const onSubmit = async (data: ProductFormData) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description ? data.description : "");
    formData.append("price", String(data.price));
    formData.append("stock_quantity", "1");
    formData.append("category_id", String(category.id));

    try {
      if (isEdit && productId) {
        // Only update product fields, do NOT send new images here
        await updateProduct({ id: productId, data: formData }).unwrap();
        // If new images were selected, upload them separately
        if (data.images && data.images.length > 0) {
          setUploading(true);
          await addProductImages({
            productId,
            images: Array.from(data.images),
          }).unwrap();
          setUploading(false);
        }
        await refetch();
        onClose();
        Swal.fire({
          icon: "success",
          title: "Produto atualizado com sucesso!",
          showConfirmButton: false,
          timer: 800,
        });
      } else {
        // For create, send images in the initial request
        if (data.images) {
          Array.from(data.images).forEach((file) => {
            formData.append("images[]", file);
          });
        }
        await createProduct(formData).unwrap();
        onClose();
        Swal.fire({
          icon: "success",
          title: "Produto criado com sucesso!",
          showConfirmButton: false,
          timer: 800,
        });
      }
    } catch (error) {
      alert(isEdit ? "Erro ao atualizar produto" : "Erro ao criar produto");
      setUploading(false);
    }
  };

  return (
    <S.Modal>
      <S.Content onSubmit={handleSubmit(onSubmit)}>
        <S.ContentHeader>
          <span>Novo Produto</span>
          <IoClose />
        </S.ContentHeader>
        <S.ContentBody>
          {/* Botões TOGGLE para abrir IngredientEditor e AddonEditor no modo edição */}
          {isEdit && (
            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              {onOpenIngredientEditor && (
                <button
                  type="button"
                  style={{
                    background: "#ff8484",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "8px 16px",
                    fontWeight: 500,
                    cursor: "pointer",
                    fontSize: 14,
                  }}
                  onClick={onOpenIngredientEditor}
                >
                  + Adicionar Insumo
                </button>
              )}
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
                }}
                onClick={() => setAddonViewerOpen(true)}
              >
                + Adicionais
              </button>
            </div>
          )}
          <S.Row>
            <S.InputGroup>
              <S.FilePlaceholder htmlFor="product-file">
                {thumbnailPreview?.length ? (
                  <img src={URL.createObjectURL(thumbnailPreview[0])} />
                ) : isEdit && productData?.thumbnail ? (
                  <img src={productData.thumbnail} alt="thumbnail" />
                ) : (
                  <>
                    <IoCamera />
                    <span>Adicionar Foto</span>
                  </>
                )}
              </S.FilePlaceholder>
              <S.FileInput
                id="product-file"
                type="file"
                {...register("images")}
                multiple
              />
            </S.InputGroup>
            <S.Column>
              <S.InputGroup>
                <S.InputLabel>Nome</S.InputLabel>
                <S.TextInput
                  placeholder="Nome do Produto"
                  {...register("name")}
                />
              </S.InputGroup>
              <S.InputGroup>
                <S.InputLabel>Descrição</S.InputLabel>
                <S.TextArea {...register("description")} />
              </S.InputGroup>
            </S.Column>
          </S.Row>
          {/* Imagens existentes do produto - agora com botão de adicionar dentro do container */}
          {isEdit && productData?.images?.length > 0 && (
            <div style={{ margin: "16px 0" }}>
              <span
                style={{
                  fontWeight: 500,
                  marginBottom: 8,
                  display: "block",
                }}
              >
                Imagens existentes:
              </span>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 16,
                  alignItems: "flex-start",
                  justifyContent: "flex-start",
                  background: "#fafafa",
                  borderRadius: 8,
                  padding: 12,
                  minHeight: 80,
                }}
              >
                {productData.images.map((img: any) => (
                  <div
                    key={img.id}
                    style={{
                      position: "relative",
                      border: img.is_primary
                        ? "2px solid #4caf50"
                        : "1px solid #eee",
                      borderRadius: 6,
                      padding: 4,
                      background: "#fff",
                      width: 80,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <img
                      src={img.full_file_path}
                      alt={img.file_name}
                      style={{
                        width: 60,
                        height: 60,
                        objectFit: "cover",
                        borderRadius: 4,
                      }}
                    />
                    {img.is_primary === 1 && (
                      <span
                        style={{
                          position: "absolute",
                          top: 2,
                          right: 2,
                          background: "#4caf50",
                          color: "#fff",
                          fontSize: 10,
                          padding: "2px 4px",
                          borderRadius: 2,
                        }}
                      >
                        Principal
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={settingPrimary === img.id}
                      style={{
                        marginTop: 6,
                        fontSize: 12,
                        background: "#eee",
                        border: "none",
                        borderRadius: 4,
                        padding: "2px 8px",
                        cursor: "pointer",
                        width: "100%",
                      }}
                      onClick={async () => {
                        setSettingPrimary(img.id);
                        try {
                          await setPrimaryImage({
                            productId: productId!,
                            imageId: img.id,
                          }).unwrap();
                          await refetch();
                          Swal.fire({
                            icon: "success",
                            title: "Imagem definida como principal!",
                            showConfirmButton: false,
                            timer: 800,
                          });
                        } catch {
                          Swal.fire({
                            icon: "error",
                            title: "Erro ao definir imagem principal",
                            showConfirmButton: true,
                          });
                        }
                        setSettingPrimary(null);
                      }}
                    >
                      Usar como principal
                    </button>
                  </div>
                ))}
                {/* Botão/placeholder para adicionar nova imagem */}
                <label
                  htmlFor="add-image-input"
                  style={{
                    width: 80,
                    height: 80,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px dashed #ff8484",
                    borderRadius: 8,
                    background: "#f6f6f6",
                    cursor: "pointer",
                    color: "#ff8484",
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                  title="Adicionar nova imagem"
                >
                  <IoCamera size={32} style={{ marginBottom: 4 }} />
                  <span>Adicionar</span>
                  <input
                    id="add-image-input"
                    type="file"
                    style={{ display: "none" }}
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file && productId) {
                        setUploading(true);
                        try {
                          await addProductImages({
                            productId,
                            images: [file],
                          }).unwrap();
                          await refetch();
                          Swal.fire({
                            icon: "success",
                            title: "Imagem adicionada!",
                            showConfirmButton: false,
                            timer: 800,
                          });
                        } catch {
                          Swal.fire({
                            icon: "error",
                            title: "Erro ao adicionar imagem",
                            showConfirmButton: true,
                          });
                        }
                        setUploading(false);
                        e.target.value = "";
                      }
                    }}
                  />
                </label>
              </div>
              {uploading && (
                <span style={{ fontSize: 12, color: "#4caf50", marginTop: 8 }}>
                  Enviando imagem...
                </span>
              )}
            </div>
          )}
          <S.ObsMessage>
            <CiCircleAlert />
            <p>
              Os relatórios de custo serão gerados com base no campo "Custo"
              apenas quando o produto não possuir Ficha técnica.
            </p>
          </S.ObsMessage>
          <S.Row>
            {/* <S.InputGroup>
              <S.InputLabel>Custo</S.InputLabel>
              <S.TextInput placeholder="R$:" type="number" />
            </S.InputGroup> */}
            <S.InputGroup>
              <S.InputLabel>Preço</S.InputLabel>
              <S.TextInput
                placeholder="R$:"
                step="0.01"
                type=" number"
                {...register("price", { valueAsNumber: true })}
              />
            </S.InputGroup>
            <S.InputGroup>
              <S.InputLabel>Categoria</S.InputLabel>
              <S.TextInput
                placeholder="Categoria"
                type="text"
                readOnly
                value={category.name}
              />
            </S.InputGroup>
          </S.Row>
          {/* Seção de Adicionais do Produto */}
          <div style={{ margin: "24px 0" }}>
            <h3 style={{ fontSize: "1.1rem", marginBottom: 8 }}>
              Adicionais do Produto
            </h3>
            {isEdit && productData?.addons?.length > 0 ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 16,
                  marginBottom: 12,
                }}
              >
                {productData.addons.map((rel: any) => (
                  <div
                    key={rel.id}
                    style={{
                      border: "1px solid #eee",
                      borderRadius: 8,
                      padding: 8,
                      minWidth: 180,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      background: "#fff",
                      position: "relative",
                    }}
                  >
                    <img
                      src={rel.addon.ingredient?.thumbnail}
                      alt={rel.addon.ingredient?.name}
                      style={{
                        width: 40,
                        height: 40,
                        objectFit: "cover",
                        borderRadius: 6,
                        background: "#f6f6f6",
                      }}
                    />
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontWeight: 500 }}>{rel.addon.name}</span>
                      <span
                        style={{ fontSize: 12, color: "#888" }}
                      >{`Insumo: ${rel.addon.ingredient?.name}`}</span>
                      <span
                        style={{ fontSize: 12, color: "#888" }}
                      >{`Preço extra: R$ ${rel.addon.extra_price}`}</span>
                      <span
                        style={{ fontSize: 12, color: "#888" }}
                      >{`Qtd. máx: ${rel.addon.max_quantity}`}</span>
                      <span
                        style={{ fontSize: 12, color: "#888" }}
                      >{`Obrigatório: ${
                        rel.addon.is_required ? "Sim" : "Não"
                      }`}</span>
                    </div>
                    <button
                      type="button"
                      style={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        background: "#ff8484",
                        color: "#fff",
                        border: "none",
                        borderRadius: 4,
                        padding: "4px 8px",
                        fontSize: 12,
                        cursor: "pointer",
                      }}
                      disabled={removingAddon}
                      onClick={async () => {
                        await detachAddonFromProduct({
                          productId: productId!,
                          productAddonId: rel.id,
                        });
                        refetch();
                      }}
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <span style={{ color: "#aaa", marginBottom: 8 }}>
                Nenhum adicional vinculado ao produto.
              </span>
            )}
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
              }}
              onClick={() => setAddonAttacherOpen(true)}
            >
              + Anexar Adicional
            </button>
          </div>
        </S.ContentBody>
        <S.ContentFooter>
          <S.CancelButton type="button" onClick={() => onClose()}>
            Cancelar
          </S.CancelButton>
          <S.SubmitButton type="submit">
            {isEdit ? "Salvar" : "Cadastrar"}
          </S.SubmitButton>
        </S.ContentFooter>
      </S.Content>
      {addonViewerOpen && (
        <AddonViewer onClose={() => setAddonViewerOpen(false)} />
      )}
      {addonAttacherOpen && (
        <AddonAttacher
          productId={productId!}
          onClose={() => setAddonAttacherOpen(false)}
        />
      )}
    </S.Modal>
  );
};

export default ProductEditor;
