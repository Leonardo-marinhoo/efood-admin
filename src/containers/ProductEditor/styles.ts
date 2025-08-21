import styled from "styled-components";

export const Modal = styled.div`
  display: flex;
  position: absolute;
  height: 100dvh;
  width: 100dvw;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.55);
  z-index: 10000;
`;

export const Content = styled.form`
  display: flex;
  flex-direction: column;
  height: 90dvh;
  width: 40dvw;
  background: white;
  margin: auto;
  border-radius: 16px;
  font-family: "Poppins";
`;

export const ContentHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  height: 4rem;
  border-bottom: 1px solid #d7d7d7;
  justify-content: space-between;

  svg {
    font-size: 2rem;
    color: #ff3737;
  }
  span {
    font-weight: 500;
    font-family: "Poppins";
    color: #ff0c0c;
    font-size: 1.2rem;
  }
`;

export const ContentBody = styled.div`
  display: flex;
  flex-direction: column;
  padding: 2rem;
  height: 100%;
  overflow-y: auto;
`;

export const ContentFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding: 2rem;
  border-top: 1px solid #d7d7d7;
  height: 4rem;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  gap: 1rem;
  margin-bottom: 2rem;
  max-height: 12rem;
`;

export const RowThreeColumns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  width: 100%;
  gap: 1rem;
  margin-bottom: 2rem;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  gap: 1rem;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.5rem;
  height: 100%;
`;
export const TextInput = styled.input`
  display: flex;
  width: 100%;
  background: #fbfbfb;
  border: 2px solid #dddddd;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-weight: 400;
  font-size: 1rem;
  color: #1b1b1b;
  /* letter-spacing: 0.25rem; */
`;
export const TextArea = styled.textarea`
  display: flex;
  background: #fbfbfb;
  border: 2px solid #dddddd;
  border-radius: 4px;
  padding: 0.5rem 1rem;
  font-weight: 400;
  font-size: 1rem;
  color: black;
  flex-grow: 1;
`;

export const FileInput = styled.input`
  display: none;
`;

export const InputLabel = styled.label`
  font-weight: 500;
  font-size: 0.9rem;
  color: #000000;
`;

export const FilePlaceholder = styled.label`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  height: 100%;
  width: auto;
  aspect-ratio: 1/1;
  background-color: #f6f6f6;
  border: 2px dashed #ff8484;
  border-radius: 8px;
  outline: none;
  overflow: hidden;
  padding: 0.1rem;

  svg {
    color: #585858;
    height: 60%;
    width: auto;
  }

  img {
    height: 100%;
    width: auto;
    aspect-ratio: 1/1;
    object-fit: cover;
    object-position: center;
    border-radius: 4px;
  }
`;

export const ObsMessage = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #ff0000;
  border-radius: 8px;
  padding: 1rem;
  /* background: #fffbfb; */
  color: #5a5a5a;
  height: 5rem;
  gap: 1rem;
  margin-bottom: 1rem;
  p {
    font-size: 0.9rem;
  }

  svg {
    font-size: 8rem;
    color: #ff0000;
  }
`;

export const SubmitButton = styled.button`
  background-color: #ff0000;
  color: white;
  font-family: "Poppins";
  border: none;
  border-radius: 4px;
  padding: 0.5rem 2rem;
  width: 40%;
  text-transform: uppercase;
  font-weight: 500;
  cursor: pointer;
  transition: 200ms;

  &:hover {
    background-color: #ff4242;
    transform: scale(1.05);
  }
`;

export const CancelButton = styled(SubmitButton)`
  background-color: #efefef;
  color: #2b2b2b;
  width: 25%;
  &:hover {
    background-color: #ebebeb;
    transform: scale(1.05);
  }
`;
