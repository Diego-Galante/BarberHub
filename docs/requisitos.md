# Requisitos - BarberHub

## 1. Atores
- **Cliente**: Pessoa que procura uma barbearia que cumpra suas exigeências e que ofereça serviços de seu interesse.
Pode procurar barbearias com o campo de busca.
Pode ver e cancelar seus próprios agendamentos de serviços. (RN06) 
- **Dono da barbearia**: Pessoa que quer oferecer serviços de sua barbearia e gerenciar seus agendamentos.
Pode editar dados da barberia, serviços e profissionais.
Pode ver e cancelar *(Com motivo ao cliente)* qualquer agendamento feito em sua barbearia.
Pode ter várias barbearias.
Não pode agendar serviços para clientes.

## 2. Histórias de usuário
Formato: Como <ator>, quero <ação>, para <benefício>.

- US01 — Como dono, quero cadastrar minha barbearia, para que clientes possam me encontrar. **(MVP)**
- US02 — Como dono quero visualizar os agendamentos de cada dia para melhor organização e planejamento. **(MVP)**
- US03 — Como dono quero cadastrar serviços na minha barbearia para maior visualização dos clientes. **(MVP)**
- US03/2 — Como dono quero editar dados da minha barbearia para maior customização **(MVP)**
- US03/3 — Como dono quero cadastrar profissionais para divisão de tarefas e maior quantidade de escolha para o cliente **(MVP)**
- US04 — Como dono quero ter informações de contato do cliente que tem agendamento para caso de imprevistos/mudanças no serviço. **(MVP)**
- US05 — Como cliente quero procurar barbearias conforme localidade, preço, serviços e disponibilidade para encontrar a barbearia melhor para mim. **(MVP)/(Depois)**
- US06 — Como cliente quero acessar meus agendamentos para melhor planejamento e gestão de tempo **(MVP)**
- US07 — Como cliente quero poder ter acesso a informações para contato da barbearia para tirar dúvidas  **(MVP)**
- US08 — Como cliente quero cancelar meu agendamento caso tenha imprevistos ou impossibilidade de comparecimento **(MVP)**
- US09 — Como dono quero promover minha barbearia com vídeos/imagens e disponibilidade de redes sociais **(Depois)**
- US10 — Como dono quero sistema de pagamento integrado já na hora do agendamento(opcional p/ o cliente) para maior segurança e rapidez no pagamento **(Depois)**
- US11 — Como dono quero ver avaliações dos clientes para saber onde melhorar **(Depois)**
- US12 — Como cliente quero avaliar barbearias para críticas ou elogios a barbearia **(Depois)**
- US13 — Como dono quero avaliar clientes para críticas ou elogios a atitudes do cliente

## 3. Regras de negócio
- RN01 — Um agendamento só pode ser feito dentro do horário de funcionamento.
- RN02 — Um agendamento não pode ser feito no passado.
- RN03 — Um agendamento só pode ser cancelado em até 2 horas antes do serviço agendado.
- RN04 — Uma barbearia não pode ser cadastrada sem informar: Localidade, Nome, Contato, Informações Pessoais do Dono.
- RN05 — Serviço não pode ser cadastrado sem informar: Preço, Nome, Profissional(is) designado(s) e Tipo.
- RN06 — Dono pode ver todos os agendamentos da barbearia, o cliente apenas os dele (Vale para cancelamentos).

## 4. Escopo
### MVP (entra agora)
- Cadastro de Clientes/Donos
- Cadastro de Barbearia/Serviços
- Realização de Agendamentos
- Cancelamento de Agendamentos
- Visualizar Agendamentos
- Sistema de Procura de Barbearias (pesquisa simples por nome ou cidade)
### Depois (fora do MVP)
- Avaliações
- Pagamento Integrado
- Adição de vídeos/imagens na página da barbearia
- Pesquisa por filtros de preço, disponibilidade, avaliação e etc 
