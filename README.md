# 🔊 API Conversora de Áudio Universal
## Traduzindo Áudio Mobile para a Web

Eu criei esta API para resolver um problema que me custou horas de desenvolvimento: a **incompatibilidade de formatos de áudio** entre gravações feitas em aplicativos móveis nativos (iOS/Android) e navegadores web.

Este projeto é a solução ideal para qualquer aplicação que precise de **mensagens de voz** ou uploads de áudio, garantindo que o que foi gravado no celular seja reproduzido perfeitamente na web (e vice-versa).

### 🎯 O Problema que Eu Resolvi

O áudio gravado em celulares frequentemente usa *codecs* modernos (ex: M4A/AAC) que o Safari, Chrome ou Firefox podem ter dificuldades em ler consistentemente. Minha API atua como um tradutor, pegando o formato problemático e o convertendo para um padrão universalmente suportado (como MP3).

### ⚙️ Stack e Ferramentas Essenciais

* **NestJS & TypeScript:** A fundação robusta e escalável da API.
* **FFmpeg (via `fluent-ffmpeg`):** O padrão da indústria para conversão de mídia, garantindo qualidade e compatibilidade.
* **`ffprobe`:** Utilizado para inspecionar o arquivo de áudio recebido e identificar seu formato original (um passo crucial antes da conversão).
* **Multer (Interceptor):** Para eu lidar com o *upload* de arquivos binários de forma eficiente e segura.

---

### 🚀 Para Começar (Instalação e Uso)

#### 1. Setup

1.  Clone este repositório.
2.  **Instale as dependências:**
    ```bash
    npm install 
    # ou yarn install
    ```
3.  Inicie o servidor em modo de desenvolvimento (padrão é porta 3300):
    ```bash
    npm run start:dev
    ```

#### 2. Como Usar (Endpoint)

A API espera um arquivo binário no formato `multipart/form-data`.

* **URL:** `/convert`
* **Método:** `POST`
* **Campo de Arquivo:** O nome do campo no seu `FormData` **deve ser** `audio`.

| Frontend (Exemplo) | Backend (NestJS) |
| :--- | :--- |
| `formData.append('audio', fileObject)` | `@UseInterceptors(FilesInterceptor('audio'))` |

* **Retorno:** A API retorna o áudio convertido em uma string **Base64**, pronta para ser usada no cliente:
    ```json
    {
        "success": true,
        "message": "Conversão para mp3 bem-sucedida!",
        "data": "SUFSRY4uLmJhc2U2NC51bml2ZXJzYWwuLi4=" // String Base64 do MP3
    }
    ```

---

### 💡 Arquitetura e Fluxo

Eu projetei este fluxo de trabalho para ser o mais confiável possível:

1.  O **Controller** recebe o arquivo binário.
2.  O **Service** determina o formato de entrada exato (ex: M4A).
3.  O **Service** armazena, converte (usando o FFmpeg para MP3) e então **limpa** os arquivos temporários.
4.  O **Controller** envia o resultado Base64 de volta para o cliente.

Dessa forma, a API permanece **sem estado** e segura para produção.
