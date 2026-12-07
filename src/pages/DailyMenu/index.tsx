import { useEffect, useMemo, useState } from "react";
import { FiCalendar, FiCheck, FiPlus, FiRefreshCw, FiSave, FiSliders } from "react-icons/fi";
import LayoutContainer from "@/layout/LayoutContainer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useGetComplementGroupsQuery } from "@/services/api/complementsApi";
import { useConfirmDailyMenuMutation, useCreateMenuProfileMutation, useCreateScheduleMutation, useGetDailyMenuQuery, useGetMenuProfilesQuery, useRestoreDailyMenuMutation, useUpdateDailyMenuMutation, type DailyMenuItem } from "@/services/api/menuPlanningApi";
import "./styles.css";

const days = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const roleNames: Record<string, string> = { base: "Bases", protein: "Proteínas", side: "Guarnições", addon: "Adicionais", choice: "Escolhas", other: "Complementos" };

export default function DailyMenuPage() {
  const { data: menu, isLoading, refetch } = useGetDailyMenuQuery();
  const { data: profiles = [] } = useGetMenuProfilesQuery();
  const { data: componentGroups = [] } = useGetComplementGroupsQuery();
  const [update, { isLoading: saving }] = useUpdateDailyMenuMutation();
  const [confirm, { isLoading: confirming }] = useConfirmDailyMenuMutation();
  const [restore, { isLoading: restoring }] = useRestoreDailyMenuMutation();
  const [createProfile, { isLoading: creatingProfile }] = useCreateMenuProfileMutation();
  const [createSchedule, { isLoading: scheduling }] = useCreateScheduleMutation();
  const [items, setItems] = useState<DailyMenuItem[]>([]);
  const [dirty, setDirty] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [schedule, setSchedule] = useState({ menu_profile_id: 0, weekday: 1, shift_name: "Almoço", starts_at: "10:30", ends_at: "15:00" });

  useEffect(() => { setItems(menu?.items ?? []); setDirty(false); }, [menu]);
  const grouped = useMemo(() => Object.values(items.reduce<Record<number, { id: number; name: string; role: string; items: DailyMenuItem[] }>>((all, item) => {
    all[item.modifier_group_id] ??= { id: item.modifier_group_id, name: item.group.name, role: item.group.role, items: [] };
    all[item.modifier_group_id].items.push(item); return all;
  }, {})), [items]);

  const mutateItems = (change: (item: DailyMenuItem) => DailyMenuItem) => { setItems(current => current.map(change)); setDirty(true); setMessage(""); };
  const save = async () => {
    if (!menu || !dirty) return;
    try { await update({ id: menu.id, items: items.map(({ modifier_group_id, modifier_item_id, available, sold_out }) => ({ modifier_group_id, modifier_item_id, available, sold_out })) }).unwrap(); setDirty(false); setMessage("Alterações salvas."); }
    catch { setMessage("Não foi possível salvar. Revise e tente novamente."); }
  };

  return <LayoutContainer><main className="daily-menu">
    <header className="daily-menu__hero"><div><span>Operação diária</span><h1>Cardápio do dia</h1><p>Controle o que aparece no cliente e no PDV sem alterar os produtos.</p></div>{menu && <div className={`daily-menu__status ${menu.status === "confirmed" ? "is-confirmed" : ""}`}><i /><div><small>{menu.status === "confirmed" ? "Turno confirmado" : "Revisão pendente"}</small><strong>{menu.shift_name} · {menu.starts_at.slice(0,5)}–{menu.ends_at.slice(0,5)}</strong></div></div>}</header>
    <Tabs defaultValue="today" className="daily-menu__tabs">
      <TabsList variant="line" className="daily-menu__tabs-list"><TabsTrigger value="today"><FiCalendar /> Hoje</TabsTrigger><TabsTrigger value="planning"><FiSliders /> Modelos e agenda</TabsTrigger></TabsList>
      <TabsContent value="today" className="daily-menu__tab-content">
        {isLoading ? <State title="Carregando o turno…" /> : !menu ? <State title="Nenhum menu ativo agora" text="Configure um modelo e uma agenda para este horário." /> : <>
          {menu.status !== "confirmed" && <section className="daily-menu__notice"><div><strong>O menu já está disponível</strong><p>Confirme após a equipe revisar bases, proteínas e guarnições.</p></div><button disabled={confirming} onClick={() => confirm(menu.id)}><FiCheck /> {confirming ? "Confirmando…" : "Confirmar turno"}</button></section>}
          <section className="daily-menu__summary"><div><small>Modelo aplicado</small><strong>{menu.profile?.name ?? "Menu personalizado"}</strong><span>{new Date(menu.service_date + "T12:00:00").toLocaleDateString("pt-BR", { dateStyle: "full" })}</span></div><button className="secondary" disabled={restoring} onClick={async () => { await restore(menu.id).unwrap(); await refetch(); }}><FiRefreshCw /> Restaurar modelo</button></section>
          <div className="daily-menu__groups">{grouped.map(group => {
            const available = group.items.filter(item => item.available && !item.sold_out).length;
            return <section key={group.id} className="daily-menu__group"><header><div><small>{roleNames[group.role]}</small><h2>{group.name}</h2></div><div><span>{available}/{group.items.length} disponíveis</span><button className="text" onClick={() => mutateItems(item => item.modifier_group_id === group.id ? { ...item, available: true, sold_out: false } : item)}>Liberar todos</button></div></header><div>{group.items.map(item => <article key={item.id} className={!item.available || item.sold_out ? "is-off" : ""}><div><strong>{item.item.name}</strong><small>{item.sold_out ? "Esgotado" : item.available ? "Disponível" : "Fora do menu"}</small></div><label><input type="checkbox" checked={item.available} onChange={event => mutateItems(current => current.id === item.id ? { ...current, available: event.target.checked, sold_out: event.target.checked ? current.sold_out : false } : current)} /><span>No menu</span></label><label><input type="checkbox" checked={item.sold_out} disabled={!item.available} onChange={event => mutateItems(current => current.id === item.id ? { ...current, sold_out: event.target.checked } : current)} /><span>Esgotado</span></label></article>)}</div></section>;
          })}</div>
          <footer className={`daily-menu__savebar ${dirty ? "is-visible" : ""}`}><div><strong>{dirty ? "Alterações não salvas" : message || "Cardápio atualizado"}</strong><span>{dirty ? "Salve para atualizar cliente e PDV." : "Tudo certo neste turno."}</span></div><button disabled={!dirty || saving} onClick={save}><FiSave /> {saving ? "Salvando…" : "Salvar cardápio"}</button></footer>
        </>}
      </TabsContent>
      <TabsContent value="planning" className="daily-menu__tab-content">
        <section className="daily-menu__planning-head"><div><small>Modelos reutilizáveis</small><h2>Menus cadastrados</h2><p>Monte uma vez e associe aos dias e turnos da semana.</p></div><button onClick={() => setProfileOpen(true)}><FiPlus /> Novo modelo</button></section>
        <div className="daily-menu__profiles">{profiles.map(profile => <article key={profile.id}><div><strong>{profile.name}</strong><span>{profile.items.length} opções estruturadas</span></div><div className="daily-menu__profile-groups">{Object.entries(profile.items.reduce<Record<string, number>>((counts, item) => ({ ...counts, [item.group.name]: (counts[item.group.name] ?? 0) + 1 }), {})).map(([name, count]) => <span key={name}>{name}: {count}</span>)}</div><footer>{profile.schedules.length ? profile.schedules.map(item => <small key={item.id}>{days[item.weekday]} · {item.shift_name} · {item.starts_at.slice(0,5)}–{item.ends_at.slice(0,5)}</small>) : <small>Sem agenda</small>}</footer></article>)}</div>
        <section className="daily-menu__schedule"><header><small>Agenda semanal</small><h2>Adicionar turno</h2><p>O modelo entra automaticamente no horário definido e pede confirmação operacional.</p></header><div className="daily-menu__schedule-form"><label>Modelo<select value={schedule.menu_profile_id} onChange={e => setSchedule({ ...schedule, menu_profile_id: Number(e.target.value) })}><option value={0}>Selecione</option>{profiles.map(profile => <option key={profile.id} value={profile.id}>{profile.name}</option>)}</select></label><label>Dia<select value={schedule.weekday} onChange={e => setSchedule({ ...schedule, weekday: Number(e.target.value) })}>{days.map((day,index) => <option value={index} key={day}>{day}</option>)}</select></label><label>Turno<input value={schedule.shift_name} onChange={e => setSchedule({ ...schedule, shift_name: e.target.value })} /></label><label>Início<input type="time" value={schedule.starts_at} onChange={e => setSchedule({ ...schedule, starts_at: e.target.value })} /></label><label>Fim<input type="time" value={schedule.ends_at} onChange={e => setSchedule({ ...schedule, ends_at: e.target.value })} /></label><button disabled={!schedule.menu_profile_id || scheduling} onClick={() => createSchedule(schedule)}>{scheduling ? "Salvando…" : "Adicionar"}</button></div></section>
      </TabsContent>
    </Tabs>
    <ProfileDialog open={profileOpen} onOpenChange={setProfileOpen} groups={componentGroups} busy={creatingProfile} onCreate={async (name, selected) => { await createProfile({ name, items: selected }).unwrap(); }} />
  </main></LayoutContainer>;
}

