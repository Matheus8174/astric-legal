# POLÍTICA DE PRIVACIDADE — ASTRIC

**Última atualização: 26 de dezembro de 2026**

## 1. Introdução

Esta Política de Privacidade estabelece as condições de coleta, utilização, armazenamento, tratamento e proteção dos dados pessoais dos usuários do Astric.

O Astric é um aplicativo desenvolvido para dispositivos Roku que permite aos usuários assistir, por streaming, a vídeos disponíveis nos canais vinculados às suas próprias contas do Telegram.

O serviço é administrado por **Matheus Santos Araújo da Silva**, pessoa física, doravante denominado Controlador.

Ao utilizar o Astric, o usuário declara estar ciente das práticas de tratamento de dados descritas nesta Política.

## 2. Dados pessoais coletados

Para disponibilizar e manter o funcionamento do serviço, o Astric coleta e processa as seguintes categorias de informações:

### 2.1. Dados de cadastro

- Endereço de e-mail.
- Informações necessárias à identificação e administração da conta.
- Informações relacionadas à assinatura e ao acesso ao serviço.

### 2.2. Dados da conta Telegram

Para estabelecer a integração com o Telegram, são coletados e armazenados:

- Número de telefone associado à conta Telegram.
- Telegram User ID.
- Session String de autenticação.
- Informações dos canais disponíveis na conta do usuário.
- Identificadores, títulos e metadados dos vídeos.

### 2.3. Dados técnicos e de autenticação

O Astric também processa:

- Endereço IP associado às sessões de autenticação.
- Cookies de sessão.
- Tokens e identificadores utilizados para autenticação.
- Informações técnicas necessárias à manutenção das sessões.

As sessões de autenticação do Astric são gerenciadas pelo Better Auth e possuem prazo de validade configurado de até 365 dias.

### 2.4. Dados de pagamento

O Astric utiliza pagamentos por PIX ou transferência bancária.

Informações necessárias para identificar, confirmar e administrar os pagamentos poderão ser processadas, incluindo informações de identificação da transação e dados fornecidos pelo usuário.

Os dados bancários e financeiros são tratados conforme a necessidade de confirmação e administração das assinaturas.

## 3. Finalidades do tratamento

Os dados pessoais são utilizados para as seguintes finalidades:

- Criar e administrar contas de usuários.
- Autenticar usuários e manter suas sessões ativas.
- Conectar o Astric às contas Telegram fornecidas pelos usuários.
- Identificar os canais disponíveis nas contas conectadas.
- Consultar e organizar informações dos vídeos.
- Disponibilizar a transmissão dos vídeos por streaming.
- Gerenciar assinaturas e controlar o acesso às funcionalidades pagas.
- Confirmar pagamentos.
- Prestar suporte técnico e administrativo.
- Proteger a integridade e o funcionamento do serviço.

O tratamento será realizado de acordo com as bases legais aplicáveis, incluindo execução de contrato, cumprimento de obrigações legais, legítimo interesse e consentimento, quando cabível.

## 4. Integração com o Telegram

O Astric exige que o usuário forneça sua própria conta Telegram para utilizar o serviço.

O aplicativo não fornece contas Telegram nem cria contas em nome dos usuários.

A integração permite que o Astric identifique os canais disponíveis na conta conectada e disponibilize os respectivos vídeos para reprodução.

O acesso é limitado aos canais e conteúdos que podem ser acessados pela conta Telegram fornecida pelo próprio usuário.

### 4.1. Armazenamento da Session String

A Session String é uma credencial técnica que permite manter uma sessão autenticada na conta Telegram do usuário.

Para possibilitar o funcionamento contínuo da integração, essa credencial é armazenada no banco de dados do Astric.

A proteção dessa informação utiliza criptografia **AES-256-GCM**.

A chave criptográfica é mantida em uma variável de ambiente separada do banco de dados, não sendo armazenada junto à credencial criptografada.

A Session String é utilizada exclusivamente para as operações necessárias à integração com o Telegram.

O usuário reconhece que essa credencial permite manter uma sessão de acesso à sua conta e que seu comprometimento poderá representar riscos à segurança da conta Telegram.

## 5. Armazenamento e transmissão dos vídeos

O Astric não realiza o armazenamento permanente dos arquivos originais de vídeo em seus servidores.

O funcionamento ocorre da seguinte maneira:

1. O Astric consulta os canais disponíveis na conta Telegram conectada.
2. Os metadados e identificadores dos vídeos são armazenados no banco de dados.
3. Quando o usuário seleciona um vídeo, o backend disponibiliza uma rota de streaming.
4. O conteúdo é obtido do Telegram e transmitido ao dispositivo Roku.

O armazenamento de metadados tem como finalidade organizar os conteúdos e permitir sua localização e reprodução.

Os arquivos de vídeo propriamente ditos não são mantidos permanentemente pelo Astric.

## 6. Cookies e sessões

O Astric utiliza mecanismos de autenticação e gerenciamento de sessões por meio do Better Auth.

Esses mecanismos utilizam cookies e tokens técnicos para:

- Manter o usuário autenticado.
- Reconhecer sessões válidas.
- Controlar o acesso às funcionalidades do aplicativo.
- Proteger os recursos associados à conta.

