# Manual do CookieScript

Guia pra programar na linguagem CookieScript — os dois estilos, os módulos prontos, e como rodar.

## 1. O que é o CookieScript

CookieScript tem dois jeitos de escrever código, no mesmo projeto:

- **Estilo clássico**: comandos linha a linha, chamando módulos prontos (arquivo, rede, matemática, tempo, texto...). Roda direto, sem IA.
- **Estilo híbrido**: blocos `front`, `back` e `nativo` onde você descreve o que quer em português, e uma IA local (DeepSeek) traduz cada bloco pra uma linguagem de verdade (React, Python/JS/Go, C++/Assembly/Rust), compila e executa tudo junto, com o front saindo em `localhost`.

Um arquivo é sempre um ou outro — o `cookie run` descobre sozinho qual é, olhando se tem bloco `front`/`back`/`nativo` (ou blocos crus `python{}`/`js{}`/`cpp{}`/`asm{}`/`go{}`/`rust{}`/`html{}`/`react{}`) no arquivo.

## 2. Instalação e primeiros passos

```
pip install -r requirements.txt
cookie doctor        # confere Python, Node, g++, gcc, go, rustc e a IA local
cookie init ola.cookiescript              # cria um exemplo clássico
cookie init app.cookiescript --hibrido    # cria um exemplo híbrido
cookie run ola.cookiescript                # roda
```
Windows: `cookie.bat run arquivo`. Linux/Mac: `./cookie.sh run arquivo`.

Outros comandos:
- `cookie build arquivo.cookiescript` — só traduz/compila os blocos híbridos, sem rodar nada (pra revisar o código gerado antes de executar).
- `cookie ide` — abre a IDE web com chat, em `http://localhost:8080`.

## 3. Estilo clássico

### 3.1 Variáveis e tipos
Não precisa declarar tipo. Números, texto (entre aspas), listas (`[1, 2, 3]`) e booleanos (`true`/`false`) funcionam direto:
```cookiescript
x = 10
nome = "Cookie"
lista = [1, 2, 3, 4, 5]
ativo = true
```

### 3.2 Chamando um módulo
A forma geral é `modulo.funcao(parametro=valor, outro=valor)`:
```cookiescript
soma = math.somar(a=2, b=3)
filesystem.escrever_arquivo(caminho="saida.txt", conteudo="ola")
```

### 3.3 if / else
```cookiescript
numero = 10
if numero > 5 {
    resultado = "maior que 5"
} else {
    resultado = "5 ou menos"
}
```
Operadores de condição: `>`, `<`, `>=`, `<=`, `==`, `!=`, e os combinadores `and`, `or`, `not`.

### 3.4 for
```cookiescript
lista = [1, 2, 3, 4, 5]
soma = 0
for item in lista {
    soma = math.somar(soma, item)
}
```

### 3.5 while
```cookiescript
contador = 0
while contador < 3 {
    contador = math.somar(contador, 1)
}
```

### 3.6 Funções
```cookiescript
function dobro(n) {
    return math.multiplicar(n, 2)
}
x = dobro(7)   // x = 14
```
Sem `return`, o valor que sobra na variável usada dentro da função também fica disponível fora dela (a função não cria um escopo isolado) — mas o jeito recomendado é usar `return` e atribuir direto, como acima.

### 3.7 try / catch
```cookiescript
try {
    resultado = math.dividir(10, 0)
} catch {
    erro_tratado = "deu erro: " + error_message
}
```
Dentro do `catch`, a variável `error_message` tem o texto do erro.

### 3.8 Erros mostram a linha
Se algo falhar, o erro aponta a linha exata do arquivo, por exemplo:
```
❌ app.cookiescript, linha 3: Função não encontrada: modulo_fantasma.funcao_fantasma
    z = modulo_fantasma.funcao_fantasma()
```

### 3.9 Módulos disponíveis

| Módulo | Pra quê | Algumas funções |
|---|---|---|
| `math` | matemática | `somar`, `subtrair`, `multiplicar`, `dividir`, `modulo`, `potencia`, `raiz_quadrada`, `seno`, `cosseno`, `logaritmo`, `fatorial`, `media`, `arredondar`, `numero_aleatorio` |
| `string` | texto | `maiusculo`, `minusculo`, `capitalizar`, `comprimento`, `contem`, `substituir`, `dividir`, `juntar`, `regex_encontrar`, `regex_substituir`, `numero_para_texto`, `texto_para_numero` |
| `json` | JSON | `parse_json`, `stringify_json` |
| `encoding` | codificação | `base64_encode`, `base64_decode`, `url_encode` |
| `xml` | XML | `parse_xml`, `xml_to_dict`, `dict_to_xml`, `find_element`, `find_all_elements` |
| `time` | tempo/data | `data_hora_atual`, `timestamp_atual`, `formatar_data`, `parse_data`, `diferenca_datas`, `adicionar_dias`, `dia_da_semana`, `dormir`, `cronometro` |
| `filesystem` | arquivos | `escrever_arquivo`, `ler_arquivo`, `deletar_arquivo` |
| `network` | rede | `http_request`, `websocket_client` |
| `crypto` | hash | `hash_sha256` |
| `database` | banco de dados | `conectar`, `executar_query`, `fechar_conexao` |
| `system` | hardware/sistema | `info_cpu`, `info_memoria`, `info_disco`, `info_sistema`, `info_rede`, `endereco_ip`, `processos_ativos` |
| `logging` | log | `criar_logger`, `log_info`, `log_warning`, `log_error`, `log_critical`, `fechar_logger` |
| `html` | montar HTML | `criar_template`, `criar_pagina_completa`, `criar_formulario`, `criar_tabela`, `escapar_html` |
| `webservice` | gerar API | `criar_servico`, `adicionar_rota`, `gerar_codigo_flask`, `gerar_codigo_fastapi`, `executar_servico` |
| `python` | pacotes pip | `instalar_pacote`, `verificar_pacote`, `importar_modulo`, `listar_pacotes_instalados` |

