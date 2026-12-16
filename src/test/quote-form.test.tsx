import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuoteForm } from "@/components/campaign/quote-form";

const { send, navigate } = vi.hoisted(() => ({ send: vi.fn(), navigate: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => send }));
vi.mock("@tanstack/react-router", () => ({ useNavigate: () => navigate }));
vi.mock("@/lib/quote.functions", () => ({ submitQuote: vi.fn() }));

function fillAndSubmit() {
  render(<QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}><QuoteForm selectedNeed="" requestVersion={0} /></QueryClientProvider>);
  fireEvent.change(screen.getByLabelText("Nome completo"), { target: { value: "Maria da Silva" } });
  fireEvent.change(screen.getByLabelText("WhatsApp"), { target: { value: "11999999999" } });
  fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "maria@example.com" } });
  fireEvent.change(screen.getByLabelText("Nome da empresa"), { target: { value: "Empresa Maria" } });
  fireEvent.change(screen.getByLabelText("Quantas vidas deseja incluir no plano?"), { target: { value: "2 a 5 vidas." } });
  fireEvent.submit(screen.getByLabelText("Nome completo").closest("form")!);
}

describe("Quotation confirmation navigation", () => {
  beforeEach(() => { vi.clearAllMocks(); });
  afterEach(cleanup);
  it("navigates to the thank-you page after the submission succeeds", async () => {
    send.mockResolvedValue({ id: "test-lead" });
    fillAndSubmit();
    await waitFor(() => expect(navigate).toHaveBeenCalledWith({ to: "/obrigado" }));
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("stays on the form and shows an error if submission fails", async () => {
    send.mockRejectedValue(new Error("Failed"));
    fillAndSubmit();
    expect(await screen.findByRole("alert")).toHaveTextContent("Não foi possível enviar. Tente novamente.");
    expect(navigate).not.toHaveBeenCalled();
  });
});