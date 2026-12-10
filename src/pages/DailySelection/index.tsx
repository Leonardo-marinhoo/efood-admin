import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Checkbox, Collapsible } from "radix-ui";
import {
  FiArrowLeft,
  FiCalendar,
  FiCheck,
  FiChevronDown,
  FiMinus,
  FiRotateCcw,
  FiSave,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  useGetDailyMenuSelectionQuery,
  useUpdateDailyMenuMutation,
  type DailyMenuItem,
} from "@/services/api/menuPlanningApi";
import "./styles.css";

type SelectionState = boolean | "indeterminate";
type Feedback = { kind: "success" | "error"; text: string } | null;

export default function DailySelectionPage() {
  const navigate = useNavigate();
  const { data, isLoading, isError, refetch } = useGetDailyMenuSelectionQuery();
  const [update, { isLoading: saving }] = useUpdateDailyMenuMutation();
  const [items, setItems] = useState<DailyMenuItem[]>([]);
  const [dirty, setDirty] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const menu = data?.daily_menu;
  const groups = useMemo(() => data?.selection_groups ?? [], [data?.selection_groups]);

  useEffect(() => {
    if (!menu) {
      setItems([]);
      setDirty(false);
      return;
    }

    const current = new Map(
      menu.items.map(item => [`${item.modifier_group_id}:${item.modifier_item_id}`, item]),
    );
    setItems(
      groups.flatMap((group, groupIndex) =>
        group.items.map((item, itemIndex) => {
          const existing = current.get(`${group.id}:${item.id}`);
          return existing
            ? { ...existing, item }
            : {
                id: -group.id * 100000 - item.id,
                modifier_group_id: group.id,
                modifier_item_id: item.id,
                available: false,
                sold_out: false,
                sort_order: groupIndex * 1000 + itemIndex,
                item,
                group: { id: group.id, name: group.name, role: group.role },
              };
        }),
      ),
    );
    setDirty(false);
  }, [groups, menu]);

  const selectionGroups = useMemo(
    () =>
      groups.map(group => ({
        ...group,
        items: items.filter(item => item.modifier_group_id === group.id),
      })),
    [groups, items],
  );
  const canClear = items.some(item => item.available || item.sold_out);

  const change = (updater: (item: DailyMenuItem) => DailyMenuItem) => {
    if (saving) return;
    setItems(current => current.map(updater));
    setDirty(true);
    setFeedback(null);
  };

  const clearAll = () => {
    if (!canClear || saving) return;
    change(item => ({ ...item, available: false, sold_out: false }));
  };

  const save = async () => {
    if (!menu || !dirty || saving) return;
    try {
      await update({
        id: menu.id,
        items: items.map(({ modifier_group_id, modifier_item_id, available }) => ({
          modifier_group_id,
          modifier_item_id,
          available,
          sold_out: false,
        })),
      }).unwrap();
      setDirty(false);
      setFeedback({ kind: "success", text: "Disponibilidade salva para hoje." });
    } catch {
      setFeedback({ kind: "error", text: "Não foi possível salvar. Tente novamente." });
    }
  };

  if (isLoading) {
    return <SelectionState mode="loading" title="Preparando o cardápio de hoje…" />;
  }

  if (isError) {
    return (
      <SelectionState
        mode="error"
        title="Não foi possível carregar o cardápio"
        text="Confira sua conexão e tente novamente."
        action="Tentar novamente"
        onAction={refetch}
      />
    );
  }

  if (!menu) {
    return (
      <SelectionState
        mode="empty"
        title="O cardápio de hoje ainda não está pronto"
        text="Tente carregar novamente."
        action="Carregar novamente"
        onAction={refetch}
      />
    );
  }

  return (
    <main className="daily-selection-theme min-h-svh bg-[var(--daily-canvas)] text-[var(--daily-ink)]">
      <div className="mx-auto w-full max-w-[1600px] !px-3 !pb-40 !pt-4 sm:!px-5 sm:!pt-6 lg:!px-8">
        <div className="!mb-3">
          <button
            type="button"
            onClick={() => navigate("/home")}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--daily-line)] bg-[var(--daily-surface)] !px-3 text-sm font-medium text-[var(--daily-ink)] transition-colors hover:bg-[var(--daily-neutral-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--daily-accent)] focus-visible:ring-offset-2"
          >
            <FiArrowLeft aria-hidden="true" className="size-4" />
            Voltar ao painel
          </button>
        </div>

        <section className="daily-service-banner !mb-5 sm:!mb-6" aria-labelledby="daily-page-title">
          <div className="daily-service-copy">
            <p className="daily-service-kicker">Cardápio do dia</p>
            <h1 id="daily-page-title">Selecione itens disponíveis.</h1>
          </div>
        </section>

        {selectionGroups.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--daily-line-strong)] bg-[var(--daily-surface)] !px-6 !py-14 text-center">
            <h2 className="text-lg font-semibold">Nenhuma opção para organizar hoje</h2>
            <p className="!mt-2 text-sm text-[var(--daily-muted)]">
              Quando houver itens disponíveis para este cardápio, eles aparecerão aqui.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 xl:grid-cols-3 xl:gap-4">
            {selectionGroups.map(group => {
              const groupSelected = group.items.filter(item => item.available && !item.sold_out).length;
              const categories = groupItemsByCategory(group.items);
              const showCategories = !(categories.length === 1 && categories[0].id === null);

              return (
                <section
                  key={group.id}
                  className="overflow-hidden rounded-xl border border-[var(--daily-line)] bg-[var(--daily-surface)]"
                  aria-labelledby={`daily-group-${group.id}`}
                >
                  <header className="flex min-h-[68px] items-center justify-between gap-3 border-b border-[var(--daily-line)] !px-3 !py-2.5 sm:!px-4">
                    <div className="min-w-0">
                      <h2 id={`daily-group-${group.id}`} className="break-words text-base !font-semibold !tracking-[-0.02em]">
                        {group.name}
                      </h2>
                      <p className="!mt-0 text-xs text-[var(--daily-muted)]">
                        {groupSelected} de {group.items.length} liberadas
                      </p>
                    </div>

                  </header>

                  <div className="flex flex-col gap-2 !p-2 sm:!p-2.5">
                    {!group.items.length ? (
                      <p className="rounded-xl bg-[var(--daily-canvas)] !px-4 !py-5 text-center text-sm text-[var(--daily-muted)]">
                        Nenhuma opção cadastrada neste grupo.
                      </p>
                    ) : showCategories ? (
                      categories.map((category, categoryIndex) => {
                        const categorySelected = category.items.filter(item => item.available && !item.sold_out).length;
                        return (
                          <Collapsible.Root
                            key={category.id ?? "uncategorized"}
                            defaultOpen={categoryIndex === 0}
                            className="border-b border-[var(--daily-line)] last:border-b-0"
                          >
                            <div className="flex min-h-11 items-center gap-2 !px-1 text-[var(--daily-category-ink)]">
                              <Collapsible.Trigger className="group flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--daily-accent)] focus-visible:ring-offset-2">
                                <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                                  {category.name}
                                </span>
                                <span className={`shrink-0 text-xs tabular-nums ${categorySelected ? "font-semibold text-[var(--daily-ink)]" : "text-[var(--daily-muted)]"}`}>
                                  {categorySelected}/{category.items.length} liberadas
                                </span>
                                <FiChevronDown aria-hidden="true" className="size-4 shrink-0 text-[var(--daily-muted)] transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
                              </Collapsible.Trigger>
                            </div>

                            <Collapsible.Content className="border-t border-[var(--daily-line)] !pt-1 transition-opacity motion-reduce:transition-none">
                              <div className="flex flex-col" role="group" aria-label={`Opções de ${category.name}`}>
                                {category.items.map(item => renderOption(item, change, saving))}
                              </div>
                            </Collapsible.Content>
                          </Collapsible.Root>
                        );
                      })
                    ) : (
                      <div className="flex flex-col" role="group" aria-label={`Opções de ${group.name}`}>
                        {group.items.map(item => renderOption(item, change, saving))}
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>

      <footer className="daily-floating-toolbar fixed z-30 rounded-2xl border border-[var(--daily-line)] bg-[var(--daily-surface)] shadow-[0_8px_32px_rgba(28,33,31,0.16)]">
        <div className="flex flex-col gap-2 !p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:!p-3.5">
          <p
            className={`text-sm !font-semibold ${feedback?.kind === "error" ? "text-red-800" : feedback?.kind === "success" ? "text-[var(--daily-success)]" : "text-[var(--daily-ink)]"}`}
            role={feedback?.kind === "error" ? "alert" : "status"}
            aria-live={feedback?.kind === "error" ? "assertive" : "polite"}
            aria-atomic="true"
          >
            {saving
              ? "Salvando…"
              : feedback?.kind === "error"
                ? feedback.text
                : dirty
                  ? "Alterações pendentes"
                  : feedback?.text ?? "Tudo salvo"}
          </p>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
            <button
              type="button"
              onClick={clearAll}
              disabled={!canClear || saving}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--daily-line)] bg-[var(--daily-surface)] !px-3 text-sm font-semibold text-[var(--daily-ink)] transition-colors hover:bg-[var(--daily-neutral-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--daily-accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <FiRotateCcw aria-hidden="true" className="size-4" />
              Limpar tudo
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!dirty || saving}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--daily-accent)] !px-5 text-sm !font-semibold text-white shadow-sm transition-colors hover:bg-[var(--daily-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--daily-accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[var(--daily-disabled)] disabled:text-[var(--daily-disabled-ink)] disabled:shadow-none"
            >
              <FiSave aria-hidden="true" className="size-4" />
              {saving ? "Salvando…" : "Salvar"}
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}

function renderOption(
  item: DailyMenuItem,
  change: (updater: (item: DailyMenuItem) => DailyMenuItem) => void,
  saving: boolean,
) {
  const checked = item.available && !item.sold_out;
  return (
    <SelectionCheckbox
      key={item.id}
      checked={checked}
      disabled={saving}
      ariaLabel={`${item.item.name}, ${checked ? "disponível" : "indisponível"} hoje`}
      onCheckedChange={nextChecked =>
        change(current =>
          current.id === item.id
            ? { ...current, available: nextChecked === true, sold_out: false }
            : current,
        )
      }
      variant="row"
      className={checked
        ? "border-[var(--daily-selected-line)] border-l-4 border-l-[var(--daily-accent)] bg-[var(--daily-selected-bg)]"
        : "border-transparent border-l-4 border-l-transparent bg-transparent hover:bg-[var(--daily-canvas)]"}
    >
      <span className="min-w-0 flex-1 break-words text-left text-sm font-medium leading-5 group-data-[state=checked]/select:font-semibold">
        {item.item.name}
      </span>
    </SelectionCheckbox>
  );
}

function SelectionCheckbox({
  checked,
  onCheckedChange,
  disabled = false,
  ariaLabel,
  variant = "compact",
  className = "",
  children,
}: {
  checked: SelectionState;
  onCheckedChange: (checked: SelectionState) => void;
  disabled?: boolean;
  ariaLabel: string;
  variant?: "compact" | "row";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Checkbox.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`group/select inline-flex items-center gap-2 rounded-lg text-left outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--daily-accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 motion-reduce:transition-none ${
        variant === "row"
          ? "min-h-11 w-full gap-2 border-0 border-b border-[var(--daily-line)] !px-2 !py-1 sm:!px-2.5"
          : "min-h-11 !px-1.5"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`grid shrink-0 place-items-center rounded-[5px] border transition-colors duration-150 group-data-[state=checked]/select:border-[var(--daily-accent)] group-data-[state=checked]/select:bg-[var(--daily-accent)] group-data-[state=indeterminate]/select:border-[var(--daily-accent)] group-data-[state=indeterminate]/select:bg-[var(--daily-accent)] group-data-[state=checked]/select:text-white group-data-[state=indeterminate]/select:text-white motion-reduce:transition-none ${
          variant === "row" ? "size-[18px]" : "size-4"
        }`}
      >
        <Checkbox.Indicator className="grid place-items-center">
          {checked === "indeterminate" ? <FiMinus className="size-3.5" /> : <FiCheck className="size-3.5" />}
        </Checkbox.Indicator>
      </span>
      {children}
    </Checkbox.Root>
  );
}

function groupItemsByCategory(items: DailyMenuItem[]) {
  const categories = new Map<
    string,
    { id: number | null; name: string; sortOrder: number; items: DailyMenuItem[] }
  >();
  items.forEach(item => {
    const category = item.item.category;
    const key = category ? String(category.id) : "uncategorized";
    const current =
      categories.get(key) ??
      {
        id: category?.id ?? null,
        name: category?.name ?? "Outros",
        sortOrder: category?.sort_order ?? Number.MAX_SAFE_INTEGER,
        items: [],
      };
    current.items.push(item);
    categories.set(key, current);
  });
  return [...categories.values()].sort(
    (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "pt-BR"),
  );
}

function SelectionState({
  mode,
  title,
  text,
  action,
  onAction,
}: {
  mode: "loading" | "error" | "empty";
  title: string;
  text?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="daily-selection-theme grid min-h-[55vh] place-items-center bg-[var(--daily-canvas)] !px-5 !py-12 text-[var(--daily-ink)]">
      <section
        className="w-full max-w-lg rounded-3xl border border-[var(--daily-line)] bg-[var(--daily-surface)] !px-6 !py-10 text-center shadow-[0_8px_24px_rgba(54,45,30,0.045)] sm:!px-10"
        aria-busy={mode === "loading"}
        role={mode === "error" ? "alert" : "status"}
      >
        <div className="mx-auto !mb-5 grid size-12 place-items-center rounded-2xl bg-[var(--daily-neutral-soft)] text-[var(--daily-neutral-accent)]">
          {mode === "loading" ? (
            <FiCalendar aria-hidden="true" className="size-5 animate-pulse motion-reduce:animate-none" />
          ) : (
            <FiCalendar aria-hidden="true" className="size-5" />
          )}
        </div>
        <h1 className="text-xl !font-semibold !tracking-[-0.03em] sm:text-2xl">{title}</h1>
        {text && <p className="!mt-2 text-sm leading-6 text-[var(--daily-muted)]">{text}</p>}
        {action && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="!mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--daily-accent)] !px-5 text-sm !font-semibold text-white transition-colors hover:bg-[var(--daily-accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--daily-accent)] focus-visible:ring-offset-2"
          >
            {action}
          </button>
        )}
      </section>
    </div>
  );
}
