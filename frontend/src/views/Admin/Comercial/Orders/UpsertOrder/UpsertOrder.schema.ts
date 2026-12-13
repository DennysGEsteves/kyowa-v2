import { ORDER_STEP_MAX, ORDER_STEP_MIN } from "@entities";
import { parseCurrencyBRL } from "@/utils/masks";
import * as Yup from "yup";

function moneyFieldSchema(requiredMessage: string) {
  return Yup.string()
    .trim()
    .required(requiredMessage)
    .test("valid-money", "Valor inválido", (value) => {
      return parseCurrencyBRL(String(value ?? "")) !== undefined;
    });
}

export type OrderFormSchema = {
  name: string;
  application: string[];
  categoryId: string;
  clientId: string;
  storeId: string;
  sellerId: string;
  step: string;
  totalService: string;
  totalProduct: string;
  newObsText: string;
};

export const emptyOrderFormValues: OrderFormSchema = {
  name: "",
  application: [],
  categoryId: "",
  clientId: "",
  storeId: "",
  sellerId: "",
  step: "1",
  totalService: "",
  totalProduct: "",
  newObsText: "",
};

export const orderValidationSchema = Yup.object<OrderFormSchema>({
  name: Yup.string().trim().required("Produto é obrigatório"),
  application: Yup.array().of(
    Yup.string().trim().min(1, "Aplicação inválida"),
  ),
  categoryId: Yup.string().required("Categoria é obrigatória"),
  clientId: Yup.string().required("Cliente é obrigatório"),
  storeId: Yup.string().required("Loja é obrigatória"),
  sellerId: Yup.string().required("Vendedor é obrigatório"),
  step: Yup.string()
    .required("Etapa é obrigatória")
    .test("valid-step", "Etapa inválida", (value) => {
      const parsed = Number(String(value ?? "").trim());
      return (
        Number.isInteger(parsed) &&
        parsed >= ORDER_STEP_MIN &&
        parsed <= ORDER_STEP_MAX
      );
    }),
  totalService: moneyFieldSchema("Total de serviços é obrigatório"),
  totalProduct: moneyFieldSchema("Total de produtos é obrigatório"),
  newObsText: Yup.string(),
});