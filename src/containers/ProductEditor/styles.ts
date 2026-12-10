import styled from "styled-components";
import { theme } from "@/styles/theme";

export const Modal = styled.div`
  position: fixed; inset: 0; z-index: 1500; display: flex; padding: 1.25rem;
  overflow-y: auto; background: rgba(19, 22, 21, .62); backdrop-filter: blur(5px);
  @media (max-width: 700px) { padding: 0; }
`;
export const Content = styled.form`
  display: flex; width: min(60rem, 100%); max-height: calc(100dvh - 2.5rem); flex-direction: column;
  margin: auto; overflow: hidden; border: 1px solid rgba(255,255,255,.65); border-radius: 1rem;
  background: #fff; box-shadow: 0 30px 80px rgba(22, 20, 13, .24);
  @media (max-width: 700px) { min-height: 100dvh; max-height: 100dvh; border: 0; border-radius: 0; }
`;
export const ContentHeader = styled.header`
  display: flex; min-height: 5rem; align-items: center; justify-content: space-between; gap: 1rem;
  padding: 1rem 1.5rem; border-bottom: 1px solid #e4e2da; background: #faf9f6;
  span { color: ${theme.colors.darkSurface}; font-size: 1.12rem; font-weight: 550; letter-spacing: -.025em; }
  svg { width: 1.25rem; height: 1.25rem; color: ${theme.colors.textSecondary}; cursor: pointer; transition: color 150ms ease; }
  svg:hover { color: ${theme.colors.darkSurface}; }
  @media (max-width: 700px) { padding-left: 1rem; padding-right: 1rem; }
`;
export const ContentBody = styled.div`
  display: flex; flex: 1; flex-direction: column; padding: 1.5rem; overflow-y: auto;
  @media (max-width: 700px) { padding-left: 1rem; padding-right: 1rem; }
`;
export const ContentFooter = styled.footer`
  display: flex; min-height: 4.75rem; align-items: center; justify-content: flex-end; gap: .65rem;
  padding: .85rem 1.5rem; border-top: 1px solid #e4e2da; background: #faf9f6;
  @media (max-width: 700px) { position: sticky; bottom: 0; padding-left: 1rem; padding-right: 1rem; }
`;
export const Row = styled.div`
  display: grid; grid-template-columns: minmax(11rem, .7fr) minmax(0, 2fr); align-items: stretch;
  width: 100%; gap: 1.25rem; margin-bottom: 1.25rem;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;
export const RowThreeColumns = styled.div`
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; gap: .9rem; margin-bottom: 1.25rem;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;
export const Column = styled.div`
  display: flex; width: 100%; flex-direction: column; gap: 1rem;
`;
export const InputGroup = styled.div`
  display: flex; min-width: 0; flex: 1; flex-direction: column; justify-content: flex-start; gap: .4rem;
`;
export const TextInput = styled.input`
  width: 100%; min-height: 2.75rem; padding: .65rem .8rem; border: 1px solid #d9d8d1;
  border-radius: .55rem; background: #fff; color: ${theme.colors.darkSurface}; font: inherit; font-size: .86rem;
  transition: border-color 150ms ease, box-shadow 150ms ease;
  &::placeholder { color: #a09f99; }
  &:focus { border-color: ${theme.colors.primary}; outline: none; box-shadow: 0 0 0 3px ${theme.colors.primaryLight}; }
  &:read-only { background: #f1f0eb; color: ${theme.colors.textSecondary}; }
`;
export const TextArea = styled.textarea`
  width: 100%; min-height: 6.6rem; resize: vertical; padding: .7rem .8rem; border: 1px solid #d9d8d1;
  border-radius: .55rem; background: #fff; color: ${theme.colors.darkSurface}; font: inherit; font-size: .86rem; line-height: 1.5;
  &:focus { border-color: ${theme.colors.primary}; outline: none; box-shadow: 0 0 0 3px ${theme.colors.primaryLight}; }
`;
export const FileInput = styled.input`display: none;`;
export const InputLabel = styled.label`
  color: ${theme.colors.darkSurface}; font-size: .76rem; font-weight: 550;
`;
export const FilePlaceholder = styled.label`
  display: flex; width: 100%; min-height: 11rem; flex-direction: column; align-items: center; justify-content: center;
  gap: .55rem; overflow: hidden; padding: .5rem; border: 1px dashed #bcb9ae; border-radius: .75rem;
  background: #f5f4ef; color: ${theme.colors.textSecondary}; cursor: pointer;
  transition: border-color 150ms ease, background 150ms ease;
  &:hover { border-color: ${theme.colors.primary}; background: ${theme.colors.primaryLight}; }
  svg { width: 1.8rem; height: 1.8rem; color: ${theme.colors.primary}; }
  span { font-size: .76rem; font-weight: 500; }
  img { width: 100%; height: 100%; min-height: 10rem; object-fit: cover; border-radius: .55rem; }
`;
export const ObsMessage = styled.div`
  display: flex; align-items: flex-start; gap: .65rem; margin-bottom: 1.25rem; padding: .75rem .85rem;
  border: 1px solid #ded8bd; border-radius: .6rem; background: #faf7ec; color: #675f43;
  p { font-size: .75rem; line-height: 1.5; }
  svg { width: 1rem; height: 1rem; flex: 0 0 auto; margin-top: .1rem; color: ${theme.colors.primary}; }
`;
export const SubmitButton = styled.button`
  min-width: 8.5rem; min-height: 2.55rem; padding: .6rem 1rem; border: 1px solid ${theme.colors.darkSurface};
  border-radius: .55rem; background: ${theme.colors.darkSurface}; color: #fff; font: inherit; font-size: .8rem; font-weight: 550;
  cursor: pointer; transition: background 160ms ease, transform 160ms ease;
  &:hover { background: #303633; } &:active { transform: translateY(1px); }
  &:focus-visible { outline: 3px solid ${theme.colors.primaryLight}; outline-offset: 2px; }
  @media (max-width: 700px) { flex: 1; min-width: 0; }
`;
export const CancelButton = styled(SubmitButton)`
  min-width: 6.5rem; border-color: #d5d3cb; background: #fff; color: ${theme.colors.darkSurface};
  &:hover { background: #efeee9; }
`;
