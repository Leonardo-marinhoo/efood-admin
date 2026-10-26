import styled from "styled-components";

const accent = "#e5481d";
const ink = "#251b17";
const muted = "#766a63";
const line = "#e7ded6";
const surface = "#fffdfa";

export const Modal = styled.div`
  position: fixed;
  inset: 0;
  z-index: 70;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  background: rgb(31 20 14 / 72%);
  backdrop-filter: blur(7px);
`;

export const Content = styled.section`
  display: flex;
  flex-direction: column;
  width: min(46rem, 100%);
  max-height: min(92dvh, 58rem);
  overflow: hidden;
  border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 1.35rem;
  background: ${surface};
  color: ${ink};
  box-shadow: 0 2rem 5rem rgb(40 23 14 / 32%);

  @media (max-width: 640px) {
    width: 100%;
    max-height: 96dvh;
    margin-top: auto;
    border-radius: 1.25rem 1.25rem 0 0;
  }
`;

export const ContentHeader = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.5rem 1.75rem 1.2rem;
  border-bottom: 1px solid ${line};
`;

export const Eyebrow = styled.p`
  margin: 0 0 0.35rem;
  color: ${accent};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

export const ProductName = styled.h2`
  margin: 0;
  font-size: clamp(1.35rem, 3vw, 1.85rem);
  line-height: 1.05;
  letter-spacing: -0.035em;
`;

export const CloseButton = styled.button`
  display: grid;
  flex: 0 0 auto;
  width: 2.6rem;
  height: 2.6rem;
  place-items: center;
  border: 1px solid ${line};
  border-radius: 50%;
  background: #fff;
  color: ${ink};
  font-size: 1.35rem;
  transition: 180ms ease;

  &:hover { border-color: #cfc2b8; transform: translateY(-1px); }
  &:focus-visible { outline: 3px solid rgb(229 72 29 / 22%); outline-offset: 2px; }
`;

export const ContentBody = styled.div`
  overflow-y: auto;
  padding: 1.5rem 1.75rem 2rem;
  scrollbar-color: #cdbfb4 transparent;

  @media (max-width: 640px) { padding: 1.2rem 1.1rem 1.5rem; }
`;

export const ProductIntro = styled.div`
  display: grid;
  grid-template-columns: 6.5rem 1fr;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.6rem;

  @media (max-width: 480px) { grid-template-columns: 5.2rem 1fr; }
`;

export const ProductImage = styled.img`
  width: 6.5rem;
  aspect-ratio: 1;
  border-radius: 1rem;
  object-fit: cover;
  box-shadow: 0 0.75rem 1.8rem rgb(61 43 31 / 14%);

  @media (max-width: 480px) { width: 5.2rem; }
`;

export const ImagePlaceholder = styled.div`
  display: grid;
  width: 6.5rem;
  aspect-ratio: 1;
  place-items: center;
  border-radius: 1rem;
  background: #f1e8df;
  color: #9b877a;
  font-weight: 800;
`;

export const ProductDescription = styled.p`
  margin: 0 0 0.55rem;
  color: ${muted};
  font-size: 0.92rem;
  line-height: 1.5;
  text-wrap: pretty;
`;

export const ProductPrice = styled.strong`
  color: ${accent};
  font-size: 1.08rem;
  font-variant-numeric: tabular-nums;
`;

export const ModifierGroup = styled.fieldset`
  margin: 0;
  padding: 1.35rem 0 0;
  border: 0;
  border-top: 1px solid ${line};

  & + & { margin-top: 1.35rem; }
`;

export const GroupHeader = styled.legend`
  display: flex;
  width: 100%;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 0 0.8rem;
`;

export const SectionTitle = styled.h3`
  margin: 0 0 0.25rem;
  font-size: 1rem;
  font-weight: 700;
`;

export const GroupRule = styled.p`
  margin: 0;
  color: ${muted};
  font-size: 0.78rem;
`;

