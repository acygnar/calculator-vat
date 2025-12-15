import React from "react";

import { Wrapper } from "components/templates/MainTemplate/MainTemplate.styles";
import { Title } from "components/atoms/Title/Title";

const MainTemplate = ({ children }) => {
  return (
    <Wrapper>
      <Title>Kalkulator VAT</Title>
      {children}
    </Wrapper>
  );
};

export default MainTemplate;
