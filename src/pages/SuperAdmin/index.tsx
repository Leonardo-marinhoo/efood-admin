import { useEffect, useMemo, useState } from "react";
import { MdAdd, MdBusiness, MdCheckCircle, MdChevronRight, MdErrorOutline, MdLanguage, MdLogout, MdPeople, MdSearch, MdSettings } from "react-icons/md";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import {
  useCreatePlatformTenantMutation,
  useCreatePlatformUserMutation,
  useGetPlatformDashboardQuery,
  useGetPlatformUsersQuery,
  useLazyCheckPlatformSubdomainQuery,
  useUpdatePlatformTenantMutation,
  useUpdatePlatformUserMutation,
  type PlatformRole,
  type PlatformTenant,
  type SubdomainAvailability,
} from "@/services/api/platformApi";
import "./styles.css";

const roleLabels: Record<PlatformRole, string> = { owner: "Proprietário", kitchen: "Cozinha", delivery: "Entrega" };
const normalizeSubdomain = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "").slice(0, 63);

function useSubdomainAvailability(value: string, ignoreTenantId?: number) {
  const normalized = normalizeSubdomain(value);
  const [trigger, result] = useLazyCheckPlatformSubdomainQuery();

  useEffect(() => {
    if (!normalized) return;
    const timer = window.setTimeout(() => void trigger({ subdomain: normalized, ignoreTenantId }, false), 450);
    return () => window.clearTimeout(timer);
  }, [ignoreTenantId, normalized, trigger]);

  const availability = result.data?.subdomain === normalized ? result.data : undefined;
  const verify = () => trigger({ subdomain: normalized, ignoreTenantId }, false).unwrap();

  return { availability, isChecking: result.isFetching, verify };
}