export const Required = styled.span`
  flex: 0 0 auto;
  padding: 0.3rem 0.5rem;
  border-radius: 0.35rem;
  background: #fee8df;
  color: #a83819;
  font-size: 0.68rem;
  font-weight: 700;
`;

export const ChoiceList = styled.div`
  border-bottom: 1px solid ${line};
`;

export const ChoiceRow = styled.div<{ $selected: boolean }>`
  display: flex;
  min-height: 3.55rem;
  align-items: center;
  border-top: 1px solid ${line};
  background: ${({ $selected }) => ($selected ? "#fff7f2" : "transparent")};
  transition: background 180ms ease;
`;

export const ChoiceButton = styled.button`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: center;
  gap: 0.7rem;
  align-self: stretch;
  padding: 0.7rem 0.2rem;
  border: 0;
  background: transparent;
  color: ${ink};
  text-align: left;

  strong { margin-left: auto; color: #5f5149; font-size: 0.85rem; font-variant-numeric: tabular-nums; }
  &:focus-visible { outline: 3px solid rgb(229 72 29 / 18%); outline-offset: -3px; }
`;

export const ChoiceMark = styled.span<{ $selected: boolean; $multiple: boolean }>`
  display: grid;
  width: 1.35rem;
  height: 1.35rem;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid ${({ $selected }) => ($selected ? accent : "#cfc3ba")};
  border-radius: ${({ $multiple }) => ($multiple ? "0.38rem" : "50%")};
  background: ${({ $selected }) => ($selected ? accent : "#fff")};
  color: #fff;
  font-size: 0.95rem;
`;

export const CompactStepper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-left: 0.7rem;
  padding: 0.25rem;
  border: 1px solid #d9cdc4;
  border-radius: 0.65rem;
  background: #fff;

  button { display: grid; width: 1.8rem; height: 1.8rem; place-items: center; border: 0; border-radius: 0.45rem; background: #f3ede7; color: ${ink}; }
  button:disabled { opacity: 0.4; cursor: not-allowed; }
  span { min-width: 1.3rem; text-align: center; font-weight: 700; font-variant-numeric: tabular-nums; }
`;

export const NotesLabel = styled.label`
  display: grid;
  gap: 0.55rem;
  margin-top: 1.5rem;

  > span { font-size: 0.86rem; font-weight: 700; }
  textarea { min-height: 5.5rem; resize: vertical; padding: 0.8rem 0.9rem; border: 1px solid #d9cdc4; border-radius: 0.75rem; background: #fff; color: ${ink}; font: inherit; }
  textarea:focus { outline: 3px solid rgb(229 72 29 / 14%); border-color: ${accent}; }
`;

export const FormError = styled.p`
  margin: 1rem 0 0;
  padding: 0.75rem 0.85rem;
  border-radius: 0.7rem;
  background: #fff0eb;
  color: #9e3118;
  font-size: 0.84rem;
`;

export const ContentFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 1rem 1.75rem;
  border-top: 1px solid ${line};
  background: rgb(255 253 250 / 95%);

  @media (max-width: 480px) { padding: 0.9rem 1.1rem; }
`;

export const MainStepper = styled.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.55rem;
  padding: 0.3rem;
  border: 1px solid #d8ccc3;
  border-radius: 0.8rem;

  button { display: grid; width: 2.15rem; height: 2.15rem; place-items: center; border: 0; border-radius: 0.58rem; background: #f2ebe5; color: ${ink}; font-size: 1.1rem; }
  span { min-width: 1.4rem; text-align: center; font-weight: 750; font-variant-numeric: tabular-nums; }
`;

export const AddToCartButton = styled.button`
  display: inline-flex;
  min-height: 2.8rem;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  border: 0;
  border-radius: 0.8rem;
  background: ${accent};
  color: #fff;
  font-weight: 750;
  font-variant-numeric: tabular-nums;
  transition: transform 180ms ease, filter 180ms ease;

  &:hover { filter: brightness(1.05); transform: translateY(-1px); }
  &:active { transform: translateY(1px); }
  &:focus-visible { outline: 3px solid rgb(229 72 29 / 24%); outline-offset: 2px; }
`;
