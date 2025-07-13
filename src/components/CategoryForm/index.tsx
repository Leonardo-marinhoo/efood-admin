import React from "react";
import { S } from "./styles";
import { useState } from "react";
import { useTheme } from "styled-components";

const CATEGORY_ICONS = [
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.jpg",
  "6.png",
  "7.png",
  "8.png",
  "9.png",
  "10.png",
  "11.jpg",
  "12.png",
  "13.png",
];

const ICONS_PATH = "/src/assets/categories-icons/";

export interface CategoryFormProps {
  editingCategory: any; // tipar corretamente depois
  formData: {
    name: string;
    description: string;
    bannerFile: File | null;
    iconFile: File | null;
  };
  bannerPreview: string | null;
  iconPreview: string | null;
  error: string;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  onImageChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "bannerFile" | "iconFile"
  ) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const CategoryForm = ({
  editingCategory,
  formData,
  bannerPreview,
  iconPreview,
  error,
  onInputChange,
  onImageChange,
  onSubmit,
  onClose,
}: CategoryFormProps) => {
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const theme = useTheme();

  // Handler para selecionar um ícone pré-definido
  const handlePredefinedIconSelect = async (iconFileName: string) => {
    setSelectedIcon(iconFileName);
    // Buscar o arquivo da pasta de assets
    const response = await fetch(`${ICONS_PATH}${iconFileName}`);
    const blob = await response.blob();
    const file = new File([blob], iconFileName, { type: blob.type });
    // Simular o upload
    onImageChange(
      {
        target: { files: [file] },
      } as any,
      "iconFile"
    );
  };

  return (
    <S.Modal>
      <S.ModalContent>
        <S.ModalHeader>
          <S.ModalTitle>
            {editingCategory ? "Editar Categoria" : "Nova Categoria"}
          </S.ModalTitle>
          <S.CloseButton onClick={onClose}>×</S.CloseButton>
        </S.ModalHeader>

        <S.Form onSubmit={onSubmit}>
          <S.FormGroup>
            <S.Label htmlFor="name">Nome da Categoria</S.Label>
            <S.Input
              id="name"
              name="name"
              value={formData.name}
              onChange={onInputChange}
              placeholder="Digite o nome da categoria"
              required
            />
          </S.FormGroup>

          <S.FormGroup>
            <S.Label htmlFor="description">Descrição</S.Label>
            <S.TextArea
              id="description"
              name="description"
              value={formData.description}
              onChange={onInputChange}
              placeholder="Digite a descrição da categoria"
            />
          </S.FormGroup>

          {/* <S.FormGroup>
            <S.Label>Imagem Banner</S.Label>
            <S.ImageLabel>
              <S.ImageButton>
                Escolher Imagem Banner
                <S.ImageInput
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  onChange={(e) => onImageChange(e, "bannerFile")}
                />
              </S.ImageButton>
              {bannerPreview && (
                <S.ImagePreview>
                  <img src={bannerPreview} alt="Banner preview" />
                </S.ImagePreview>
              )}
            </S.ImageLabel>
          </S.FormGroup> */}

          <S.FormGroup>
            <S.Label>Ícone da Categoria</S.Label>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>
              Nossos Ícones
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 16,
              }}
            >
              {CATEGORY_ICONS.map((icon) => (
                <button
                  type="button"
                  key={icon}
                  style={{
                    border:
                      selectedIcon === icon
                        ? `2px solid ${theme.colors.primary}`
                        : "1px solid #ccc",
                    borderRadius: 8,
                    padding: 4,
                    background: "#fff",
                    cursor: "pointer",
                    outline: "none",
                    boxShadow:
                      selectedIcon === icon
                        ? `0 0 0 2px ${theme.colors.primary}33`
                        : undefined,
                  }}
                  onClick={() => handlePredefinedIconSelect(icon)}
                >
                  <img
                    src={ICONS_PATH + icon}
                    alt={icon}
                    style={{ width: 40, height: 40, objectFit: "contain" }}
                  />
                </button>
              ))}
            </div>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>
              Ou envie o seu
            </div>
            <S.ImageLabel>
              <S.ImageButton>
                Escolher Imagem Ícone
                <S.ImageInput
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  onChange={(e) => {
                    setSelectedIcon(null);
                    onImageChange(e, "iconFile");
                  }}
                />
              </S.ImageButton>
              {iconPreview && (
                <S.ImagePreview>
                  <img src={iconPreview} alt="Icon preview" />
                </S.ImagePreview>
              )}
            </S.ImageLabel>
          </S.FormGroup>

          {error && <S.ErrorMessage>{error}</S.ErrorMessage>}

          <S.Footer>
            <S.SubmitButton type="submit">
              {editingCategory ? "Salvar" : "Criar"}
            </S.SubmitButton>
          </S.Footer>
        </S.Form>
      </S.ModalContent>
    </S.Modal>
  );
};

export default CategoryForm;
