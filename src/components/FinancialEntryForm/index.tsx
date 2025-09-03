import React, { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";
import {
  MdAttachMoney,
  MdCreditCard,
  MdAccountBalance,
  MdQrCode,
  MdAccountBalanceWallet,
} from "react-icons/md";
import * as S from "./styles";
import type {
  FinancialEntry,
  FinancialCategory,
  CreateFinancialEntryRequest,
  UpdateFinancialEntryRequest,
  FinancialEntryType,
  PaymentMethod,
} from "@/types/financial";

type FinancialEntryFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (
    data: CreateFinancialEntryRequest | UpdateFinancialEntryRequest
  ) => void;
  categories: FinancialCategory[];
  entry?: FinancialEntry | null;
  isSubmitting?: boolean;
};

const FinancialEntryForm: React.FC<FinancialEntryFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  categories,
  entry,
  isSubmitting = false,
}) => {
  const [formData, setFormData] = useState({
    category_id: "",
    type: "expense" as FinancialEntryType,
    description: "",
    gross_amount: "",
    cost_amount: "",
    entry_date: new Date().toISOString().split("T")[0],
    payment_method: "pix" as PaymentMethod,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when modal opens/closes or entry changes
  useEffect(() => {
    if (isOpen) {
      if (entry) {
        setFormData({
          category_id: entry.category_id?.toString() || "",
          type: entry.type,
          description: entry.description,
          gross_amount: entry.gross_amount.toString(),
          cost_amount: entry.cost_amount?.toString() || "",
          entry_date: entry.entry_date,
          payment_method: entry.payment_method,
        });
      } else {
        setFormData({
          category_id: "",
          type: "expense",
          description: "",
          gross_amount: "",
          cost_amount: "",
          entry_date: new Date().toISOString().split("T")[0],
          payment_method: "pix",
        });
      }
      setErrors({});
    }
  }, [isOpen, entry]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.category_id) {
      newErrors.category_id = "Selecione uma categoria";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Descrição é obrigatória";
    }

    if (!formData.gross_amount || parseFloat(formData.gross_amount) <= 0) {
      newErrors.gross_amount = "Valor deve ser maior que zero";
    }

    if (formData.cost_amount && parseFloat(formData.cost_amount) < 0) {
      newErrors.cost_amount = "Custo não pode ser negativo";
    }

    if (!formData.entry_date) {
      newErrors.entry_date = "Data é obrigatória";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const submitData = {
      category_id: formData.category_id
        ? parseInt(formData.category_id)
        : undefined,
      type: formData.type,
      description: formData.description.trim(),
      gross_amount: parseFloat(formData.gross_amount),
      cost_amount: formData.cost_amount
        ? parseFloat(formData.cost_amount)
        : undefined,
      entry_date: formData.entry_date,
      payment_method: formData.payment_method,
    };

    onSubmit(submitData);
  };

  const handleClose = () => {
    setFormData({
      category_id: "",
      type: "expense",
      description: "",
      gross_amount: "",
      cost_amount: "",
      entry_date: new Date().toISOString().split("T")[0],
      payment_method: "pix",
    });
    setErrors({});
    onClose();
  };

  const filteredCategories = categories.filter((cat) => {
    if (formData.type === "income") {
      return cat.dre_group === "Receita Bruta";
    } else {
      return cat.dre_group !== "Receita Bruta";
    }
  });

  if (!isOpen) return null;

  return (
    <S.Modal>
      <S.Content>
        <S.ContentHeader>
          <span>
            {entry ? "Editar Entrada Financeira" : "Nova Entrada Financeira"}
          </span>
          <IoClose onClick={handleClose} style={{ cursor: "pointer" }} />
        </S.ContentHeader>

        <S.ContentBody>
          <form onSubmit={handleSubmit}>
            {/* Tipo de Entrada */}
            <S.Section>
              <S.SectionTitle>Tipo de Entrada</S.SectionTitle>
              <S.TypeOptions>
                <S.TypeOption
                  $isSelected={formData.type === "expense"}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      type: "expense",
                      category_id: "",
                    }))
                  }
                >
                  <span>Despesa</span>
                </S.TypeOption>
                <S.TypeOption
                  $isSelected={formData.type === "income"}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      type: "income",
                      category_id: "",
                    }))
                  }
                >
                  <span>Receita</span>
                </S.TypeOption>
              </S.TypeOptions>
            </S.Section>

            {/* Categoria */}
            <S.Section>
              <S.SectionTitle>Categoria</S.SectionTitle>
              <S.Select
                value={formData.category_id}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    category_id: e.target.value,
                  }))
                }
                $hasError={!!errors.category_id}
              >
                <option value="">Selecione uma categoria</option>
                {filteredCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.dre_group})
                  </option>
                ))}
              </S.Select>
              {errors.category_id && (
                <S.ErrorMessage>{errors.category_id}</S.ErrorMessage>
              )}
            </S.Section>

            {/* Descrição */}
            <S.Section>
              <S.SectionTitle>Descrição</S.SectionTitle>
              <S.TextArea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Ex: Pagamento do aluguel - Setembro 2025"
                $hasError={!!errors.description}
                rows={3}
              />
              {errors.description && (
                <S.ErrorMessage>{errors.description}</S.ErrorMessage>
              )}
            </S.Section>

            {/* Valores */}
            <S.Section>
              <S.SectionTitle>Valores</S.SectionTitle>
              <S.ValueRow>
                <S.ValueField>
                  <S.Label>Valor Bruto (R$)</S.Label>
                  <S.Input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.gross_amount}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        gross_amount: e.target.value,
                      }))
                    }
                    placeholder="0.00"
                    $hasError={!!errors.gross_amount}
                  />
                  {errors.gross_amount && (
                    <S.ErrorMessage>{errors.gross_amount}</S.ErrorMessage>
                  )}
                </S.ValueField>

                <S.ValueField>
                  <S.Label>Custo (R$) - Opcional</S.Label>
                  <S.Input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.cost_amount}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        cost_amount: e.target.value,
                      }))
                    }
                    placeholder="0.00"
                    $hasError={!!errors.cost_amount}
                  />
                  {errors.cost_amount && (
                    <S.ErrorMessage>{errors.cost_amount}</S.ErrorMessage>
                  )}
                </S.ValueField>
              </S.ValueRow>
            </S.Section>

            {/* Data */}
            <S.Section>
              <S.SectionTitle>Data da Entrada</S.SectionTitle>
              <S.Input
                type="date"
                value={formData.entry_date}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    entry_date: e.target.value,
                  }))
                }
                $hasError={!!errors.entry_date}
              />
              {errors.entry_date && (
                <S.ErrorMessage>{errors.entry_date}</S.ErrorMessage>
              )}
            </S.Section>

            {/* Método de Pagamento */}
            <S.Section>
              <S.SectionTitle>Método de Pagamento</S.SectionTitle>
              <S.PaymentMethodOptions>
                <S.PaymentMethodOption
                  $isSelected={formData.payment_method === "pix"}
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, payment_method: "pix" }))
                  }
                >
                  <MdQrCode size={20} />
                  <span>PIX</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={formData.payment_method === "credit"}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      payment_method: "credit",
                    }))
                  }
                >
                  <MdCreditCard size={20} />
                  <span>Crédito</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={formData.payment_method === "debit"}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      payment_method: "debit",
                    }))
                  }
                >
                  <MdAccountBalance size={20} />
                  <span>Débito</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={formData.payment_method === "cash"}
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, payment_method: "cash" }))
                  }
                >
                  <MdAttachMoney size={20} />
                  <span>Dinheiro</span>
                </S.PaymentMethodOption>
                <S.PaymentMethodOption
                  $isSelected={formData.payment_method === "transfer"}
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      payment_method: "transfer",
                    }))
                  }
                >
                  <MdAccountBalanceWallet size={20} />
                  <span>Transferência</span>
                </S.PaymentMethodOption>
              </S.PaymentMethodOptions>
            </S.Section>
          </form>
        </S.ContentBody>

        <S.ContentFooter>
          <S.CancelButton onClick={handleClose}>Cancelar</S.CancelButton>
          <S.ConfirmButton onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Salvando..." : entry ? "Atualizar" : "Criar"}
          </S.ConfirmButton>
        </S.ContentFooter>
      </S.Content>
    </S.Modal>
  );
};

export default FinancialEntryForm;
