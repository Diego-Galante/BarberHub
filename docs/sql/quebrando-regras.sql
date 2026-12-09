-- PARTE A 
-- ATENÇÃO: cada comando aqui deve FALHAR de propósito.
-- Não rode o arquivo inteiro: selecione um comando por vez e aperte F5.

INSERT INTO users (name, email, phone, password, role) VALUES
    ('Ana', 'ana@gmail.com', '16992838201', '12345', 'PROFESSIONAL');
    --ERRO:  valor de entrada é inválido para enum role: "PROFESSIONAL"
    -- role não tem PROFESSIONAL

INSERT INTO users (name, email, phone, password, role) VALUES
    ('Diego', 'diego@gmail.com', '16992838201', '12345', 'CLIENT');
    --ERRO:  duplicar valor da chave viola a restrição de unicidade "users_email_key"
    -- Não pode email duplicado

INSERT INTO services (name, price, duration, id_barbershops) VALUES
    ('Corte', 40, 30, 800);
    --ERRO:  inserção ou atualização em tabela "services" viola restrição de chave estrangeira "services_id_barbershops_fkey"
    -- Não existe barbearia com id 800

INSERT INTO services (name, price, duration, id_barbershops) VALUES
    ('Corte e Barba', -90, 60, 1);
    --ERRO:  a nova linha da relação "services" viola a restrição de verificação "services_price_check"
    -- Não pode preço <= 0

INSERT INTO business_hours (day_of_week, opens_at, closes_at, id_barbershops) VALUES
    (7, '09:00:00', '17:00:00', 1);
    --ERRO:  a nova linha da relação "business_hours" viola a restrição de verificação "business_hours_day_of_week_check"
    -- Não tem dia da semana 7 pela convenção usada

INSERT INTO works (id_professionals, id_services) VALUES
    (1,1);
    --ERRO:  duplicar valor da chave viola a restrição de unicidade "works_id_professionals_id_services_key"
    -- A chave composta id_professionals e id_services é única

INSERT INTO business_hours (day_of_week, opens_at, closes_at, id_barbershops) VALUES
    (3, '19:00:00', '07:00:00', 1);
    --ERRO:  a nova linha da relação "business_hours" viola a restrição de verificação "business_hours_check"
    -- Não pode ter um horário de abertura mais tarde que um de fechamento

INSERT INTO business_hours (day_of_week, opens_at, closes_at, break_start, id_barbershops) VALUES
    (1, '09:00:00', '17:00:00', '12:00:00', 2);
    --ERRO:  a nova linha da relação "business_hours" viola a restrição de verificação "business_hours_check2"
    -- Uma pausa tem que ter final

INSERT INTO blocks (id_barbershops, id_professionals, starts_at, ends_at, reason) VALUES
    (1, 1, '2026-12-12 19:00:00-03', '2026-12-12 06:00:00-03', 'Férias');
    --ERRO:  a nova linha da relação "blocks" viola a restrição de verificação "blocks_check"
    -- A data de começo de um block não pode estar mais adiantada do que a de final

UPDATE services SET price = 0 WHERE id_services = 1;
--ERRO:  a nova linha da relação "services" viola a restrição de verificação "services_price_check"
-- Os checks também funcionam no UPDATE


-- PARTE B
-- Banco aceita pois a verificação vai ser feita no código
INSERT INTO works (id_professionals, id_services) VALUES
    (1,2);
    --Query returned successfully
    -- Um profissional não pode fazer um serviço de outra barbearia, contudo o banco deixa pois será tratado no código

INSERT INTO schedulings (starts_at, ends_at, status, id_users, id_barbershops, id_services, id_professionals) VALUES 
    ('2026-12-13 15:00:00-03', '2026-12-13 15:30:00-03', 'SCHEDULED', 3, 1, 1, 1 );
    --Query returned successfully
    -- Um agendamento não pode ser feito em um dia que a barbearia não abre, contudo o banco deixa pois será tratado no código

INSERT INTO schedulings (starts_at, ends_at, status, id_users, id_barbershops, id_services, id_professionals) VALUES 
    ('2026-12-18 15:20:00-03', '2026-12-18 15:50:00-03', 'SCHEDULED', 3, 2, 1, 1);
    --Query returned successfully
    -- Um agendamento de um barbeiro não sobrepõe outro agendamento dele, contudo o banco deixa pois será tratado no código

INSERT INTO barbershops (name, email, phone, city, address, id_users) VALUES
    ('Pedros Barbearia',  'pedros@gmail.com', '1699267483', 'Cravinhos', 'Rua General Deodoro, 400', 1);
    -- Query returned successfully
    -- Uma barbearia não pode pertencer feito a um cliente, contudo o banco deixa pois será tratado no código

-- PARTE C
-- Testando DELETE e os ON CASCADE/RESTRICT


DELETE FROM users WHERE id_users = 4;
--ERRO:  atualização ou exclusão em tabela "barbershops" viola restrição de chave estrangeira "schedulings_id_barbershops_fkey" em "schedulings"
-- Não pode deletar o dono de uma barbearia enquanto não excluir ela, e a barbearia não pode ser excluída enquanto tem agendamentos