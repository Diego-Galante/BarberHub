# Diagrama de classes / modelo de dados

![Diagrama do BarberHub](der.png)

## Relacionamentos
- **User (dono) 1:N BarberShop:** um dono possui várias barbearias; cada barbearia pertence a um único dono.
- **User (cliente) 1:N Scheduling:** um cliente possui vários agendamentos; cada agendamento pertence a um único cliente.
- **Service 1:N Schedulling:** um serviço é escolhido em vários agendamentos; cada agendamento refere-se a um único serviço.
- **Professional 1:N Scheduling:** um profissional possui vários agendamentos; cada agendamento pertence a um único profissional.
- **BarberShop 1:N Professional:** uma barbearia possui vários profissionais; cada profissional pertence a uma única barbearia.
- **BarberShop 1:N Service:** uma barbearia possui vários serviços; cada serviço pertence a uma única barbearia.
- **BarberShop 1:N Scheduling:** uma barbearia possui vários agendamentos; cada agendamento pertence a uma única barbearia.
- **BarberShop 1:N BusinessHours:** uma barbearia possui vários horários de funcionamento; cada horário de funcionamento pertence a uma única barbearia.
- **Professional N:N Service:** um profissional realiza vários serviços; cada serviço é realizado por vários profissionais.
- **Professional 1:N Block:** um profissional pode ter várias folgas/imprevistos; cada bloqueio é de um profissional
- **BarberShop 1:N Block:** uma barbearia pode fechar em vários dias não típicos; cada bloqueio é de uma barbearia

## Enumerações
- **Role:** 
    - CLIENT: cliente do sistema
    - OWNER: dono da barbearia
- **Status:**
    - SCHEDULED:  não concluído ainda
    - COMPLETED:  já finalizado
    - CANCELED: agendamento cancelado
## Decisões
- Price é Decimal por não apresentar certas inconsistências na hora de somar valores como: 0.1 + 0.2 = 0.30000000000000004
- EndsAt no Scheduling é melhor pois caso seja calculado na hora a partir do StartsAt e Duration(Service) pode dar conflito de horários de agendamento caso haja uma alteração na duração do serviço.
- No DayOfWeek é utilizada a convenção de que o número 0 representa o Domingo e o 6 seria o sábado, sendo assim os outros dias da semana seguindo a ordem: 1 - segunda-feira, 2 - terça-feira ...
- Client e Owner viraram um User só por apresentarem os mesmas informações na hora do cadastro, logo muda apenas a Role que vão atuar dentro do sistema
- Block foi adicionado para proporcionar ao dono maior controle sobre o horário de funcionamento da barbearia