function State({ title, text }: { title: string; text?: string }) { return <section className="daily-menu__state"><FiCalendar /><h2>{title}</h2>{text && <p>{text}</p>}</section>; }

function ProfileDialog({ open, onOpenChange, groups, busy, onCreate }: { open: boolean; onOpenChange: (open: boolean) => void; groups: Array<{ id: number; name: string; role: string; items: Array<{ id: number; name: string }> }>; busy: boolean; onCreate: (name: string, items: Array<{ modifier_group_id: number; modifier_item_id: number }>) => Promise<void> }) {
  const [name, setName] = useState(""); const [selected, setSelected] = useState<string[]>([]); const eligible = groups.filter(group => ["base","protein","side"].includes(group.role));
  const submit = async () => { if (!name.trim() || !selected.length) return; await onCreate(name.trim(), selected.map(value => { const [modifier_group_id, modifier_item_id] = value.split(":").map(Number); return { modifier_group_id, modifier_item_id }; })); setName(""); setSelected([]); onOpenChange(false); };
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="max-w-3xl"><DialogHeader><DialogTitle>Novo modelo de menu</DialogTitle><DialogDescription>Selecione componentes já cadastrados. O cardápio diário será montado a partir deste modelo.</DialogDescription></DialogHeader><div className="daily-menu__dialog"><label>Nome do modelo<input value={name} onChange={e => setName(e.target.value)} placeholder="Ex.: Menu de quarta" /></label><div className="daily-menu__picker">{eligible.map(group => <fieldset key={group.id}><legend>{group.name}</legend>{group.items.map(item => { const key = `${group.id}:${item.id}`; return <label key={key}><input type="checkbox" checked={selected.includes(key)} onChange={e => setSelected(current => e.target.checked ? [...current,key] : current.filter(value => value !== key))} /> <span>{item.name}</span></label>; })}</fieldset>)}</div></div><DialogFooter><button className="daily-menu__cancel" onClick={() => onOpenChange(false)}>Cancelar</button><button className="daily-menu__dialog-save" disabled={busy || !name.trim() || !selected.length} onClick={submit}>{busy ? "Criando…" : "Criar modelo"}</button></DialogFooter></DialogContent></Dialog>;
}
