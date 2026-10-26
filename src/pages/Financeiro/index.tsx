import React, { useState, useMemo } from "react";
import {
  MdAdd,
  MdEdit,
  MdDelete,
  MdFilterList,
  MdSearch,
} from "react-icons/md";
import * as S from "./styles";
import LayoutContainer from "@/layout/LayoutContainer";
import { Container } from "@/styles/globalStyles";
import FinancialEntryForm from "@/components/FinancialEntryForm";
import {
  useGetFinancialCategoriesQuery,
  useGetFinancialEntriesQuery,
  useCreateFinancialEntryMutation,
  useUpdateFinancialEntryMutation,
  useDeleteFinancialEntryMutation,
} from "@/services/api/financialApi";
import type {
  FinancialEntry,
  CreateFinancialEntryRequest,
  UpdateFinancialEntryRequest,
  FinancialEntryType,
  DREGroup,
  PaymentMethod,
  FinancialEntryFilters,
} from "@/types/financial";
import Swal from "sweetalert2";

const Financeiro: React.FC = () => {
  // Estados
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<FinancialEntry | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filters, setFilters] = useState<FinancialEntryFilters>({
    type: undefined,
    category_id: undefined,
    dre_group: undefined,
    start_date: "",
    end_date: "",
    payment_method: undefined,
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Queries
  const { data: categories = [], isLoading: categoriesLoading } =
    useGetFinancialCategoriesQuery();
  const {
    data: entriesResponse,
    isLoading: entriesLoading,
    refetch,
  } = useGetFinancialEntriesQuery(filters);

  // Extrair os dados da resposta paginada
  const entries = entriesResponse?.data || [];

  // Mutations
  const [createEntry] = useCreateFinancialEntryMutation();
  const [updateEntry] = useUpdateFinancialEntryMutation();
  const [deleteEntry] = useDeleteFinancialEntryMutation();

  // Filtrar entradas por termo de busca
  const filteredEntries = useMemo(() => {
    const entriesArray = Array.isArray(entries) ? entries : [];
    if (!searchTerm) return entriesArray;

    return entriesArray.filter(
      (entry) =>
        entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [entries, searchTerm]);

  // Calcular totais
  const totals = useMemo(() => {
    const income = filteredEntries
      .filter((entry) => entry.type === "income")
      .reduce((sum, entry) => sum + parseFloat(String(entry.gross_amount)), 0);

    const expense = filteredEntries
      .filter((entry) => entry.type === "expense")
      .reduce((sum, entry) => sum + parseFloat(String(entry.gross_amount)), 0);

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [filteredEntries]);

  // Handlers
  const handleCreateEntry = () => {
    setSelectedEntry(null);
    setIsFormOpen(true);
  };

  const handleEditEntry = (entry: FinancialEntry) => {
    setSelectedEntry(entry);
    setIsFormOpen(true);
  };

  const handleDeleteEntry = async (entry: FinancialEntry) => {
    const result = await Swal.fire({
      title: "Confirmar exclusão",
      text: `Tem certeza que deseja excluir a entrada "${entry.description}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ff3737",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteEntry({ id: entry.id }).unwrap();
        Swal.fire({
          icon: "success",
          title: "Entrada excluída com sucesso!",
          showConfirmButton: false,
          timer: 1500,
        });
        refetch();
      } catch (error) {
        console.error("Erro ao excluir entrada:", error);
        Swal.fire({
          icon: "error",
          title: "Erro ao excluir entrada",
          text: "Esta entrada pode estar vinculada a um pedido e não pode ser excluída.",
        });
      }
    }
  };

  const handleSubmitForm = async (
    data: CreateFinancialEntryRequest | UpdateFinancialEntryRequest
  ) => {
    setIsSubmitting(true);

    try {
      if (selectedEntry) {
        await updateEntry({ id: selectedEntry.id, data }).unwrap();
        Swal.fire({
          icon: "success",
          title: "Entrada atualizada com sucesso!",
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        // Validar se todos os campos obrigatórios estão presentes
        if (
          !data.type ||
          !data.description ||
          !data.gross_amount ||
          !data.entry_date ||
          !data.payment_method
        ) {
          throw new Error("Campos obrigatórios não preenchidos");
        }

        const createData: CreateFinancialEntryRequest = {
          type: data.type,
          description: data.description,
          gross_amount: data.gross_amount,
          entry_date: data.entry_date,
          payment_method: data.payment_method,
          category_id: data.category_id,
          cost_amount: data.cost_amount,
          origin: data.origin,
        };

        await createEntry(createData).unwrap();
        Swal.fire({
          icon: "success",
          title: "Entrada criada com sucesso!",
          showConfirmButton: false,
          timer: 1500,
        });
      }

      setIsFormOpen(false);
      setSelectedEntry(null);
      refetch();
    } catch (error) {
      console.error("Erro ao salvar entrada:", error);
      Swal.fire({
        icon: "error",
        title: "Erro ao salvar entrada",
        text: "Tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedEntry(null);
  };

  const formatCurrency = (value: string | number) => {
    const numValue = typeof value === "string" ? parseFloat(value) : value;
    return numValue.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  const getPaymentMethodLabel = (method: PaymentMethod) => {
    const labels = {
      pix: "PIX",
      credit: "Crédito",
      debit: "Débito",
      cash: "Dinheiro",
      transfer: "Transferência",
    };
    return labels[method];
  };

  if (categoriesLoading || entriesLoading) {
    return (
      <LayoutContainer>
        <Container>
          <S.LoadingContainer>
            <S.LoadingText>Carregando dados financeiros...</S.LoadingText>
          </S.LoadingContainer>
        </Container>
      </LayoutContainer>
    );
  }

  return (
    <LayoutContainer>
      <S.PageContainer>
        <S.ResponsiveHeader>
          <S.Title>Financeiro</S.Title>
          <S.AddButton onClick={handleCreateEntry}>
            <MdAdd size={20} />
            Nova Entrada
          </S.AddButton>
        </S.ResponsiveHeader>

        {/* Resumo Financeiro */}
        <S.ResponsiveSummaryCards>
          <S.SummaryCard $type="income">
            <S.SummaryCardTitle>Receitas</S.SummaryCardTitle>
            <S.SummaryCardValue $tone="income">
              {formatCurrency(totals.income)}
            </S.SummaryCardValue>
          </S.SummaryCard>
          <S.SummaryCard $type="expense">
            <S.SummaryCardTitle>Despesas</S.SummaryCardTitle>
            <S.SummaryCardValue $tone="expense">
              {formatCurrency(totals.expense)}
            </S.SummaryCardValue>
          </S.SummaryCard>
          <S.SummaryCard $type="balance">
            <S.SummaryCardTitle>Saldo</S.SummaryCardTitle>
            <S.SummaryCardValue $tone="balance" $isNegative={totals.balance < 0}>
              {formatCurrency(totals.balance)}
            </S.SummaryCardValue>
          </S.SummaryCard>
        </S.ResponsiveSummaryCards>

        {/* Filtros */}
        <S.FiltersContainer>
          <S.SearchContainer>
            <MdSearch size={20} />
            <S.SearchInput
              type="text"
              placeholder="Buscar por descrição ou categoria..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </S.SearchContainer>

          <S.ResponsiveFilterRow>
            <S.FilterSelect
              value={filters.type || ""}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFilters((prev) => ({
                  ...prev,
                  type: (e.target.value as FinancialEntryType) || undefined,
                }))
              }
            >
              <option value="">Todos os tipos</option>
              <option value="income">Receitas</option>
              <option value="expense">Despesas</option>
            </S.FilterSelect>

            <S.FilterSelect
              value={filters.dre_group || ""}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFilters((prev) => ({
                  ...prev,
                  dre_group: (e.target.value as DREGroup) || undefined,
                }))
              }
            >
              <option value="">Todos os grupos DRE</option>
              <option value="Receita Bruta">Receita Bruta</option>
              <option value="Deduções">Deduções</option>
              <option value="CPV">CPV</option>
              <option value="Despesa Operacional">Despesa Operacional</option>
              <option value="Despesa Financeira">Despesa Financeira</option>
            </S.FilterSelect>

            <S.FilterSelect
              value={filters.payment_method || ""}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFilters((prev) => ({
                  ...prev,
                  payment_method:
                    (e.target.value as PaymentMethod) || undefined,
                }))
              }
            >
              <option value="">Todos os métodos</option>
              <option value="pix">PIX</option>
              <option value="credit">Crédito</option>
              <option value="debit">Débito</option>
              <option value="cash">Dinheiro</option>
              <option value="transfer">Transferência</option>
            </S.FilterSelect>

            <S.DateInput
              type="date"
              value={filters.start_date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFilters((prev) => ({ ...prev, start_date: e.target.value }))
              }
              placeholder="Data inicial"
            />

            <S.DateInput
              type="date"
              value={filters.end_date}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFilters((prev) => ({ ...prev, end_date: e.target.value }))
              }
              placeholder="Data final"
            />

            <S.ClearFiltersButton
              onClick={() =>
                setFilters({
                  type: undefined,
                  category_id: undefined,
                  dre_group: undefined,
                  start_date: "",
                  end_date: "",
                  payment_method: undefined,
                })
              }
            >
              <MdFilterList size={16} />
              Limpar
            </S.ClearFiltersButton>
          </S.ResponsiveFilterRow>
        </S.FiltersContainer>

        {/* Lista de Entradas */}
        <S.EntriesContainer>
          {filteredEntries.length === 0 ? (
            <S.EmptyState>
              <S.EmptyStateText>
                Nenhuma entrada financeira encontrada
              </S.EmptyStateText>
              <S.EmptyStateSubtext>
                {searchTerm || Object.values(filters).some((f) => f)
                  ? "Tente ajustar os filtros ou termo de busca"
                  : "Clique em 'Nova Entrada' para começar"}
              </S.EmptyStateSubtext>
            </S.EmptyState>
          ) : (
            <S.EntriesList>
              {filteredEntries.map((entry) => (
                <S.EntryCard key={entry.id} $type={entry.type}>
                  <S.EntryHeader>
                    <S.EntryType $type={entry.type}>
                      {entry.type === "income" ? "Receita" : "Despesa"}
                    </S.EntryType>
                    <S.EntryActions>
                      <S.ActionButton onClick={() => handleEditEntry(entry)}>
                        <MdEdit size={16} />
                      </S.ActionButton>
                      <S.ActionButton
                        onClick={() => handleDeleteEntry(entry)}
                        $isDelete
                      >
                        <MdDelete size={16} />
                      </S.ActionButton>
                    </S.EntryActions>
                  </S.EntryHeader>

                  <S.EntryContent>
                    <S.EntryDescription>{entry.description}</S.EntryDescription>
                    <S.EntryCategory>
                      {entry.category?.name || "Sem categoria"}
                      {entry.category?.dre_group &&
                        ` (${entry.category.dre_group})`}
                    </S.EntryCategory>
                    <S.EntryDetails>
                      <S.EntryDetail>
                        <strong>Valor:</strong>{" "}
                        {formatCurrency(entry.gross_amount)}
                      </S.EntryDetail>
                      {entry.cost_amount && (
                        <S.EntryDetail>
                          <strong>Custo:</strong>{" "}
                          {formatCurrency(entry.cost_amount)}
                        </S.EntryDetail>
                      )}
                      <S.EntryDetail>
                        <strong>Método:</strong>{" "}
                        {getPaymentMethodLabel(entry.payment_method)}
                      </S.EntryDetail>
                      <S.EntryDetail>
                        <strong>Data:</strong> {formatDate(entry.entry_date)}
                      </S.EntryDetail>
                    </S.EntryDetails>
                  </S.EntryContent>
                </S.EntryCard>
              ))}
            </S.EntriesList>
          )}
        </S.EntriesContainer>

        {/* Modal de Formulário */}
        <FinancialEntryForm
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          onSubmit={handleSubmitForm}
          categories={categories}
          entry={selectedEntry}
          isSubmitting={isSubmitting}
        />
      </S.PageContainer>
    </LayoutContainer>
  );
};

export default Financeiro;
