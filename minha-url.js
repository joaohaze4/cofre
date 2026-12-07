// Detector de URL suspeita
// Procura sinais clássicos de phishing em um link.
// Tudo roda no navegador: o link não é aberto nem enviado para lugar nenhum.

// Transforma o texto digitado em um objeto URL.
// Se a pessoa não escreveu "http://" ou "https://", supõe "https://".
// Se o texto não for um endereço válido, devolve null.
function lerUrl(texto) {
  let endereco = texto.trim();
  if (!endereco.includes("://")) {
    endereco = "https://" + endereco;
  }
  try {
    return new URL(endereco);
  } catch (erro) {
    return null;
  }
}

// Sinal 1: o link não usa HTTPS (a conexão não é cifrada).
function semHttps(url) {
  return url.protocol !== "https:";
}

// Sinal 2: no lugar do nome do site aparece um IP, como 192.168.0.1.
// IPv6 aparece entre colchetes, como [::1].
function usaIP(url) {
  const ipv4 = /^\d{1,3}(\.\d{1,3}){3}$/;
  return ipv4.test(url.hostname) || url.hostname.startsWith("[");
}

// Junta os alertas encontrados em uma lista de frases.
function analisarUrl(url) {
  const alertas = [];
  if (semHttps(url)) {
    alertas.push("Não usa HTTPS: quem estiver no caminho consegue ler o que você enviar.");
  }
  if (usaIP(url)) {
    alertas.push("Usa um IP no lugar do nome do site. Site sério quase nunca faz isso.");
  }
  return alertas;
}

// Lê o campo, chama a análise e mostra o resultado na página.
function mostrarAnalise() {
  const texto = document.getElementById("url-endereco").value;
  const resultado = document.getElementById("url-resultado");
  const lista = document.getElementById("url-alertas");
  lista.innerHTML = "";

  if (texto.trim() === "") {
    resultado.className = "resultado ruim";
    resultado.textContent = "Cole um link primeiro.";
    return;
  }

  const url = lerUrl(texto);
  if (url === null) {
    resultado.className = "resultado ruim";
    resultado.textContent = "Isso não parece um endereço válido.";
    return;
  }

  const alertas = analisarUrl(url);
  if (alertas.length === 0) {
    resultado.className = "resultado bom";
    resultado.textContent = "Nenhum sinal clássico encontrado em " + url.hostname + ". Isso não garante que é seguro.";
  } else {
    resultado.className = "resultado ruim";
    resultado.textContent = alertas.length + " sinal(is) de alerta em " + url.hostname + ":";
    for (const alerta of alertas) {
      const item = document.createElement("li");
      item.textContent = alerta;
      lista.appendChild(item);
    }
  }
}

document.getElementById("url-botao").addEventListener("click", mostrarAnalise);
