import styled from "styled-components";

export const Paragraph = styled.p`
  font-size: ${({ theme }) => theme.fontSize.s};
  word-break: break-word;
  @media (min-width: 500px) {
    font-size: ${({ theme }) => theme.fontSize.l};
  }
  color: ${({ theme }) => theme.colors.dark};
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  margin-top: 1em;
  margin-bottom: 1em;
`;