## 4. Estilo híbrido (front / back / nativo)

### 4.1 Estrutura geral
```cookiescript
app "Nome do App"     // opcional
porta 3000            // opcional, padrão 3000
abrir nao              // opcional: não abrir o navegador sozinho

nativo "soma" { imprima a soma dos números de 1 a 100 }

back "api" {
  rota GET /api/soma que roda o binário nativo "soma" e devolve a saída
}

front "tela" {
  botão que chama /api/soma e mostra o resultado
}
```
Cada bloco (`front`, `back`, `nativo`) é descrito em português; a IA (DeepSeek local) traduz pra uma linguagem de verdade:

| Bloco | Linguagens (`usando ...`) | Padrão |
|---|---|---|
| `front` | `react`, `html` | react |
| `back` | `python`, `js`, `go` | python |
| `nativo` | `cpp`, `asm`, `rust` | cpp |

Pra escolher outra linguagem: `back "api" usando js { ... }`, `nativo "n" usando rust { ... }`.

### 4.2 Blocos crus (sem IA)
Se você já tem o código pronto, usa o nome da linguagem direto como bloco — não gasta IA, roda como está:
```cookiescript
python "p" { print("direto, sem IA") }
cpp "c" { #include <iostream>
int main(){std::cout<<"ok";} }
js "j" { console.log("ok") }
go "g" { package main
func main(){} }
rust "r" { fn main(){ println!("ok"); } }
html "h" { <html><body>ok</body></html> }
react "t" { function App(){ return <div>ok</div>; } }
```

### 4.3 Como front, back e nativo conversam
- O **front** chama o back com `fetch('/api/...')` — a rota tem que começar com `/api/`.
- O **back** registra as rotas exatamente como `/api/...` (não tire o prefixo).
- O **nativo** vira um binário acessível pro back pela variável de ambiente `COOKIE_BIN_<NOME>` (nome em maiúsculas), que o back chama com subprocess/exec.

### 4.4 Vários backs no mesmo app
Com só 1 bloco `back`, o front chama `/api/...` normal. Com 2 ou mais, o front chama `/api/<nome_do_back>/...` (o nome que você deu ao bloco), e o CookieScript tira esse pedaço antes de repassar pro backend certo. Se um back cair, a chamada pra ele dá erro 502 claro, em vez de ir parar sozinha em outro.

### 4.5 Sandbox dos nativos
O bloco `nativo` roda com limite de tempo de CPU (padrão 30s, `COOKIE_LIMITE_CPU`) e de processos filhos (padrão 32, `COOKIE_LIMITE_PROCESSOS`) — só em Linux/Mac. Um nativo com loop infinito morre sozinho, não trava a máquina. Isso não protege contra tudo (não impede ler/escrever arquivo ou acessar rede) — é um limite de recurso, não isolamento completo.

### 4.6 Corrigindo erro sozinho
Se o código traduzido pela IA não compilar, o erro volta pra IA automaticamente (até 2 vezes) antes de desistir.

### 4.7 Cache
Uma vez traduzido, o código de um bloco fica em cache (`.cookie_hybrid/cache`); só volta a chamar a IA se você mudar o texto do bloco.

## 5. Exemplo completo (híbrido)
```cookiescript
app "Lista de Tarefas"
porta 3000

nativo "soma" { imprima a soma dos números de 1 a 100 }

back "api" {
  servidor em memória com tarefas: GET /api/tarefas, POST /api/tarefas {titulo}
  e GET /api/soma que roda o binário nativo "soma" e devolve a saída
}

front "tela" {
  app de lista de tarefas escuro e bonito: adicionar, remover, listar
  e um botão que mostra a soma de 1 a 100 vinda de /api/soma
}
```
Rodando `cookie run app.cookiescript`: compila o nativo em C++, sobe o back em Python, serve o front em React, e abre sozinho `http://localhost:3000`.

## 6. Exemplo completo (clássico)
```cookiescript
lista = [1, 2, 3, 4, 5]
soma = 0
for item in lista {
    soma = math.somar(soma, item)
}

if soma > 10 {
    resultado = "soma grande: " + string.numero_para_texto(soma)
} else {
    resultado = "soma pequena"
}

filesystem.escrever_arquivo(caminho="resultado.txt", conteudo=resultado)
h = crypto.hash_sha256(dados=resultado)
```

## 7. Limites conhecidos
- O DeepSeek local vem ligado por padrão, mas é um modelo pequeno (`deepseek-coder-1.3b-instruct`); pedidos complexos podem sair incompletos. Pra mais qualidade: `DEEPSEEK_MODEL=deepseek-ai/deepseek-coder-6.7b-instruct` no `.env` (pede mais RAM).
- Front e estilo clássico não se misturam no mesmo arquivo — é um ou outro.
- Sem HTTPS/autenticação nos servidores locais (tudo HTTP puro em `localhost`).
- Sandbox dos nativos só funciona em Linux/Mac.

## 8. Testando que está tudo certo
```
pip install -r requirements-dev.txt
python3 -m pytest tests/ -v
```
E, se quiser confirmar a qualidade real da IA na sua máquina:
```
RUN_AI_TESTS=1 python3 -m pytest tests/test_ai_integration.py -v -s
```
