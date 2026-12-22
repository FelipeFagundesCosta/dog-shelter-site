import { describe, expect, it } from "vitest";
import {
  PADRAO_ADOCAO,
  adocaoDoForm,
  comNome,
  lerAdocaoConfig,
  linkContatoAdocao,
} from "../../src/lib/adocao-config";

describe("lerAdocaoConfig", () => {
  it("usa os padrões quando nada foi salvo", () => {
    expect(lerAdocaoConfig(null)).toEqual(PADRAO_ADOCAO);
    expect(lerAdocaoConfig("")).toEqual(PADRAO_ADOCAO);
  });
  it("usa os padrões quando o JSON é inválido", () => {
    expect(lerAdocaoConfig("{quebrado")).toEqual(PADRAO_ADOCAO);
  });
  it("lê valores salvos e ignora passos sem título", () => {
    const cfg = lerAdocaoConfig(
      JSON.stringify({
        ativo: false,
        titulo: "Adote {nome}",
        passos: [{ titulo: "Um", descricao: "d" }, { titulo: "" }],
        botao: "Falar",
        mensagem: "Oi {nome}",
      }),
    );
    expect(cfg.ativo).toBe(false);
    expect(cfg.titulo).toBe("Adote {nome}");
    expect(cfg.passos).toEqual([{ titulo: "Um", descricao: "d" }]);
    expect(cfg.botao).toBe("Falar");
  });
});

describe("comNome", () => {
  it("troca {nome} pelo nome do animal", () => {
    expect(comNome("Como adotar o {nome}?", "Bilbo")).toBe(
      "Como adotar o Bilbo?",
    );
    expect(comNome("{nome} e { nome }", "Rex")).toBe("Rex e Rex");
  });
});

describe("linkContatoAdocao", () => {
  it("monta o link do WhatsApp com a mensagem codificada", () => {
    const l = linkContatoAdocao("5511999887766", "Olá! Quero adotar o Bilbo?");
    expect(l.externo).toBe(true);
    expect(l.href).toBe(
      "https://wa.me/5511999887766?text=Ol%C3%A1!%20Quero%20adotar%20o%20Bilbo%3F",
    );
  });
  it("sem número, leva para /contato", () => {
    expect(linkContatoAdocao(null, "x")).toEqual({
      href: "/contato",
      externo: false,
    });
  });
});

function form(dados: Record<string, string>): FormData {
  const f = new FormData();
  for (const [k, v] of Object.entries(dados)) f.set(k, v);
  return f;
}

describe("adocaoDoForm", () => {
  it("aceita valores válidos e descarta passos vazios", () => {
    const r = adocaoDoForm(
      form({
        adocao_ativo: "on",
        adocao_titulo: "Como adotar o {nome}?",
        adocao_passo1_titulo: "Um",
        adocao_passo2_titulo: "",
        adocao_passo3_titulo: "Três",
        adocao_botao: "Quero",
        adocao_mensagem: "Oi {nome}",
      }),
    );
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.config.passos.map((p) => p.titulo)).toEqual(["Um", "Três"]);
      expect(JSON.parse(r.json).ativo).toBe(true);
    }
  });
  it("desmarcado significa seção oculta", () => {
    const r = adocaoDoForm(form({ adocao_passo1_titulo: "Um" }));
    expect(r.ok).toBe(true);
    expect(r.config.ativo).toBe(false);
  });
  it("recusa título longo demais", () => {
    const r = adocaoDoForm(
      form({
        adocao_ativo: "on",
        adocao_passo1_titulo: "Um",
        adocao_titulo: "x".repeat(121),
      }),
    );
    expect(r.ok).toBe(false);
  });
  it("recusa descrição sem título", () => {
    const r = adocaoDoForm(
      form({
        adocao_ativo: "on",
        adocao_passo1_titulo: "Um",
        adocao_passo2_descricao: "só descrição",
      }),
    );
    expect(r.ok).toBe(false);
  });
  it("recusa seção ativa sem nenhum passo", () => {
    const r = adocaoDoForm(form({ adocao_ativo: "on" }));
    expect(r.ok).toBe(false);
  });
});
