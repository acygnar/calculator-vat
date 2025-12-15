import { useState } from "react";
import { Paragraph } from "components/atoms/Paragraph/Paragraph";
import { FormComponent, Info } from "components/organisms/Form/Form.style";
export default function Form() {
  const [formData, setFormData] = useState({
    productName: "",
    netto: "",
    currency: "PLN",
    option: "",
  });
  const [status, setStatus] = useState();
  const [brutto, setBrutto] = useState();
  const [vat, setVat] = useState();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Wysłane dane:", formData);

    const isValid =
      formData.productName !== "" &&
      formData.netto !== "" &&
      formData.option !== "";

    setStatus(isValid);
    if (!isValid) return;

    let bruttoValue;
    let vatValue;

    if (formData.option === "0") {
      bruttoValue = Number.parseFloat(formData.netto);
      vatValue = 0;
      setBrutto(bruttoValue);
      setVat(0);
    } else {
      const netto = Number.parseFloat(formData.netto);
      const option = Number.parseFloat(formData.option);
      vatValue = (netto * option) / 100;
      bruttoValue = netto + vatValue;
      setVat(vatValue);
      setBrutto(bruttoValue);
    }

    console.log("Dane do WP:", {
      nazwa_produktu: formData.productName,
      cena_produktu_netto: formData.netto,
      cena_produktu_brutto: bruttoValue,
      stawka_vat: formData.option,
      wysokosc_podatku: vatValue,
    });

    fetch(`${window.wpApiSettings.restUrl}calculator/v1/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-WP-Nonce": window.wpApiSettings.nonce,
      },
      body: JSON.stringify({
        nazwa_produktu: formData.productName,
        cena_produktu_netto: formData.netto,
        cena_produktu_brutto: bruttoValue,
        stawka_vat: formData.option,
        wysokosc_podatku: vatValue,
      }),
    })
      .then(async (res) => {
        console.log("Status HTTP:", res.status);

        const data = await res.json().catch(() => null);

        if (!res.ok) {
          console.error("Błąd API:", data);
          throw new Error(`HTTP ${res.status}`);
        }

        console.log("Odpowiedź API:", data);
        alert("Dane wysłane poprawnie");

        return data;
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        alert("Błąd wysyłki danych");
      });
  };

  return (
    <>
      <FormComponent onSubmit={handleSubmit}>
        <input
          type="text"
          name="productName"
          required
          placeholder="Nazwa produktu"
          value={formData.productName}
          onChange={handleChange}
        />

        <input
          type="number"
          name="netto"
          required
          placeholder="Kwota netto"
          value={formData.netto}
          onChange={handleChange}
        />

        <input type="text" name="currency" value={formData.currency} disabled />

        <select
          name="option"
          required
          value={formData.option}
          onChange={handleChange}
        >
          <option value="">Stawka VAT</option>
          <option value="23">23%</option>
          <option value="22">22%</option>
          <option value="8">8%</option>
          <option value="7">7%</option>
          <option value="5">5%</option>
          <option value="3">3%</option>
          <option value="0">0%</option>
          <option value="0">zw.</option>
          <option value="0">np.</option>
          <option value="0">o.o.</option>
        </select>

        <button type="submit">Oblicz</button>
      </FormComponent>
      {status && (
        <Paragraph>
          Cena produktu {formData.productName}, wynosi: {brutto} zł brutto,
          kwota podatku to {vat} zł.
        </Paragraph>
      )}
      <Info>Status: {status ? "Sukces" : "Uzupełnij formularz"}</Info>
    </>
  );
}
