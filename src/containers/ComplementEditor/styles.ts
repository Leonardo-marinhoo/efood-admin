import styled from "styled-components";

export const Overlay = styled.div`position:fixed;inset:0;z-index:1700;display:flex;padding:24px;background:rgba(18,20,19,.66);backdrop-filter:blur(5px);`;
export const Modal = styled.div`width:min(1040px,100%);max-height:calc(100vh - 48px);margin:auto;display:flex;flex-direction:column;overflow:hidden;border-radius:16px;background:#f7f6f2;box-shadow:0 30px 90px #0005;`;
export const Header = styled.header`display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border-bottom:1px solid #deddd7;background:#fff;h2{font-size:20px;color:#1c211f}p{font-size:12px;color:#777973;margin-top:4px}button{border:0;background:none;font-size:24px;cursor:pointer}`;
export const Body = styled.div`display:grid;grid-template-columns:300px 1fr;min-height:0;flex:1;@media(max-width:760px){grid-template-columns:1fr;overflow:auto}`;
export const Sidebar = styled.aside`padding:18px;border-right:1px solid #deddd7;background:#efeee9;overflow:auto;`;
export const GroupButton = styled.button<{ $active?: boolean }>`width:100%;text-align:left;padding:12px;margin-bottom:8px;border:1px solid ${({$active})=>$active?'#d86a2c':'#d9d7cf'};border-radius:9px;background:${({$active})=>$active?'#fff3eb':'#fff'};cursor:pointer;strong{display:block;color:#1c211f}small{color:#777973}`;
export const Main = styled.main`padding:22px;overflow:auto;`;
export const Section = styled.section`padding:18px;margin-bottom:14px;border:1px solid #deddd7;border-radius:12px;background:#fff;h3{font-size:15px;margin-bottom:5px;color:#1c211f}p{font-size:12px;color:#777973;margin-bottom:14px}`;
export const Grid = styled.div`display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;@media(max-width:760px){grid-template-columns:1fr}`;
export const Field = styled.label`display:flex;flex-direction:column;gap:5px;font-size:11px;color:#666;input{min-height:40px;padding:8px 10px;border:1px solid #d5d3cb;border-radius:7px;font:inherit}input[type=checkbox]{min-height:auto}`;
export const Rule = styled.div`display:grid;grid-template-columns:minmax(140px,1fr) 120px 120px 90px;gap:10px;align-items:end;padding:12px 0;border-top:1px solid #eee;@media(max-width:760px){grid-template-columns:1fr 1fr}strong{font-size:13px}`;
export const Button = styled.button<{ $primary?: boolean }>`min-height:40px;padding:9px 14px;border:1px solid ${({$primary})=>$primary?'#1c211f':'#d5d3cb'};border-radius:8px;background:${({$primary})=>$primary?'#1c211f':'#fff'};color:${({$primary})=>$primary?'#fff':'#1c211f'};cursor:pointer;font-weight:550;&:disabled{opacity:.5;cursor:not-allowed}`;
export const Actions = styled.div`display:flex;justify-content:flex-end;gap:8px;margin-top:16px;`;
export const Inline = styled.div`display:flex;gap:8px;margin-top:10px;input{flex:1;min-height:40px;padding:8px 10px;border:1px solid #d5d3cb;border-radius:7px}`;
export const Error = styled.p`color:#a33!important;margin:10px 0 0!important;`;
