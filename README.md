# Cofre: kit de segurança digital

![Tela do Cofre](capa.png)

**Veja funcionando:** https://joaohaze4.github.io/cofre/

## O que é

O Cofre é um kit de ferramentas de segurança que roda direto no navegador, sem login e sem guardar nada de quem usa. Eu montei ele na faculdade para aprender Git na prática e entender, com código, como funcionam vazamento de senhas, força de senha e golpes de link.

## Ferramentas

- **Essa senha já vazou?** Consulta uma base real de senhas vazadas sem enviar a senha (k-anonimato).
- **Quantos bits tem essa senha?** Estima a força da senha.
- **Detector de URL suspeita:** analisa um link sem abrir e aponta sinais de phishing: falta de HTTPS, IP no lugar do nome, `@` antes do site (`meubanco.com.br@site-x.net` leva para `site-x.net`), subdomínios demais e letras disfarçadas em Punycode (`xn--`).

### Como o detector funciona

O código está em `minha-url.js`. O `new URL()` do navegador separa as partes do endereço, e cada sinal é uma função pequena (`semHttps`, `usaIP`, `temArroba`, `muitosSubdominios`, `temPunycode`). A função `analisarUrl` junta os alertas, e os resultados entram na página com `textContent`, para que um link malicioso digitado não vire código. Ele não garante que um site é seguro: só avisa quando aparece um sinal conhecido.

## O que eu aprendi

- Trabalhar com branches, merge e resolver conflito de verdade.
- Que apagar um arquivo não apaga um segredo do histórico do Git: se vazou, tem que trocar a senha.
- Desfazer um commit errado com `git revert` sem reescrever a história.
- O fluxo de issue e pull request usado em equipe.

## Tecnologias

HTML, CSS, JavaScript, Git, GitHub Pages e a API Pwned Passwords.

## Sobre o histórico

O histórico tem um arquivo `.env` com uma senha falsa, de propósito: foi um exercício para mostrar que apagar um arquivo não apaga o que já foi publicado no Git.

## Créditos

Código-base do Prof. Mario Rebello, na disciplina Introdução à Ciência da Computação (2026/2).
A ferramenta Detector de URL suspeita é de minha autoria. Licença MIT.
