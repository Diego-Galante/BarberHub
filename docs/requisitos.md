# Requisitos - BarberHub

## 1. Atores
- **Cliente**: 
    - Pessoa que procura uma barbearia que cumpra suas exigências e que ofereça serviços de seu interesse.
    - Pode procurar barbearias com o campo de busca.
    - Pode ver e cancelar seus próprios agendamentos de serviços. (RN06) 
- **Dono da barbearia**: 
    - Pessoa que quer oferecer serviços de sua barbearia e gerenciar seus agendamentos.
    - Pode editar dados da barbearia, serviços e profissionais.
    - Pode ver e cancelar *(Com motivo ao cliente)* qualquer agendamento feito em sua barbearia.
    - Pode ter várias barbearias.
    - Não pode agendar serviços para clientes.
    - No MVP, o barbeiro (profissional) não acessa o sistema; ele é cadastrado e gerenciado pelo Dono.

## 2. Histórias de usuário
Formato: Como <ator>, quero <ação>, para <benefício>.

- US01 — Como dono, quero cadastrar minha barbearia, para que clientes possam me encontrar. **(MVP)**
- US02 — Como dono quero visualizar os agendamentos de cada dia para melhor organização e planejamento. **(MVP)**
- US03 — Como dono quero cadastrar serviços na minha barbearia para maior visualização dos clientes. **(MVP)**
- US04 — Como dono quero ter informações de contato do cliente que tem agendamento para caso de imprevistos/mudanças no serviço. **(MVP)**
- US05 — Como cliente quero procurar barbearias conforme localidade e nome para encontrar a barbearia melhor para mim. **(MVP)**
- US06 — Como cliente quero acessar meus agendamentos para melhor planejamento e gestão de tempo **(MVP)**
- US07 — Como cliente quero poder ter acesso a informações para contato da barbearia para tirar dúvidas  **(MVP)**
- US08 — Como cliente quero cancelar meu agendamento caso tenha imprevistos ou impossibilidade de comparecimento **(MVP)**
- US09 — Como dono quero promover minha barbearia com vídeos/imagens e disponibilidade de redes sociais **(Depois)**
- US10 — Como dono quero sistema de pagamento integrado já na hora do agendamento(opcional p/ o cliente) para maior segurança e rapidez no pagamento **(Depois)**
- US11 — Como dono quero ver avaliações dos clientes para saber onde melhorar **(Depois)**
- US12 — Como cliente quero avaliar barbearias para críticas ou elogios a barbearia **(Depois)**
- US13 — Como dono quero avaliar clientes para críticas ou elogios a atitudes do cliente **(Depois)**
- US14 — Como dono quero editar dados da minha barbearia para maior customização **(MVP)**
- US15 — Como dono quero cadastrar profissionais para divisão de tarefas e maior quantidade de escolha para o cliente **(MVP)**
- US16 — Como dono quero cadastrar horário de funcionamento para definir os horários de agendamentos **(MVP)**
- US17 — Como cliente quero poder agendar horário na barbearia de escolha para o pedido do serviço e melhor organização  **(MVP)**
- US18 — Como cliente quero pesquisar pela barbearia com filtros de acordo com preço, serviços, disponibilidade, avaliações e etc  **(Depois)**
- US19 - Como dono quero ter a opção de colocar pausas entre os horários de funcionamento para melhor organização e possibilidade de ter duas linhas de horário **(MVP)**
- US20 - Como dono quero bloquear um dia/horário da barbearia ou profissional para casos de indisponibilidade por alguma razão **(MVP)**

## 3. Regras de negócio
- RN01 — Um agendamento só pode ser feito dentro do horário de funcionamento.
- RN02 — Um agendamento não pode ser feito no passado.
- RN03 — Um agendamento só pode ser cancelado em até 2 horas antes do serviço agendado.**(Cliente)**
- RN04 — Uma barbearia não pode ser cadastrada sem informar: Localidade, Nome, Contato, Informações Pessoais do Dono.
- RN05 — Serviço não pode ser cadastrado sem informar: Preço, Nome, Profissional(is) designado(s), Tipo e Duração.
- RN06 — Dono pode ver todos os agendamentos da barbearia, o cliente apenas os dele (Vale para cancelamentos).
- RN07 — Um agendamento não pode se sobrepor sobre outro no calendário da barbearia se for com o mesmo profissional.
- RN08 — Um agendamento pode ser cancelado pelo dono sem restrições de tempo contando que ofereça motivo no cancelamento. **(Dono)**
- RN09 - Uma pausa no horário de funcionamento deve estar entre o horário final da primeira linha e o horário inicial da segunda linha. 
- RN10 - Não dá para agendar num horário bloqueado;
- RN11 - não dá para criar um bloqueio sobre agendamentos ativos (eles precisam ser cancelados antes).

## 4. Escopo
### MVP (entra agora)
- Cadastro/Login de Clientes/Donos
- Cadastro de Barbearia/Serviços
- Realização de Agendamentos
- Cancelamento de Agendamentos
- Visualizar Agendamentos
- Sistema de Procura de Barbearias (pesquisa simples por nome ou cidade)
- Sistema de pausa no horário de funcionamento
- Sistema de Bloqueio de barbearia/profissionais
### Depois (fora do MVP)
- Avaliações
- Pagamento Integrado
- Adição de vídeos/imagens na página da barbearia
- Pesquisa por filtros de preço, disponibilidade, avaliação e etc 
