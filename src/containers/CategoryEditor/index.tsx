import * as S from "./styles";
import { IoClose, IoCamera } from "react-icons/io5";
import { useState } from "react";
import icon1 from "@/assets/categories-icons/1.png";
import icon2 from "@/assets/categories-icons/2.png";
import icon3 from "@/assets/categories-icons/3.png";
import icon4 from "@/assets/categories-icons/4.png";
import icon5 from "@/assets/categories-icons/5.jpg";
import icon6 from "@/assets/categories-icons/6.png";
import icon7 from "@/assets/categories-icons/7.png";
import icon8 from "@/assets/categories-icons/8.png";
import icon9 from "@/assets/categories-icons/9.png";
import icon10 from "@/assets/categories-icons/10.png";
import icon11 from "@/assets/categories-icons/11.jpg";
import icon12 from "@/assets/categories-icons/12.png";
import icon13 from "@/assets/categories-icons/13.png";

const categoryIcons = [
  icon1,
  icon2,
  icon3,
  icon4,
  icon5,
  icon6,
  icon7,
  icon8,
  icon9,
  icon10,
  icon11,
  icon12,
  icon13,
];
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  useUpdateCategoryMutation,
  useCreateCategoryMutation,
  useGetCategoriesQuery,
} from "@/services/api/productCategoriesApi";
import type { Category } from "@/services/api/productCategoriesApi";
import { useGetProductsQuery } from "@/services/api/productsApi";

const categorySchema = z.object({
  name: z.string().min(1, "Nome Obrigatório"),
  iconFile: z.instanceof(FileList).optional(),
  hour_control: z.string(),
  opening_hours: z.string().optional(),
  closing_hours: z.string().optional(),
});

type CategoryFormData = z.infer<typeof categorySchema>;

type CategoryEditorProps = {
  category?: Category;
  onClose: () => void;
};

const CategoryEditor = ({ category, onClose }: CategoryEditorProps) => {
  const isEdit = !!category;
  const [updateCategory] = useUpdateCategoryMutation();
  const { refetch: refetchCategories } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const { refetch: refetchProducts } = useGetProductsQuery();
  const { register, handleSubmit, watch, reset } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name || "",
      hour_control: category?.hour_control.toString(),
      opening_hours: category?.opening_hours?.toString().slice(0, 5) || "",
      closing_hours: category?.closing_hours?.toString().slice(0, 5) || "",
    },
  });

  const iconPreview = watch("iconFile");
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);

  const formatTime = (time?: string) => {
    if (!time) return null;
    return time.length === 5 ? `${time}:00` : time; // adiciona ":00" se faltar segundos
  };

  const onSubmit = async (data: CategoryFormData) => {
    let iconFile = data.iconFile?.[0];
    if (selectedIcon) {
      const response = await fetch(selectedIcon);
      const blob = await response.blob();
      iconFile = new File([blob], "icon.png", { type: blob.type });
    }
    const formData: any = {
      name: data.name,
      iconFile,
      hour_control: data.hour_control,
      opening_hours: formatTime(data.opening_hours),
      closing_hours: formatTime(data.closing_hours),
    };
    try {
      if (isEdit && category) {
        await updateCategory({ id: category.id, data: formData }).unwrap();
        refetchProducts();
        alert("Categoria atualizada");
      } else {
        await createCategory(formData).unwrap();
        refetchProducts();
        alert("Categoria criada");
        reset();
      }
      onClose();
      refetchProducts();
    } catch (error) {
      alert(isEdit ? "Erro ao atualizar categoria" : "Erro ao criar categoria");
    }
  };

  return (
    <S.Modal>
      <S.Content onSubmit={handleSubmit(onSubmit)}>
        <S.ContentHeader>
          <span>{isEdit ? "Editar Categoria" : "Nova Categoria"}</span>
          <IoClose onClick={onClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>
        <S.ContentBody>
          <S.Row>
            <S.InputGroup>
              {iconPreview?.length ? (
                <S.FilePlaceholder htmlFor="icon-file">
                  <img src={URL.createObjectURL(iconPreview[0])} />
                </S.FilePlaceholder>
              ) : selectedIcon ? (
                <S.FilePlaceholder as="div">
                  <img src={selectedIcon} />
                </S.FilePlaceholder>
              ) : isEdit && category?.icon_image ? (
                <>
                  <S.FilePlaceholder as="div">
                    <img src={category.icon_image} />
                  </S.FilePlaceholder>
                  <S.CancelButton
                    type="button"
                    style={{ width: "auto", marginTop: 8 }}
                    onClick={() => {
                      const input = document.getElementById("icon-file");
                      if (input) input.click();
                    }}
                  >
                    Carregar ícone Personalizado
                  </S.CancelButton>
                  <S.FileInput
                    id="icon-file"
                    type="file"
                    {...register("iconFile")}
                  />
                </>
              ) : (
                <>
                  <S.FilePlaceholder htmlFor="icon-file">
                    <IoCamera />
                    <span>Ícone</span>
                  </S.FilePlaceholder>
                  <S.FileInput
                    id="icon-file"
                    type="file"
                    {...register("iconFile")}
                  />
                </>
              )}
            </S.InputGroup>
            {/* Lista de ícones templates */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: 24,
              }}
            >
              <span style={{ fontWeight: 500, marginBottom: 8 }}>
                Escolha um ícone:
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {categoryIcons.map((icon, idx) => (
                  <button
                    type="button"
                    key={icon}
                    style={{
                      border:
                        selectedIcon === icon
                          ? "2px solid #ff0000"
                          : "1px solid #ccc",
                      borderRadius: 8,
                      padding: 4,
                      background: "#fff",
                      cursor: "pointer",
                      outline: "none",
                      boxShadow:
                        selectedIcon === icon
                          ? "0 0 0 2px #ff000033"
                          : undefined,
                    }}
                    onClick={() => setSelectedIcon(icon)}
                  >
                    <img
                      src={icon}
                      alt={`template-${idx}`}
                      style={{ width: 40, height: 40, objectFit: "contain" }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </S.Row>
          <S.Row>
            <S.Column>
              <S.InputGroup>
                <S.InputLabel>Nome</S.InputLabel>
                <S.TextInput
                  placeholder="Nome da Categoria"
                  {...register("name")}
                />
              </S.InputGroup>
            </S.Column>
          </S.Row>
          <S.Row>
            <S.InputGroup>
              <S.InputLabel>
                Controlar Horário de disponibilidade ?{" "}
              </S.InputLabel>
              <S.Row>
                <input type="radio" value={1} {...register("hour_control")} />
                <span style={{ marginRight: 16 }}>Sim</span>
                <input type="radio" value={0} {...register("hour_control")} />
                <span>Não</span>
              </S.Row>
            </S.InputGroup>
            {watch("hour_control") === "1" && (
              <>
                <S.InputGroup>
                  <S.InputLabel>Horário Abertura</S.InputLabel>
                  <S.TextInput
                    type="time"
                    placeholder="16:00"
                    {...register("opening_hours")}
                  />
                </S.InputGroup>
                <S.InputGroup>
                  <S.InputLabel>Horário Fechamento</S.InputLabel>
                  <S.TextInput
                    type="time"
                    placeholder="23:50"
                    {...register("closing_hours")}
                  />
                </S.InputGroup>
              </>
            )}
          </S.Row>
        </S.ContentBody>
        <S.ContentFooter>
          <S.CancelButton type="button" onClick={onClose}>
            Cancelar
          </S.CancelButton>
          <S.SubmitButton type="submit">Salvar</S.SubmitButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default CategoryEditor;
