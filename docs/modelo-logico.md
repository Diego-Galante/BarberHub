# Tabelas Primitivas
- Users(**id_users**, name, email, phone, password, role)
- BarberShops(**id_barbershops**, name, email, phone, city, address)
- Professionals(**id_professionals**, name, active)
- Services(**id_services**, name, price, duration, image_url)
- Scheduling(**id_scheduling**, starts_at, ends_at, cancel_reason, status)
- BusinessHours(**id_businesshours**, day_of_week, opens_at, closes_at)
## Relacionamento N:N
### Professionals N:N Services
Iremos criar uma outra tabela com chaves primárias de Services e Professionals
- Work(*id_work*,***id_professionals***, ***id_services***)
    *id_professionals* referencia Professionals
    *id_services* referencia Services

## Relacionamentos 1:N
### Users 1:N BarberShops
Iremos modificar a tabela BarberShops inserindo a chave primária de Users
- BarberShops(**id_barbershops**, name, email, phone, city, address, ***id_users***)
    ***id_users**** referencia Users
### Users 1:N Scheduling
Iremos modificar a tabela Scheduling inserindo a chave primária de Users
- Scheduling(**id_scheduling**, starts_at, ends_at, cancel_reason, status, ***id_users***)
    ***id_users*** referencia Users
### BarberShops 1:N Scheduling
Iremos modificar a tabela Scheduling inserindo a chave primária de BarberShops
- Scheduling(**id_scheduling**, starts_at, ends_at, cancel_reason, status, ***id_users***, ***id_barbershops***)
    ***id_barbershops*** referencia BarberShops
### Services 1:N Scheduling
Iremos modificar a tabela Scheduling inserindo a chave primária de Services
- Scheduling(**id_scheduling**, starts_at, ends_at, cancel_reason, status, ***id_users***,        ***id_barbershops***, ***id_services***)
    ***id_services*** referencia Services
### Professionals 1:N Scheduling
Iremos modificar a tabela Scheduling inserindo a chave primária de Professionals
- Scheduling(**id_scheduling**, starts_at, ends_at, cancel_reason, status, ***id_users***,        ***id_barbershops***, ***id_services***, ***id_professionals***)
    ***id_professionals*** referencia Professionals
### BarberShops 1:N Services
Iremos modificar a tabela Services inserindo a chave primária de BarberShops
- Services(**id_services**, name, price, duration, image_url, ***id_barbershops***)
    ***id_barbershops*** referencia BarberShops
### BarberShops 1:N BusinessHours
Iremos modificar a tabela BusinessHours inserindo a chave primária de BarberShops
- BusinessHours(**id_businesshours**, day_of_week, opens_at, closes_at, ***id_barbershops***)
    ***id_barbershops*** referencia BarberShops
### BarberShops 1:N Professionals
Iremos modificar a tabela Professionals inserindo a chave primária de BarberShops
- Professionals(**id_professionals**, name, active,***id_barbershops***)
    ***id_barbershops*** referencia BarberShops

# Tabelas Finais
- Users(**id_users**, name, email, phone, password, role)
- BarberShops(**id_barbershops**, name, email, phone, city, address, ***id_users***)
- Professionals(**id_professionals**, name, active,***id_barbershops***)
- Services(**id_services**, name, price, duration, image_url, ***id_barbershops***)
- Scheduling(**id_scheduling**, starts_at, ends_at, cancel_reason, status, ***id_users***,        ***id_barbershops***, ***id_services***, ***id_professionals***)
- BusinessHours(**id_businesshours**, day_of_week, opens_at, closes_at, ***id_barbershops***)
- Work(**id_work**,***id_professionals***, ***id_services***)

# Tipos e restrições
#### Users
(
        **id_users**(PK): SERIAL NOT NULL UNIQUE, 
        name: VARCHAR(255) NOT NULL,
        email: VARCHAR(255) NOT NULL UNIQUE, 
        phone: VARCHAR(255) NOT NULL UNIQUE, 
        password: TEXT NOT NULL, 
        role: Role NOT NULL
);

#### BarberShops
(
        **id_barbershops**(PK): SERIAL NOT NULL UNIQUE, 
        name: VARCHAR(255) NOT NULL, 
        email: VARCHAR(255) UNIQUE NOT NULL, 
        phone: VARCHAR(255) NOT NULL, 
        city: VARCHAR(255) NOT NULL, 
        address: VARCHAR(255) NOT NULL, 
        ***id_users***(FK): INT NOT NULL REFERENCES users(id_users) ON DELETE CASCADE
)

#### Professionals
(
        **id_professionals**(PK): SERIAL NOT NULL UNIQUE, 
        name: VARCHAR(255) NOT NULL, 
        active: BOOLEAN NOT NULL DEFAULT True,
        ***id_barbershops***(FK): INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE
)

#### Services
(
        **id_services**(PK): SERIAL NOT NULL UNIQUE, 
        name: VARCHAR(200) NOT NULL, 
        price: DECIMAL(10,2) NOT NULL CHECK (price > 0), 
        duration: INTEGER NOT NULL CHECK (duration > 0), 
        image_url: TEXT, 
        ***id_barbershops***(FK): INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE
)

#### Scheduling
(
        **id_scheduling**(PK):SERIAL NOT NULL UNIQUE, 
        starts_at: TIMESTAMPTZ NOT NULL, 
        ends_at: TIMESTAMPTZ NOT NULL, 
        cancel_reason: TEXT, 
        status: Status NOT NULL, 
        ***id_users***(FK): INT NOT NULL REFERENCES users(id_users) ON DELETE RESTRICT,
        ***id_barbershops***(FK): INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE RESTRICT, 
        ***id_services***(FK): INT NOT NULL REFERENCES services(id_services) ON DELETE RESTRICT,
        ***id_professionals***(FK): INT NOT NULL REFERENCES professionals(id_professionals) ON DELETE RESTRICT,
        CHECK ( starts_at < ends_at)
)

#### BusinessHours
(
        **id_businesshours**(PK): SERIAL NOT NULL UNIQUE, 
        day_of_week: INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), 
        opens_at: TIME NOT NULL, 
        closes_at: TIME NOT NULL, 
        ***id_barbershops***(FK): INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE,
        UNIQUE (id_barbershops, day_of_week),
        CHECK (opens_at < closes_at)
)

#### Work
(
        **id_work**(PK): SERIAL NOT NULL UNIQUE,
        ***id_professionals***(FK): INT NOT NULL REFERENCES professionals(id_professionals) ON DELETE CASCADE, 
        ***id_services***(FK): INT NOT NULL REFERENCES services(id_services) ON DELETE CASCADE,
        UNIQUE(id_professionals, id_services)
)


# Decisões
- O id_babershops foi inserido no Scheduling por ser uma relação N:1 logo é mais simples guardar o id_barbershops no Scheduling do que uma lista com todos os agendamentos em BarberShop, além de facilitar as consultas dos agendamentos de uma barbearia, já que se não tivesse a consulta teria que seguir um "caminho" pelos profissionais da barbearia
- O UNIQUE em barbershops.email/users.phone/users.email foram de propósito para não haver usuários/barbearias com as mesmas informações e para evitar a criação de várias contas com  o mesmo endereço email ou telefone
- o barbershops.name não é UNIQUE pois pode haver uma rede de barbearias que atendem em diferentes lugares
- Role vai ter dois enumerações: Client, Owner
- Status vai ter três enumerações: Completed, Canceled, Scheduled 

