import styled from "styled-components";
import { theme } from "@/styles/theme";

export const Modal = styled.div`
  position: fixed; inset: 0; z-index: 1500; display: flex; padding: 1.25rem;
  background: rgba(19,22,21,.62); backdrop-filter: blur(5px);
  @media (max-width: 620px) { padding: 0; }
`;
export const Content = styled.form`
  display: flex; width: min(39rem, 100%); max-height: calc(100dvh - 2.5rem); flex-direction: column;
  margin: auto; overflow: hidden; border-radius: 1rem; background: #fff;
  box-shadow: 0 30px 80px rgba(22,20,13,.24);
  @media (max-width: 620px) { min-height: 100dvh; max-height: 100dvh; border-radius: 0; }
`;
export const ContentHeader = styled.header`
  display: flex; min-height: 4.75rem; align-items: center; justify-content: space-between;
  padding: 1rem 1.4rem; border-bottom: 1px solid #e4e2da; background: #faf9f6;
  span { color: ${theme.colors.darkSurface}; font-size: 1.08rem; font-weight: 550; letter-spacing: -.02em; }
  svg { width: 1.2rem; height: 1.2rem; color: ${theme.colors.textSecondary}; }
`;
export const ContentBody = styled.div`
  display: flex; flex-direction: column; padding: 1.4rem; overflow-y: auto;
`;
export const ContentFooter = styled.footer`
  display: flex; min-height: 4.5rem; align-items: center; justify-content: flex-end; gap: .65rem;
  padding: .8rem 1.4rem; border-top: 1px solid #e4e2da; background: #faf9f6;
`;
export const Row = styled.div`
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: stretch; gap: 1rem; margin-bottom: 1rem;
  &:first-child { grid-template-columns: 10rem minmax(0, 1fr); }
  @media (max-width: 620px) { grid-template-columns: 1fr; &:first-child { grid-template-columns: 1fr; } }
`;
export const Column = styled.div`display: flex; flex-direction: column; gap: .9rem;`;
export const InputGroup = styled.div`display: flex; min-width: 0; flex: 1; flex-direction: column; gap: .4rem;`;
export const TextInput = styled.input`
  width: 100%; min-height: 2.7rem; padding: .65rem .8rem; border: 1px solid #d9d8d1;
  border-radius: .55rem; background: #fff; color: ${theme.colors.darkSurface}; font: inherit; font-size: .84rem;
  &::placeholder { color: #a09f99; }
  &:focus { border-color: ${theme.colors.primary}; outline: none; box-shadow: 0 0 0 3px ${theme.colors.primaryLight}; }
`;
export const FileInput = styled.input`display: none;`;
export const InputLabel = styled.label`color: ${theme.colors.darkSurface}; font-size: .75rem; font-weight: 550;`;
export const FilePlaceholder = styled.label`
  display: flex; min-height: 10rem; flex-direction: column; align-items: center; justify-content: center; gap: .45rem;
  overflow: hidden; padding: .4rem; border: 1px dashed #bcb9ae; border-radius: .7rem; background: #f5f4ef;
  color: ${theme.colors.textSecondary}; cursor: pointer;
  &:hover { border-color: ${theme.colors.primary}; background: ${theme.colors.primaryLight}; }
  svg { width: 1.7rem; height: 1.7rem; color: ${theme.colors.primary}; }
  span { font-size: .72rem; font-weight: 500; }
  img { width: 100%; height: 100%; min-height: 9rem; object-fit: cover; border-radius: .5rem; }
  @media (max-width: 620px) { min-height: 9rem; }
`;
export const SubmitButton = styled.button`
  min-width: 10rem; min-height: 2.5rem; padding: .6rem 1rem; border: 1px solid ${theme.colors.darkSurface};
  border-radius: .55rem; background: ${theme.colors.darkSurface}; color: #fff; font: inherit; font-size: .78rem; font-weight: 550;
  &:hover { background: #303633; } &:focus-visible { outline: 3px solid ${theme.colors.primaryLight}; outline-offset: 2px; }
  @media (max-width: 620px) { flex: 1; min-width: 0; }
`;
export const CancelButton = styled(SubmitButton)`
  min-width: 6rem; border-color: #d5d3cb; background: #fff; color: ${theme.colors.darkSurface};
  &:hover { background: #efeee9; }
`;
