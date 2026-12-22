// 022: seção "Como adotar" da página do animal, configurável em Configurações.
// Guardada como JSON em site_settings.adocao_config. NULL = padrões abaixo.

export type PassoAdocao = { titulo: string; descricao: string };

export type AdocaoConfig = {
  ativo: boolean;
  titulo: string;
  passos: PassoAdocao[];
  botao: string;
  mensagem: string;
};

export const MAX_PASSOS = 4;
export const LIMITES = {
  titulo: 120,
  passoTitulo: 120,
  passoDescricao: 300,
  botao: 60,
  mensagem: 500,
} as const;

export const PADRAO_ADOCAO: AdocaoConfig = {
  ativo: true,
  titulo: "Como adotar o {nome}?",
  passos: [
    { titulo: "Chame a gente no WhatsApp ou no Instagram", descricao: "" },
    {
      titulo:
        "Responda algumas perguntas rápidas para sabermos se você está apto",
      descricao: "",
    },
    {
      titulo: "Se estiver tudo certo, levamos seu novo amiguinho até você",
      descricao: "",
    },
  ],
  botao: "Quero adotar o {nome}",
  mensagem:
    "Olá! Quero adotar o {nome} e gostaria de saber mais sobre o processo de adoção.",
};

function texto(v: unknown): string {
  return typeof v === "string" ? v : "";
}

/** Lê o JSON salvo; valores ausentes ou inválidos caem nos padrões. */
export function lerAdocaoConfig(
  bruto: string | null | undefined,
): AdocaoConfig {
  if (!bruto) return structuredClone(PADRAO_ADOCAO);
  let obj: unknown;
  try {
    obj = JSON.parse(bruto);
  } catch {
    return structuredClone(PADRAO_ADOCAO);
  }
  if (!obj || typeof obj !== "object") return structuredClone(PADRAO_ADOCAO);
  const o = obj as Record<string, unknown>;
  const passos = Array.isArray(o.passos)
    ? o.passos
        .filter(
          (p): p is Record<string, unknown> => !!p && typeof p === "object",
        )
        .map((p) => ({
          titulo: texto(p.titulo).trim(),
          descricao: texto(p.descricao).trim(),
        }))
        .filter((p) => p.titulo)
        .slice(0, MAX_PASSOS)
    : structuredClone(PADRAO_ADOCAO.passos);
  return {
    ativo: o.ativo !== false,
    titulo: texto(o.titulo).trim() || PADRAO_ADOCAO.titulo,
    passos,
    botao: texto(o.botao).trim() || PADRAO_ADOCAO.botao,
    mensagem: texto(o.mensagem).trim() || PADRAO_ADOCAO.mensagem,
  };
}

/** Troca {nome} pelo nome do animal (texto puro; o Astro escapa na saída). */
export function comNome(modelo: string, nome: string): string {
  return modelo.replace(/\{\s*nome\s*\}/gi, nome);
}

/** Link do WhatsApp com a mensagem codificada; sem número, vai para /contato. */
export function linkContatoAdocao(
  whatsappE164: string | null | undefined,
  mensagem: string,
): { href: string; externo: boolean } {
  const numero = (whatsappE164 ?? "").replace(/\D/g, "");
  if (!numero) return { href: "/contato", externo: false };
  return {
    href: "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensagem),
    externo: true,
  };
}

function limpar(v: FormDataEntryValue | null): string {
  return (v?.toString() ?? "").replace(/\r\n?/g, "\n").trim();
}

export type ResultadoForm =
  | { ok: true; config: AdocaoConfig; json: string }
  | { ok: false; erros: string[]; config: AdocaoConfig };

/** Lê e valida os campos "adocao_*" do formulário de Configurações. */
export function adocaoDoForm(form: FormData): ResultadoForm {
  const erros: string[] = [];
  const passos: PassoAdocao[] = [];
  for (let i = 1; i <= MAX_PASSOS; i++) {
    const titulo = limpar(form.get("adocao_passo" + i + "_titulo"));
    const descricao = limpar(form.get("adocao_passo" + i + "_descricao"));
    if (!titulo && descricao) {
      erros.push(
        "Adoção, passo " + i + ": escreva o título ou apague a descrição.",
      );
    }
    if (titulo.length > LIMITES.passoTitulo) {
      erros.push(
        "Adoção, passo " +
          i +
          ": título com mais de " +
          LIMITES.passoTitulo +
          " caracteres.",
      );
    }
    if (descricao.length > LIMITES.passoDescricao) {
      erros.push(
        "Adoção, passo " +
          i +
          ": descrição com mais de " +
          LIMITES.passoDescricao +
          " caracteres.",
      );
    }
    if (titulo) passos.push({ titulo, descricao });
  }
  const titulo = limpar(form.get("adocao_titulo"));
  const ativo = form.get("adocao_ativo") !== null;
  if (ativo && passos.length == 0) {
    erros.push(
      "Adoção: escreva pelo menos um passo ou desmarque a opção de mostrar a seção.",
    );
  }
  const botao = limpar(form.get("adocao_botao"));
  const mensagem = limpar(form.get("adocao_mensagem"));
  if (titulo.length > LIMITES.titulo) {
    erros.push("Adoção: título com mais de " + LIMITES.titulo + " caracteres.");
  }
  if (botao.length > LIMITES.botao) {
    erros.push(
      "Adoção: texto do botão com mais de " + LIMITES.botao + " caracteres.",
    );
  }
  if (mensagem.length > LIMITES.mensagem) {
    erros.push(
      "Adoção: mensagem do WhatsApp com mais de " +
        LIMITES.mensagem +
        " caracteres.",
    );
  }
  const config: AdocaoConfig = {
    ativo: form.get("adocao_ativo") !== null,
    titulo,
    passos,
    botao,
    mensagem,
  };
  if (erros.length) return { ok: false, erros, config };
  return { ok: true, config, json: JSON.stringify(config) };
}