export default function SuperAdmin() {
  const { user, signOut } = useAuth();
  const { data, isLoading, isError, refetch } = useGetPlatformDashboardQuery();
  const [updateTenant, { isLoading: updatingTenant }] = useUpdatePlatformTenantMutation();
  const [updateUser] = useUpdatePlatformUserMutation();
  const [selectedId, setSelectedId] = useState<number>();
  const [search, setSearch] = useState("");
  const [tenantDialog, setTenantDialog] = useState(false);
  const [userDialog, setUserDialog] = useState(false);
  const [error, setError] = useState("");
  const [subdomainDraft, setSubdomainDraft] = useState("");
  const tenants = data?.tenants ?? [];
  const selected = tenants.find(tenant => tenant.id === selectedId);
  const baseDomain = data?.tenant_base_domain ?? "cardapiobr.app";
  const { data: tenantUsers = [], isLoading: loadingUsers } = useGetPlatformUsersQuery(selectedId ?? 0, { skip: !selectedId });
  const subdomainState = useSubdomainAvailability(subdomainDraft, selected?.id);

  useEffect(() => { if (!selectedId && tenants[0]) setSelectedId(tenants[0].id); }, [selectedId, tenants]);
  useEffect(() => { setSubdomainDraft(selected?.subdomain ?? ""); }, [selected?.id, selected?.subdomain]);

  const visible = useMemo(() => {
    const value = search.trim().toLocaleLowerCase("pt-BR");
    return tenants.filter(tenant => !value || tenant.name.toLocaleLowerCase("pt-BR").includes(value) || tenant.slug.includes(value) || tenant.subdomain?.includes(value) || tenant.owner?.email.toLocaleLowerCase("pt-BR").includes(value));
  }, [tenants, search]);

  const changeStatus = async (tenant: PlatformTenant, status: PlatformTenant["status"]) => {
    setError("");
    try { await updateTenant({ id: tenant.id, status }).unwrap(); } catch { setError("Não foi possível alterar o status do estabelecimento."); }
  };

  const saveSubdomain = async () => {
    if (!selected) return;
    setError("");
    try {
      const check = await subdomainState.verify();
      if (!check.available) return setError(check.message);
      await updateTenant({ id: selected.id, subdomain: check.subdomain }).unwrap();
    } catch { setError("Não foi possível atualizar o endereço do cardápio."); }
  };

  const toggleUser = async (id: number, active: boolean) => {
    if (!selectedId) return;
    setError("");
    try { await updateUser({ tenantId: selectedId, userId: id, active }).unwrap(); } catch { setError("Não foi possível atualizar o usuário."); }
  };

  return <div className="platform-shell">
    <aside className="platform-shell__sidebar">
      <div className="platform-shell__brand"><span>CBR</span><div><strong>Cardápio BR</strong><small>Plataforma</small></div></div>
      <nav><button type="button" className="is-active"><MdBusiness /><span>Estabelecimentos</span></button><button type="button" disabled><MdSettings /><span>Configurações</span></button></nav>
      <div className="platform-shell__profile"><div><span>{user?.name.slice(0,1).toUpperCase()}</span><div><strong>{user?.name}</strong><small>Super administrador</small></div></div><button type="button" onClick={signOut} aria-label="Sair"><MdLogout /></button></div>
    </aside>
    <main className="platform-shell__main">
      <header className="platform-shell__topbar"><div><small>Administração da plataforma</small><strong>Estabelecimentos</strong></div><button type="button" className="platform-shell__primary" onClick={() => setTenantDialog(true)}><MdAdd /> Novo estabelecimento</button></header>
      <div className="platform-shell__content">
        <section className="platform-shell__metrics"><div><span>Estabelecimentos</span><strong>{data?.summary.tenants ?? 0}</strong></div><div><span>Operando</span><strong>{data?.summary.online ?? 0}</strong></div><div><span>Usuários cadastrados</span><strong>{data?.summary.users ?? 0}</strong></div></section>
        {error && <p className="platform-shell__error" role="alert">{error}</p>}
        <div className="platform-shell__workspace">
          <section className="platform-shell__tenants">
            <header><div><h1>Todos os estabelecimentos</h1><p>Crie tenants e acompanhe o acesso de cada operação.</p></div><label><MdSearch /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar nome, subdomínio ou proprietário" /></label></header>
            {isLoading ? <TenantSkeleton /> : isError ? <div className="platform-shell__state"><strong>Não foi possível carregar os tenants.</strong><button type="button" onClick={() => void refetch()}>Tentar novamente</button></div> : visible.length ? <div className="platform-shell__tenant-list">{visible.map(tenant => <button type="button" key={tenant.id} className={selectedId === tenant.id ? "is-selected" : ""} onClick={() => setSelectedId(tenant.id)}><span className="platform-shell__tenant-mark">{tenant.name.slice(0,2).toUpperCase()}</span><span className="platform-shell__tenant-copy"><strong>{tenant.name}</strong><small>{tenant.subdomain ? `${tenant.subdomain}.${baseDomain}` : `/${tenant.slug}`} · {tenant.owner?.email ?? "Sem proprietário"}</small></span><span className={`platform-shell__status is-${tenant.status}`}>{tenant.status === "online" ? "Online" : tenant.status === "offline" ? "Pausado" : "Suspenso"}</span><span className="platform-shell__tenant-count"><MdPeople /> {tenant.users_count}</span><MdChevronRight /></button>)}</div> : <div className="platform-shell__state"><MdBusiness /><strong>Nenhum estabelecimento encontrado</strong><span>Crie o primeiro tenant ou altere a busca.</span></div>}
          </section>
          <aside className="platform-shell__detail">{selected ? <>
            <header><div className="platform-shell__detail-mark">{selected.name.slice(0,2).toUpperCase()}</div><div><small>Tenant #{selected.id}</small><h2>{selected.name}</h2><p>/{selected.slug}</p></div></header>
            <div className="platform-shell__detail-stats"><div><span>Produtos</span><strong>{selected.products_count}</strong></div><div><span>Pedidos</span><strong>{selected.orders_count}</strong></div><div><span>Usuários</span><strong>{selected.users_count}</strong></div></div>
            <section className="platform-shell__subdomain-editor">
              <div><MdLanguage /><span><strong>Endereço do cardápio</strong><small>Subdomínio público e exclusivo</small></span></div>
              <SubdomainInput value={subdomainDraft} baseDomain={baseDomain} onChange={setSubdomainDraft} availability={subdomainState.availability} isChecking={subdomainState.isChecking} />
              <button type="button" className="platform-shell__secondary" disabled={updatingTenant || !subdomainDraft || subdomainDraft === selected.subdomain || !subdomainState.availability?.available} onClick={() => void saveSubdomain()}>{updatingTenant ? "Salvando…" : "Salvar endereço"}</button>
            </section>
            <label className="platform-shell__status-control">Status da operação<select value={selected.status} disabled={updatingTenant} onChange={event => void changeStatus(selected, event.target.value as PlatformTenant["status"])}><option value="online">Online</option><option value="offline">Pausado</option><option value="suspended">Suspenso</option></select></label>
            <section className="platform-shell__users"><header><div><strong>Usuários</strong><span>Acessos deste tenant</span></div><button type="button" onClick={() => setUserDialog(true)}><MdAdd /> Adicionar</button></header>{loadingUsers ? <span className="platform-shell__loading-line" /> : tenantUsers.map(member => <article key={member.id}><span>{member.name.slice(0,1).toUpperCase()}</span><div><strong>{member.name}</strong><small>{member.email} · {roleLabels[member.role.name]}</small></div><button type="button" className={member.active ? "is-active" : ""} onClick={() => void toggleUser(member.id, !member.active)}>{member.active ? "Ativo" : "Inativo"}</button></article>)}</section>
          </> : <div className="platform-shell__state"><strong>Selecione um estabelecimento</strong></div>}</aside>
        </div>
      </div>
    </main>
    <TenantDialog open={tenantDialog} baseDomain={baseDomain} onOpenChange={setTenantDialog} onCreated={tenant => setSelectedId(tenant.id)} />
    {selected && <UserDialog open={userDialog} tenant={selected} onOpenChange={setUserDialog} />}
  </div>;
}

