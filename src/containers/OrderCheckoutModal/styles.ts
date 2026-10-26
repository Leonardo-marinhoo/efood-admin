import styled from "styled-components";

const orange = "#e5481d";

export const Modal = styled.div`
  position: fixed; inset: 0; z-index: 10000; display: grid; place-items: center;
  padding: 24px; background: rgba(30, 20, 16, .58); backdrop-filter: blur(5px);
`;
export const Content = styled.div`
  width: min(720px, 100%); max-height: calc(100dvh - 48px); display: flex; flex-direction: column;
  overflow: hidden; border: 1px solid #eadfd9; border-radius: 22px; background: #fffdfb;
  box-shadow: 0 28px 80px rgba(31, 19, 13, .24); font-family: "Poppins", sans-serif;
  @media (max-width: 640px) { width: 100%; max-height: 94dvh; margin-top: auto; border-radius: 22px 22px 0 0; }
`;
export const ContentHeader = styled.header`
  display: flex; align-items: center; justify-content: space-between; padding: 22px 24px 18px; border-bottom: 1px solid #eee5df;
  h2 { margin: 2px 0 0; color: #281a14; font-size: 1.45rem; line-height: 1.2; }
`;
export const Eyebrow = styled.span`color:${orange};font-size:.72rem;font-weight:700;letter-spacing:.11em;text-transform:uppercase;`;
export const CloseButton = styled.button`
  width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:50%;background:#f7efeb;color:#5d4a40;cursor:pointer;font-size:1.35rem;
  &:hover{background:#f0ded5;color:${orange};}&:focus-visible{outline:3px solid rgba(229,72,29,.25);}
`;
export const ContentBody = styled.div`display:grid;gap:24px;padding:24px;overflow-y:auto;@media(max-width:640px){padding:20px;gap:20px;}`;
export const ContentFooter = styled.footer`
  display:flex;justify-content:flex-end;gap:12px;padding:16px 24px;border-top:1px solid #eee5df;background:rgba(255,253,251,.96);
  @media(max-width:640px){padding:14px 20px;button{flex:1;}}
`;
export const Section = styled.section`display:grid;gap:12px;`;
export const SectionTitle = styled.h3`margin:0;color:#3b2a22;font-size:.95rem;font-weight:700;`;
export const ChoiceGrid = styled.div`display:grid;grid-template-columns:repeat(2,1fr);gap:10px;@media(max-width:520px){grid-template-columns:1fr;}`;
export const ChoiceButton = styled.button<{ $isSelected: boolean }>`
  display:flex;align-items:center;gap:12px;min-height:70px;padding:13px 16px;text-align:left;
  border:1.5px solid ${({$isSelected})=>$isSelected?orange:"#dfd5cf"};border-radius:14px;background:${({$isSelected})=>$isSelected?"#fff2ec":"#fff"};color:${({$isSelected})=>$isSelected?orange:"#57463d"};cursor:pointer;
  svg{flex:0 0 auto;font-size:1.45rem;}span{display:grid;gap:2px;}strong{color:#33221a;font-size:.92rem;}small{color:#78665d;font-size:.76rem;}
  &:hover{border-color:${orange};}&:focus-visible{outline:3px solid rgba(229,72,29,.2);}
`;
export const FieldLabel = styled.label`display:grid;gap:8px;color:#3b2a22;font-size:.88rem;font-weight:650;small{color:#87746a;font-weight:400;}`;
export const Input = styled.input`
  min-width:0;width:100%;padding:12px 14px;border:1.5px solid #dfd5cf;border-radius:11px;background:#fff;color:#30231d;font:inherit;box-sizing:border-box;
  &:focus{outline:none;border-color:${orange};box-shadow:0 0 0 3px rgba(229,72,29,.12);}
`;
export const TextArea = styled.textarea`
  width:100%;padding:12px 14px;border:1.5px solid #dfd5cf;border-radius:11px;background:#fff;color:#30231d;font:inherit;resize:vertical;box-sizing:border-box;
  &:focus{outline:none;border-color:${orange};box-shadow:0 0 0 3px rgba(229,72,29,.12);}
`;
export const Segmented = styled.div`display:flex;gap:4px;padding:4px;border:1px solid #e5dcd7;border-radius:12px;background:#f6f0ed;`;
export const SegmentButton = styled.button<{ $isSelected: boolean }>`
  flex:1;min-height:38px;padding:8px 12px;border:0;border-radius:8px;cursor:pointer;background:${({$isSelected})=>$isSelected?"#fff":"transparent"};
  color:${({$isSelected})=>$isSelected?"#33221a":"#76645b"};box-shadow:${({$isSelected})=>$isSelected?"0 2px 8px rgba(55,34,24,.08)":"none"};font-weight:${({$isSelected})=>$isSelected?700:500};
  &:focus-visible{outline:2px solid ${orange};}
`;
export const PaymentGrid = styled.div`display:grid;grid-template-columns:repeat(4,1fr);gap:8px;@media(max-width:520px){grid-template-columns:repeat(2,1fr);}`;
export const PaymentButton = styled.button<{ $isSelected: boolean }>`
  display:flex;justify-content:center;align-items:center;gap:7px;min-height:46px;padding:9px;border:1.5px solid ${({$isSelected})=>$isSelected?orange:"#dfd5cf"};
  border-radius:11px;background:${({$isSelected})=>$isSelected?"#fff2ec":"#fff"};color:${({$isSelected})=>$isSelected?orange:"#65544b"};font-weight:600;cursor:pointer;&:hover{border-color:${orange};}
`;
export const DiscountRow = styled.div`display:grid;grid-template-columns:160px 1fr;gap:10px;@media(max-width:520px){grid-template-columns:1fr;}`;
export const OrderSummary = styled.div`display:grid;gap:10px;padding:16px;border:1px solid #eadfd9;border-radius:14px;background:#faf6f3;`;
export const OrderSummaryItem = styled.div`display:flex;justify-content:space-between;gap:16px;color:#75645b;font-size:.88rem;`;
export const OrderSummaryTotal = styled.div`display:flex;justify-content:space-between;align-items:end;gap:16px;padding-top:12px;border-top:1px solid #e1d6d0;color:#37251c;strong{color:${orange};font-size:1.25rem;}`;
export const FormError = styled.div`padding:11px 13px;border-radius:10px;background:#fff0ec;color:#a72d12;font-size:.85rem;`;
const FooterButton = styled.button`min-height:44px;padding:10px 18px;border-radius:11px;font:inherit;font-weight:700;cursor:pointer;&:focus-visible{outline:3px solid rgba(229,72,29,.22);}`;
export const CancelButton = styled(FooterButton)`border:1px solid #dfd5cf;background:#fff;color:#635148;`;
export const ConfirmButton = styled(FooterButton)`display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid ${orange};background:${orange};color:#fff;&:hover:not(:disabled){background:#c93b16;}&:disabled{opacity:.58;cursor:not-allowed;}`;
