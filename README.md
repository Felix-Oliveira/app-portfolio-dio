# Projeto React Native - Portfólio Pessoal ⚛

## Descrição ✔

Este projeto é um aplicativo React Native que funciona como um portfólio
pessoal, destacando não apenas habilidades técnicas em desenvolvimento móvel,
mas também projetos práticos desenvolvidos.

## Navegação no Aplicativo

O aplicativo utiliza o React Navigation para gerenciar a navegação entre as
diferentes telas. A navegação é implementada através de um componente
`createBottomTabNavigator`, proporcionando uma experiência de navegação
por meio de abas na parte inferior da tela.

### Telas Principais 📱

#### Home

- A tela inicial do aplicativo, apresenta uma imagem de perfil, nome e título
  profissional.
- Oferece botões para acessar as redes sociais do desenvolvedor (LinkedIn,
  Instagram, GitHub).

#### Portfolio

- Exibe um portfólio pessoal com projetos desenvolvidos em React Native.
- Cada projeto é representado por um card com uma imagem e um overlay contendo o
  nome do projeto.
- Ao clicar em um projeto, o usuário é redirecionado para o repositório
  correspondente no GitHub.

#### Contato

- Permite aos usuários entrar em contato preenchendo um formulário.
- Realiza validação de entrada antes do envio.
- Exibe mensagens de erro em um Toast se o formulário não for preenchido
  corretamente.
- Após o envio bem-sucedido, exibe um Toast de confirmação e limpa o formulário.


## Instruções de Uso

- Clone este repositório.
- Instale as dependências utilizando npm install ou yarn install.
- Instale em seu celular o app expo go.
- Execute a aplicação com npx expo start.