function SubdomainInput({ value, baseDomain, onChange, availability, isChecking }: { value: string; baseDomain: string; onChange: (value: string) => void; availability?: SubdomainAvailability; isChecking: boolean }) {
  return <div className="platform-shell__subdomain-field">
    <div><input value={value} onChange={event => onChange(normalizeSubdomain(event.target.value))} placeholder="restaurante-central" aria-label="Subdomínio" /><span>.{baseDomain}</span></div>
    <p className={availability?.available ? "is-available" : availability ? "is-unavailable" : ""}>{isChecking ? <><span className="platform-shell__mini-loader" /> Verificando disponibilidade…</> : availability?.available ? <><MdCheckCircle /> {availability.message}</> : availability ? <><MdErrorOutline /> {availability.message}</> : "Use letras, números e hífens."}</p>
  </div>;
}

function TenantDialog({ open, baseDomain, onOpenChange, onCreated }: { open: boolean; baseDomain: string; onOpenChange: (open: boolean) => void; onCreated: (tenant: PlatformTenant) => void }) {
  const [create, { isLoading }] = useCreatePlatformTenantMutation();
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name:"", slug:"", subdomain:"", legal_name:"", document:"", email:"", phone:"", owner_name:"", owner_email:"", owner_password:"" });
  const [slugTouched, setSlugTouched] = useState(false);
  const [subdomainTouched, setSubdomainTouched] = useState(false);
  const subdomainState = useSubdomainAvailability(form.subdomain);

  useEffect(() => { if (open) { setForm({ name:"", slug:"", subdomain:"", legal_name:"", document:"", email:"", phone:"", owner_name:"", owner_email:"", owner_password:"" }); setSlugTouched(false); setSubdomainTouched(false); setError(""); } }, [open]);
  const set = (key: keyof typeof form, value: string) => setForm(current => ({ ...current, [key]: value }));
  const setName = (name: string) => setForm(current => { const generated = normalizeSubdomain(name); return { ...current, name, slug: slugTouched ? current.slug : generated, subdomain: subdomainTouched ? current.subdomain : generated }; });

  const submit = async () => {
    const missing = [
      !form.name.trim() && "nome do estabelecimento",
      !form.slug.trim() && "identificador interno",
      !form.subdomain.trim() && "endereço do cardápio",
      !form.owner_name.trim() && "nome do proprietário",
      !form.owner_email.trim() && "e-mail do proprietário",
    ].filter(Boolean);
    if (missing.length) return setError(`Preencha: ${missing.join(", ")}.`);
    if (form.owner_password.length < 8) return setError("A senha temporária precisa ter pelo menos 8 caracteres.");
    try {
      const check = await subdomainState.verify();
      if (!check.available) return setError(check.message);
      const tenant = await create({ ...form, subdomain: check.subdomain }).unwrap();
      onCreated(tenant);
      onOpenChange(false);
    } catch { setError("Não foi possível criar. Verifique o endereço e o e-mail informado."); }
  };

  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="platform-shell__dialog"><DialogHeader><DialogTitle>Novo estabelecimento</DialogTitle><DialogDescription>Cria o tenant, o endereço público e o proprietário inicial.</DialogDescription></DialogHeader><div className="platform-shell__form"><div className="platform-shell__form-grid"><label>Nome<input value={form.name} onChange={event => setName(event.target.value)} placeholder="Restaurante Central" /></label><label>Identificador interno<input value={form.slug} onChange={event => { setSlugTouched(true); set("slug", normalizeSubdomain(event.target.value)); }} placeholder="restaurante-central" /></label><label className="platform-shell__form-wide">Endereço do cardápio<SubdomainInput value={form.subdomain} baseDomain={baseDomain} onChange={value => { setSubdomainTouched(true); set("subdomain", value); }} availability={subdomainState.availability} isChecking={subdomainState.isChecking} /></label><label>Razão social <small>opcional</small><input value={form.legal_name} onChange={event => set("legal_name",event.target.value)} /></label><label>Documento <small>opcional</small><input value={form.document} onChange={event => set("document",event.target.value)} /></label><label>E-mail comercial <small>opcional</small><input type="email" value={form.email} onChange={event => set("email",event.target.value)} /></label><label>Telefone <small>opcional</small><input value={form.phone} onChange={event => set("phone",event.target.value)} /></label></div><div className="platform-shell__form-section"><strong>Proprietário inicial</strong><div className="platform-shell__form-grid"><label>Nome<input value={form.owner_name} onChange={event => set("owner_name",event.target.value)} /></label><label>E-mail<input type="email" value={form.owner_email} onChange={event => set("owner_email",event.target.value)} /></label><label>Senha temporária<input type="password" value={form.owner_password} onChange={event => set("owner_password",event.target.value)} /></label></div></div>{error && <p className="platform-shell__error" role="alert">{error}</p>}</div><DialogFooter><button className="platform-shell__secondary" type="button" onClick={() => onOpenChange(false)}>Cancelar</button><button className="platform-shell__primary" type="button" disabled={isLoading || subdomainState.isChecking || !subdomainState.availability?.available} onClick={() => void submit()}>{isLoading ? "Cadastrando…" : "Cadastrar estabelecimento"}</button></DialogFooter></DialogContent></Dialog>;
}

