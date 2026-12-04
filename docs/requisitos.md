# Requisitos - BarberHUb

## 1. Atores
- **Cliente**
- **Dono da barbearia**

## 2. Histórias de usuário
Formato: Como <ator>, quero <ação>, para <benefício>.

- US01 — Como dono, quero cadastrar minha barbearia, para que clientes possam me encontrar.
- US02 — Como dono quero visualizar os agendamentos de cada dia para melhor organização e planejamento
- US03 — Como dono quero cadastrar serviços na minha barbearia e modificar preço, descrição, logo, barbeiros e , se tiver, regra de agendamento para maior controle
- US04 — Como dono quero ter informações de contato do cliente que tem agendamento para caso de imprevistos/mudanças no serviço
- US05 — Como cliente quero procurar barbearias conforme localidade, preço, serviços e disponibilidade para encontrar a barbearia melhor para mim
- US06 — Como cliente quero acessar meus agendamentos para melhor planejamento e gestão de tempo
- US07 — Como cliente quero poder ter acesso a informações para contato da barbearia para tirar dúvidas  
- US08 — Como cliente quero cancelar meu agendamento caso tenha imprevistos ou impossibilidade de comparecimento
- US09 — Como dono quero promover minha barbearia com vídeos/imagens e disponibilidade de redes sociais
- US10 — Como dono quero sistema de pagamento integrado já na hora do agendamento(opcional p/ o cliente) para maior segurança e rapidez no pagamento 
- US10 — Como dono quero ver avaliações dos clientes para saber onde melhorar 
- US10 — Como cliente quero avaliar barbearias para críticas ou elogios a barbearia


## 3. Regras de negócio
- RN01 — Um agendamento só pode ser feito dentro do horário de funcionamento.
- RN02 — Um agendamento não pode ser feito no passado.
- RN03 — Um agendamento só pode ser cancelado com reembolso, caso já tivesse efetuado o pagamento, ou sem taxa em até 2 horas antes do serviço agendado.
- RN04 — Uma barbearia não pode ser cadastrada sem informar: Localidade, Nome, Contato, Informações Pessoais do Dono, Profissional e 1 Serviço no mínimo.
- RN05 — Serviço não pode ser cadastrado sem informar: Preço, Nome, Profissional(is) designado(s) e Tipo.
- RN06 — Dono pode ver todos os agendamentos da barbearia, o cliente apenas os dele.

## 4. Escopo
### MVP (entra agora)
- Cadastro/login de Clientes/Donos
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
