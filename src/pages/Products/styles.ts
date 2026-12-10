import styled, { keyframes } from "styled-components";
import { theme } from "@/styles/theme";

export const PageIntro = styled.header`
  display: flex; align-items: flex-end; justify-content: space-between; gap: 2rem;
  margin: 1.5rem 0 2rem;
  @media (max-width: 700px) { align-items: stretch; flex-direction: column; }
`;
export const Eyebrow = styled.span`
  display: block; margin-bottom: .4rem; color: ${theme.colors.primary};
  font-size: .72rem; font-weight: 600; letter-spacing: .11em; text-transform: uppercase;
`;
export const PageTitle = styled.h1`
  color: ${theme.colors.darkSurface}; font-size: clamp(1.8rem, 3vw, 2.55rem);
  font-weight: 450; letter-spacing: -.045em; line-height: 1.05;
`;
export const PageDescription = styled.p`
  max-width: 38rem; margin-top: .65rem; color: ${theme.colors.textSecondary};
  font-size: .92rem; line-height: 1.6;
`;
export const TabsBar = styled.div`
  position: sticky; z-index: 3; top: ${theme.headerHeight}px;
  padding-top: .5rem; background: ${theme.colors.background};
`;
export const SectionToolbar = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem;
  @media (max-width: 700px) { align-items: stretch; flex-direction: column; }
`;
export const SectionTitle = styled.h2`
  color: ${theme.colors.darkSurface}; font-size: 1.08rem; font-weight: 550; letter-spacing: -.02em;
`;
export const SectionHint = styled.p`
  margin-top: .25rem; color: ${theme.colors.textSecondary}; font-size: .82rem; line-height: 1.45;