function UserDialog({ open, tenant, onOpenChange }: { open: boolean; tenant: PlatformTenant; onOpenChange: (open: boolean) => void }) {
  const [create, { isLoading }] = useCreatePlatformUserMutation();
  const [form,setForm]=useState({name:"",email:"",password:"",role:"kitchen" as PlatformRole});
  const [error,setError]=useState("");
  useEffect(()=>{if(open){setForm({name:"",email:"",password:"",role:"kitchen"});setError("");}},[open]);
  const submit=async()=>{if(!form.name||!form.email||form.password.length<8)return setError("Preencha os dados e use uma senha com 8 caracteres.");try{await create({tenantId:tenant.id,...form}).unwrap();onOpenChange(false);}catch{setError("Não foi possível criar. O e-mail pode já estar em uso.");}};
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><DialogHeader><DialogTitle>Novo usuário</DialogTitle><DialogDescription>Adicionar acesso em {tenant.name}.</DialogDescription></DialogHeader><div className="platform-shell__form"><label>Nome<input value={form.name} onChange={event=>setForm({...form,name:event.target.value})}/></label><label>E-mail<input type="email" value={form.email} onChange={event=>setForm({...form,email:event.target.value})}/></label><label>Perfil<select value={form.role} onChange={event=>setForm({...form,role:event.target.value as PlatformRole})}>{Object.entries(roleLabels).map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label><label>Senha temporária<input type="password" value={form.password} onChange={event=>setForm({...form,password:event.target.value})}/></label>{error&&<p className="platform-shell__error">{error}</p>}</div><DialogFooter><button className="platform-shell__secondary" type="button" onClick={()=>onOpenChange(false)}>Cancelar</button><button className="platform-shell__primary" type="button" disabled={isLoading} onClick={()=>void submit()}>{isLoading?"Criando…":"Criar usuário"}</button></DialogFooter></DialogContent></Dialog>;
}

function TenantSkeleton(){return <div className="platform-shell__skeleton">{[1,2,3,4].map(item=><span key={item}/>)}</div>}
