import styled from "styled-components";

export const FormComponent = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  input {
    height: 36px;
    border-radius: 6px;
    padding: 10px;
    border: 1px solid #b9dcffff;
    background: #f8fafc;
  }
  select {
    height: 36px;
    border-radius: 6px;
    padding-left: 10px;
    border-color: #b9dcffff;
    background: #f8fafc;
  }
  button {
    width: 100%;
    border-radius: 6px;
    height: 36px;
    background-color: #b9dcffff;
    border: 1px solid #b9dcffff;
    color: black;
    font-size: 16px;
    font-weight: 500;
    transition: 0.25s;
    line-height: 1;
    cursor: pointer;
    &:hover {
      border-color: #f8fafc;
      background: #75b8faff;
    }
  }
`;

export const Info = styled.p`
  font-size: 12px;
`;
