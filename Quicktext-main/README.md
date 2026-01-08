# QuickText QA

QuickText QA é uma extensão para Google Chrome desenvolvida para otimizar o fluxo de trabalho de analistas de QA, permitindo copiar templates de mensagens padronizadas com apenas um clique, aplicando automaticamente o nome do usuário configurado.

## Funcionalidades

- Inserção e armazenamento local do nome do usuário
- Categorização de templates (Approved, Rejected, ShopApp)
- Feedback visual por cores de acordo com o status (Verde, Vermelho, Azul)
- Substituição dinâmica da tag {user_name} em todos os templates
- Cópia automática para a área de transferência ao clicar
- Fechamento automático do popup após a cópia para maior agilidade

### Como funciona

1. O usuário informa seu nome e o salva localmente via chrome.storage
2. A extensão carrega os templates a partir de um arquivo JSON centralizado
3. Ao clicar em um card de template, a extensão identifica a tag {user_name}
4. O texto é processado, copiado para o clipboard e a janela é fechada

### Como usar

1. Clique no ícone da extensão na barra de ferramentas do Chrome
2. Insira seu nome de usuário e clique em Save
3. Para apagar ou alterar o nome salvo, clique em Clear
4. Escolha o card do template desejado (ex: Approved, Athena Fail, etc.)
5. O texto será copiado e estará pronto para ser colado no Jira ou comunicadores

### Estrutura do Projeto
├── manifest.json
├── popup.html
├── popup.js
├── popup.css
├── templates.json
├── icons/
│   └── icon.png
└── README.md

### Descrição dos Arquivos

manifest.json: Define as configurações da extensão (Manifest V3), permissões de storage e clipboard, e ícones.
popup.html: Estrutura da interface do usuário, contendo o input de nome e o container onde os templates são renderizados.
popup.css: Estilos visuais focados em UX, com cores específicas para cada categoria e efeitos de hover/feedback.
popup.js: Lógica principal da extensão:
- Persistência do nome do usuário
- Fetch e renderização dinâmica dos templates a partir do JSON
- Lógica de substituição de strings e manipulação da área de transferência
templates.json: Arquivo de dados que contém todos os IDs, labels e os textos completos dos templates.

### Padrão de Cores (Categorias)

- Approved: Background Verde (#b0f2c2)
- Rejected: Background Vermelho (#ff7c70)
- ShopApp: Background Azul (#b0d3f2)

### Tecnologias Utilizadas

JavaScript (Vanilla JS)
HTML5
CSS3 (Custom Properties / Flexbox)
Chrome Extensions API (Manifest V3)

### Permissões Utilizadas

storage : Utilizada para salvar o nome do usuário localmente.
clipboardWrite : Necessária para permitir que a extensão escreva textos na área de transferência.

### Observações

- A extensão formata automaticamente os títulos das seções (ex: "shopapp" vira "ShopApp")
- Templates que contenham as palavras "rejected" ou "fail" no ID são forçados visualmente para a cor vermelha
- O popup fecha automaticamente 1 segundo após a cópia para garantir fluidez no trabalho

*------------------------------------------------------*

# English version

# QuickText QA

QuickText QA is a Google Chrome extension developed to optimize the QA analyst workflow, allowing the copy of standardized message templates with just one click, automatically applying the configured username.

## Features

- Local insertion and storage of the username
- Template categorization (Approved, Rejected, ShopApp)
- Visual color feedback based on status (Green, Red, Blue)
- Dynamic replacement of the {user_name} tag in all templates
- Automatic copy to clipboard upon clicking
- Automatic popup closing after copying for increased speed

### How it works

1. The user enters their name and saves it locally via chrome.storage
2. The extension loads templates from a centralized JSON file
3. When clicking on a template card, the extension identifies the {user_name} tag
4. The text is processed, copied to the clipboard, and the window is closed

### How to use

1. Click on the extension icon in the Chrome toolbar
2. Enter your username and click Save
3. To delete or change the saved name, click Clear
4. Choose the desired template card (e.g., Approved, Athena Fail, etc.)
5. The text will be copied and ready to be pasted into Jira or messaging tools

### Project Structure

├── manifest.json
├── popup.html
├── popup.js
├── popup.css
├── templates.json
├── icons/
│   └── icon.png
└── README.md

### File Description

manifest.json: Defines the extension settings (Manifest V3), storage and clipboard permissions, and icons.
popup.html: Structure of the user interface, containing the name input and the container where templates are rendered.
popup.css: Visual styles focused on UX, with specific colors for each category and hover/feedback effects.
popup.js: Main logic of the extension:
- Username persistence
- Dynamic fetch and rendering of templates from JSON
- String replacement logic and clipboard manipulation
templates.json: Data file containing all IDs, labels, and the full text of the templates.

### Color Standard (Categories)

- Approved: Green background (#b0f2c2)
- Rejected: Red background (#ff7c70)
- ShopApp: Blue background (#b0d3f2)

### Technologies Used

JavaScript (Vanilla JS)
HTML5
CSS3 (Custom Properties / Flexbox)
Chrome Extensions API (Manifest V3)

### Permissions Used

storage: Used to save the username locally.
clipboardWrite: Required to allow the extension to write text to the clipboard.

### Notes

- The extension automatically formats section titles (e.g., "shopapp" becomes "ShopApp")
- Templates containing the words "rejected" or "fail" in the ID are visually forced to the red color
- The popup closes automatically 1 second after copying to ensure workflow fluidity