A validade configurada das sessões é de até 365 dias, sujeita às condições de expiração, encerramento ou invalidação da sessão.

Esses mecanismos são necessários para o funcionamento do serviço.

## 7. Compartilhamento de dados e serviços de terceiros

O Astric não comercializa, aluga ou compartilha intencionalmente os dados pessoais dos usuários com terceiros para fins publicitários ou comerciais.

Entretanto, a operação do serviço depende de plataformas externas:

**Telegram:** plataforma de origem dos canais, vídeos e serviço de autenticação utilizado na integração.

**Render:** provedor de hospedagem responsável pela infraestrutura backend do Astric.

**WhatsApp:** canal de comunicação utilizado para atendimento, suporte e criação de contas.

**Roku:** plataforma na qual o aplicativo é disponibilizado e executado.

Esses serviços poderão processar informações técnicas e dados necessários ao funcionamento de suas respectivas funcionalidades, conforme suas próprias políticas e condições.

O processamento realizado por esses provedores não significa que o Astric comercialize os dados pessoais dos usuários.

## 8. Armazenamento e transferência internacional

O backend do Astric é hospedado na infraestrutura da Render.

Considerando que o serviço pode ser utilizado por pessoas de diferentes países, poderá ocorrer tratamento ou transferência internacional de dados pessoais, dependendo da localização da infraestrutura e dos serviços envolvidos.

Essas operações deverão observar os requisitos legais aplicáveis, incluindo a LGPD e, quando pertinente, as regulamentações de proteção de dados dos países em que o serviço é oferecido.

## 9. Segurança das informações

O Astric adota medidas técnicas para proteger as informações armazenadas, incluindo:

- Criptografia AES-256-GCM para a Session String do Telegram.
- Armazenamento da chave criptográfica em variável de ambiente separada do banco de dados.
- Gerenciamento de sessões por meio do Better Auth.
- Controle de autenticação para acesso às funcionalidades do serviço.

Apesar das medidas implementadas, nenhum sistema conectado à internet pode ter sua segurança garantida de maneira absoluta.

O Astric não mantém atualmente um sistema próprio de logs de atividades individuais dos usuários. Entretanto, informações técnicas, como endereços IP associados às sessões, são armazenadas conforme descrito nesta Política.

## 10. Retenção e exclusão dos dados

Os dados pessoais são mantidos enquanto forem necessários para a prestação do serviço, administração da conta, execução da assinatura e cumprimento de obrigações legais.

Quando o usuário desconecta sua conta Telegram ou solicita o encerramento de sua conta no Astric, os metadados associados aos canais e vídeos são excluídos.

A exclusão de contas e dados pessoais deverá ser solicitada diretamente ao suporte.

Atualmente, o aplicativo não oferece uma funcionalidade de exclusão de conta diretamente pela interface.

As solicitações de exclusão serão avaliadas e processadas, observadas as obrigações legais de conservação e eventuais necessidades legítimas de retenção.

## 11. Direitos dos titulares

Nos termos da Lei Geral de Proteção de Dados Pessoais (LGPD), os usuários poderão exercer seus direitos, incluindo:

- Confirmação da existência de tratamento de dados.
- Acesso aos dados pessoais.
- Correção de dados incompletos, inexatos ou desatualizados.
- Solicitação de anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a legislação.
- Solicitação de portabilidade, quando aplicável.
- Eliminação dos dados tratados com consentimento, observadas as exceções legais.
- Informação sobre o compartilhamento de dados.
- Revogação do consentimento, quando essa for a base legal utilizada.

As solicitações poderão ser realizadas pelos canais de atendimento informados nesta Política.

## 12. Privacidade de crianças e adolescentes

O Astric não estabelece uma idade mínima própria para utilização do serviço.

Entretanto, o tratamento de dados de crianças e adolescentes deverá observar as disposições legais aplicáveis, incluindo as regras específicas de proteção e o melhor interesse desses titulares.

Quando exigido pela legislação, a utilização deverá ocorrer mediante participação ou autorização dos responsáveis legais.

## 13. Alterações nesta Política

Esta Política poderá ser atualizada para refletir alterações nas funcionalidades, infraestrutura, práticas de tratamento de dados ou exigências legais.

Alterações relevantes poderão ser comunicadas por meio dos canais de comunicação disponíveis.

A versão vigente será aquela disponibilizada pelos canais oficiais do Astric.

## 14. Legislação aplicável

Para usuários localizados no Brasil, esta Política será interpretada conforme a legislação brasileira, especialmente:

- Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).
- Lei nº 8.078/1990 (Código de Defesa do Consumidor), quando aplicável.
- Demais normas pertinentes.

Para usuários internacionais, poderão ser aplicáveis as normas de proteção de dados e privacidade das respectivas jurisdições.

## 15. Contato e solicitações

Para dúvidas, solicitações relacionadas à privacidade, exercício de direitos ou exclusão de dados pessoais, entre em contato:

**Controlador:** Matheus Santos Araújo da Silva

**Aplicativo:** Astric

**E-mail:** souzamatheus8174@gmail.com

**WhatsApp:** +55 73 98248-7173

**Horário de atendimento:** das 13h às 21h.