`;
export const PrimaryAction = styled.button`
  display: inline-flex; min-height: 2.65rem; align-items: center; justify-content: center; gap: .55rem;
  padding: .65rem 1rem; border: 1px solid ${theme.colors.darkSurface}; border-radius: .65rem;
  background: ${theme.colors.darkSurface}; color: #fff; font-size: .83rem; font-weight: 550;
  transition: transform 160ms ease, background 160ms ease;
  &:hover { background: #303633; } &:active { transform: translateY(1px); }
  &:focus-visible { outline: 3px solid ${theme.colors.primaryLight}; outline-offset: 2px; }
  @media (max-width: 700px) { width: 100%; }
`;
export const SecondaryAction = styled(PrimaryAction)`
  border-color: #d9d8d1; background: #fff; color: ${theme.colors.darkSurface};
  &:hover { background: #eeede8; }
`;
export const TextAction = styled.button`
  display: inline-flex; align-items: center; gap: .4rem; padding: .45rem .55rem; border-radius: .45rem;
  color: ${theme.colors.textSecondary}; font-size: .78rem; font-weight: 500;
  transition: color 160ms ease, background 160ms ease;
  &:hover { background: #eeede8; color: ${theme.colors.darkSurface}; }
  &:focus-visible { outline: 2px solid ${theme.colors.primary}; outline-offset: 2px; }
  @media (max-width: 700px) { font-size: 0; svg { width: 1rem; height: 1rem; } }
`;
export const CategoriesContainer = styled.div`
  display: flex; flex-direction: column; gap: 1rem;
`;
export const CategorySection = styled.section`
  overflow: hidden; border: 1px solid #deddd7; border-radius: .9rem; background: #fff;
`;
export const CategoryHeader = styled.header`
  display: flex; min-height: 4.4rem; align-items: center; justify-content: space-between; gap: 1rem;
  padding: .9rem 1.15rem; border-bottom: 1px solid #ebeae5; background: #faf9f6;
  @media (max-width: 700px) { align-items: flex-start; }
`;
export const CategoryIdentity = styled.div`
  display: flex; min-width: 0; align-items: center; gap: .75rem;
  > img, > svg { width: 2.35rem; height: 2.35rem; flex: 0 0 auto; border-radius: .6rem;
    background: #eeece5; object-fit: cover; padding: .55rem; color: ${theme.colors.primary}; }
  > img { padding: 0; }
`;
export const CategoryName = styled.h3`
  overflow: hidden; color: ${theme.colors.darkSurface}; font-size: .96rem; font-weight: 550;
  text-overflow: ellipsis; white-space: nowrap;
`;
export const CategoryCount = styled.span`
  color: ${theme.colors.textSecondary}; font-size: .74rem;
`;
export const ProductsGrid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fill, minmax(13.5rem, 1fr)); gap: .9rem; padding: 1rem;
  @media (max-width: 700px) { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: .7rem; gap: .65rem; }
  @media (max-width: 420px) { grid-template-columns: 1fr; }
`;
export const ProductCard = styled.button`
  overflow: hidden; min-width: 0; border: 1px solid #e3e2dc; border-radius: .75rem;
  background: #fff; text-align: left;
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
  &:hover { transform: translateY(-2px); border-color: ${theme.colors.primary}; box-shadow: 0 10px 25px rgba(48,43,28,.08); }
  &:focus-visible { outline: 3px solid ${theme.colors.primaryLight}; outline-offset: 2px; }
`;
export const ProductThumbnail = styled.div`
  position: relative; display: grid; height: 8.5rem; place-items: center; overflow: hidden;
  background: #efeee9; color: #a5a59e;
  > img { width: 100%; height: 100%; object-fit: cover; transition: transform 260ms ease; }
  > svg { width: 2rem; height: 2rem; }
  ${ProductCard}:hover & > img { transform: scale(1.025); }
  @media (max-width: 700px) { height: 7rem; }
`;
export const EditBadge = styled.span`
  position: absolute; right: .55rem; bottom: .55rem; display: flex; align-items: center; gap: .3rem;
  padding: .35rem .5rem; border-radius: .42rem; background: rgba(28,33,31,.88); color: #fff;
  font-size: .68rem; opacity: 0; transform: translateY(4px); transition: opacity 160ms ease, transform 160ms ease;
  ${ProductCard}:hover & { opacity: 1; transform: translateY(0); }
  @media (max-width: 700px) { display: none; }
`;
export const ProductBody = styled.div`
  display: flex; min-height: 8rem; flex-direction: column; padding: .85rem;
  @media (max-width: 700px) { min-height: 7.5rem; padding: .7rem; }
`;
export const ProductName = styled.strong`
  overflow: hidden; color: ${theme.colors.darkSurface}; font-size: .9rem; font-weight: 550;
  text-overflow: ellipsis; white-space: nowrap;
`;
export const ProductDescription = styled.p`
  display: -webkit-box; overflow: hidden; margin-top: .3rem; color: ${theme.colors.textSecondary};
  font-size: .75rem; line-height: 1.45; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
`;
export const ProductFooter = styled.footer`
  display: flex; align-items: flex-end; justify-content: space-between; gap: .5rem; margin-top: auto; padding-top: .8rem;
  strong { color: ${theme.colors.darkSurface}; font-size: .9rem; font-weight: 600; font-variant-numeric: tabular-nums; }
  span { color: #53705c; font-size: .68rem; font-weight: 500; }
`;
export const AddProductCard = styled.button`
  display: flex; min-height: 16.5rem; flex-direction: column; align-items: center; justify-content: center; gap: .45rem;
  border: 1px dashed #c9c7be; border-radius: .75rem; background: #faf9f6; color: ${theme.colors.textSecondary};
  transition: border-color 160ms ease, background 160ms ease, color 160ms ease;
  > svg { width: 1.5rem; height: 1.5rem; margin-bottom: .2rem; color: ${theme.colors.primary}; }
  strong { color: ${theme.colors.darkSurface}; font-size: .85rem; font-weight: 550; } span { font-size: .72rem; }
  &:hover { border-color: ${theme.colors.primary}; background: ${theme.colors.primaryLight}; color: ${theme.colors.darkSurface}; }
  @media (max-width: 700px) { min-height: 14.5rem; }
`;
export const IngredientsGrid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr)); gap: .9rem;
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;
export const IngredientCard = styled.article`
  display: grid; grid-template-columns: 5.8rem 1fr; overflow: hidden; min-height: 10.5rem;
  border: 1px solid #deddd7; border-radius: .85rem; background: #fff;
`;
export const IngredientImage = styled.div`
  display: grid; place-items: center; background: #efeee9; color: #aaa99f;
  img { width: 100%; height: 100%; object-fit: cover; } svg { width: 1.6rem; height: 1.6rem; }
`;
export const IngredientContent = styled.div`
  display: flex; min-width: 0; flex-direction: column; padding: .9rem;
  > div:first-child { display: flex; flex-direction: column; min-width: 0; }
  > div:first-child strong { overflow: hidden; color: ${theme.colors.darkSurface}; font-size: .88rem;
    font-weight: 550; text-overflow: ellipsis; white-space: nowrap; }
  > div:first-child span { margin-top: .25rem; color: ${theme.colors.textSecondary}; font-size: .72rem; }
`;
export const StockLine = styled.div`
  display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-top: .8rem;
  padding-top: .7rem; border-top: 1px solid #ebeae5;
  span { color: ${theme.colors.textSecondary}; font-size: .7rem; }
  strong { color: ${theme.colors.darkSurface}; font-size: .78rem; font-weight: 550; font-variant-numeric: tabular-nums; }
`;
export const CardActions = styled.div`
  display: flex; justify-content: flex-end; gap: .35rem; margin-top: auto; padding-top: .7rem;
  button { display: inline-flex; min-height: 1.9rem; align-items: center; justify-content: center; gap: .35rem;
    padding: .35rem .55rem; border-radius: .4rem; color: ${theme.colors.textSecondary}; font-size: .72rem;
    transition: background 160ms ease, color 160ms ease; }
  button:hover { background: #eeede8; color: ${theme.colors.darkSurface}; }
  button:last-child:hover { background: #f8eaea; color: ${theme.colors.danger}; }
`;
export const EmptyState = styled.div`
  display: flex; min-height: 20rem; flex-direction: column; align-items: center; justify-content: center;
  padding: 2rem; border: 1px dashed #cbc9c0; border-radius: .9rem; background: #faf9f6; text-align: center;
  > svg { width: 2rem; height: 2rem; margin-bottom: .9rem; color: ${theme.colors.primary}; }
  > strong { color: ${theme.colors.darkSurface}; font-size: .95rem; font-weight: 550; }
  > p { max-width: 26rem; margin: .4rem 0 1rem; color: ${theme.colors.textSecondary}; font-size: .8rem; }
`;
const pulse = keyframes`50% { opacity: .45; }`;
export const LoadingGrid = styled.div`
  display: grid; grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr)); gap: .9rem;
  span { height: 15rem; border-radius: .85rem; background: #e7e6e0; animation: ${pulse} 1.4s ease-in-out infinite; }
`;
