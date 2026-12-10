import styled from "styled-components";
import { theme } from "@/styles/theme";

const operationalStatuses = new Set([
  "pending",
  "awaiting_payment",
  "pending_confirmation",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
]);

export const Page = styled.div`
  width: min(1480px, 100%);
  margin: 0 auto;
  padding: clamp(1.25rem, 2.5vw, 2.75rem);
  padding-bottom: 4rem;
`;

export const Welcome = styled.section`
  position: relative;
  overflow: hidden;
  min-height: 230px;
  padding: clamp(1.75rem, 3vw, 3rem);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  border-radius: 20px;
  background:
    radial-gradient(circle at 82% 12%, rgba(217, 188, 91, 0.2), transparent 34%),
    linear-gradient(120deg, #171b19, #252b28);
  color: #fff;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.18;
    pointer-events: none;
    background-image: radial-gradient(#fff 0.5px, transparent 0.5px);
    background-size: 9px 9px;
  }

  @media (max-width: ${theme.breakpoints.md}) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const WelcomeCopy = styled.div`
  position: relative;
  z-index: 1;
  max-width: 700px;

  h1 {
    margin: 7px 0 12px;
    font-size: clamp(2rem, 4vw, 3.6rem);
    line-height: 1.02;
    font-weight: 400;
    letter-spacing: -0.055em;
  }

  p {
    max-width: 580px;
    color: rgba(255, 255, 255, 0.68);
    font-size: 0.94rem;
    line-height: 1.65;
  }
`;

export const Kicker = styled.span`
  color: #a4e2ba;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const WelcomeActions = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 13px;

  @media (max-width: ${theme.breakpoints.md}) { align-items: flex-start; }
`;

export const Status = styled.span<{ $online?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.78rem;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $online }) => ($online ? "#73c89f" : theme.colors.warning)};
    box-shadow: 0 0 0 4px ${({ $online }) => ($online ? "#73c89f22" : `${theme.colors.warning}22`)};
  }
`;

export const PrimaryAction = styled.a`
  min-height: 46px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  border-radius: 10px;
  background: ${theme.colors.primary};
  color: #fff;
  font-size: 0.82rem;
  font-weight: 600;
  transition: transform 180ms ease, background 180ms ease;

  &:hover { transform: translateY(-2px); background: ${theme.colors.primaryDark}; }
  &:active { transform: scale(0.985); }
`;

export const Metrics = styled.section`
  margin: 18px 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  background: ${theme.colors.surface};
  overflow: hidden;

  @media (max-width: ${theme.breakpoints.lg}) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: ${theme.breakpoints.sm}) { grid-template-columns: 1fr; }
`;

export const Metric = styled.article`
  min-height: 135px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-right: 1px solid ${theme.colors.border};

  &:last-child { border-right: 0; }
  > span { color: ${theme.colors.textSecondary}; font-size: 0.76rem; }
  > strong { color: ${theme.colors.text}; font-size: clamp(1.55rem, 2.5vw, 2.15rem); font-weight: 400; letter-spacing: -0.05em; font-variant-numeric: tabular-nums; }
  > small { display: flex; align-items: center; gap: 6px; color: ${theme.colors.textLight}; font-size: 0.68rem; }

  @media (max-width: ${theme.breakpoints.lg}) {
    &:nth-child(2) { border-right: 0; }
    &:nth-child(-n + 2) { border-bottom: 1px solid ${theme.colors.border}; }
  }

  @media (max-width: ${theme.breakpoints.sm}) {
    border-right: 0;
    border-bottom: 1px solid ${theme.colors.border};
    &:last-child { border-bottom: 0; }
  }
`;

export const ContentGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  gap: 18px;

  @media (max-width: ${theme.breakpoints.lg}) { grid-template-columns: 1fr; }
`;

export const Panel = styled.section`
  min-width: 0;
  padding: clamp(1.25rem, 2vw, 1.75rem);
  border: 1px solid ${theme.colors.border};
  border-radius: 16px;
  background: ${theme.colors.surface};
`;

export const PanelHeader = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 18px;

  span { color: ${theme.colors.textLight}; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; }
  h2 { margin-top: 3px; font-size: 1.25rem; font-weight: 500; }
  > a { display: inline-flex; align-items: center; gap: 5px; color: ${theme.colors.primaryDark}; font-size: 0.75rem; font-weight: 500; }
`;

export const OrderList = styled.div`display: flex; flex-direction: column;`;

export const OrderRow = styled.article`
  min-height: 68px;
  display: grid;
  grid-template-columns: minmax(160px, 1fr) 90px 110px 95px;
  align-items: center;
  gap: 12px;
  border-top: 1px solid ${theme.colors.border};
  font-size: 0.78rem;

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr auto;
    padding: 13px 0;
  }
`;

export const OrderIdentity = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  strong { font-size: 0.78rem; font-weight: 500; }
  span { color: ${theme.colors.textSecondary}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
`;

export const OrderChannel = styled.span`
  color: ${theme.colors.textSecondary};
  @media (max-width: ${theme.breakpoints.md}) { display: none; }
`;

export const OrderStatus = styled.span<{ $status: string }>`
  width: fit-content;
  padding: 5px 8px;
  border-radius: 6px;
  background: ${({ $status }) => $status === "cancelled" ? theme.colors.errorLight : operationalStatuses.has($status) ? theme.colors.warningLight : theme.colors.successLight};
  color: ${({ $status }) => $status === "cancelled" ? theme.colors.error : operationalStatuses.has($status) ? theme.colors.warning : theme.colors.successDark};
  font-size: 0.68rem;
  font-weight: 500;
`;

export const OrderValue = styled.strong`
  text-align: right;
  font-size: 0.78rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  @media (max-width: ${theme.breakpoints.md}) { display: none; }
`;

export const EmptyState = styled.div`
  min-height: 260px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 7px;
  color: ${theme.colors.textLight};
  text-align: center;
  strong { color: ${theme.colors.text}; font-size: 0.86rem; font-weight: 500; }
  span { font-size: 0.76rem; }
`;

export const Shortcuts = styled.aside`
  padding: 1.5rem;
  border-radius: 16px;
  background: #ebe8df;
`;

export const ShortcutHeader = styled.div`
  margin-bottom: 14px;
  span { color: ${theme.colors.textLight}; font-size: 0.68rem; letter-spacing: 0.08em; text-transform: uppercase; }
  h2 { margin-top: 3px; font-size: 1.25rem; font-weight: 500; }
`;

export const Shortcut = styled.a`
  min-height: 72px;
  padding: 12px 4px;
  display: grid;
  grid-template-columns: 38px 1fr auto;
  align-items: center;
  gap: 11px;
  border-top: 1px solid #d8d5cd;
  color: ${theme.colors.text};

  > i { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 9px; background: ${theme.colors.surface}; color: ${theme.colors.primaryDark}; font-size: 18px; font-style: normal; }
  > div { display: flex; flex-direction: column; gap: 3px; }
  strong { font-size: 0.78rem; font-weight: 500; }
  span { color: ${theme.colors.textSecondary}; font-size: 0.68rem; }
  > svg { color: ${theme.colors.textLight}; transition: transform 180ms ease; }
  &:hover > svg { transform: translateX(3px); }
`;
