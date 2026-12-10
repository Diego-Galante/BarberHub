INSERT INTO users (name, email, phone, password, role) VALUES
    ('Diego', 'diego@gmail.com', '16992358391', '12345', 'CLIENT'),
    ('Roberto', 'roberto@gmail.com', '16992358392', '12345', 'CLIENT'),
    ('Claudio', 'claudio@gmail.com', '16992358393', '12345', 'CLIENT'),
    ('Diego', 'diego2@gmail.com', '16993402911', '1234', 'OWNER'),
    ('Bruno', 'bruno@gmail.com', '16993402912', '1234', 'OWNER');

INSERT INTO barbershops (name, email, phone, city, address, id_users) VALUES
    ('TwoBlack',  'twoblack@gmail.com', '1699267481', 'Ribeirão Preto', 'Rua Castelo Branco, 301', 4),   
    ('OldBarber',  'oldbarber@gmail.com', '1699267482', 'Serrana', 'Rua Floriano Peixoto, 301', 5);   

INSERT INTO professionals (name, id_barbershops) VALUES
    ('Carlos', 1);

INSERT INTO professionals (name, active, id_barbershops) VALUES
    ('Lucas', false, 2);
   
INSERT INTO professionals (name, id_barbershops) VALUES
    ('Tiago', 1);

INSERT INTO services (name, price, duration, id_barbershops ) VALUES
    ('Corte', 40, 30, 1),   
    ('Corte e Barba', 70, 60, 2);   

INSERT INTO business_hours (day_of_week, opens_at, closes_at, break_start, break_end, id_barbershops ) VALUES
    (1, '09:00:00', '17:00:00', '12:00:00', '13:00:00', 1),   
    (5, '07:00:00', '16:30:00', '12:00:00', '12:30:00', 2);  

INSERT INTO business_hours (day_of_week, opens_at, closes_at, id_barbershops ) VALUES
    (2, '12:00:00', '17:00:00', 1); 

INSERT INTO works (id_professionals, id_services) VALUES
    (1, 1),   
    (3, 1),   
    (2, 2);   

INSERT INTO blocks (id_barbershops, id_professionals, starts_at, ends_at, reason) VALUES
    (1, 1, '2026-12-15 00:00:00-03', '2026-12-18 00:00:00-03', 'Férias'),    
    (2, 2, '2027-01-01 00:00:00-03', '2027-01-03 00:00:00-03', 'Indisponibilidade');  

INSERT INTO blocks (id_barbershops, starts_at, ends_at, reason) VALUES 
     (1, '2026-12-24 00:00:00-03', '2026-12-26 00:00:00-03', 'Feriado');

INSERT INTO schedulings (starts_at, ends_at, cancel_reason, status, id_users, id_barbershops, id_services, id_professionals) VALUES 
     ('2026-12-21 15:00:00-03', '2026-12-21 15:30:00-03', 'Indisponibilidade da Barbearia', 'CANCELED', 1, 1, 1, 1 );

INSERT INTO schedulings (starts_at, ends_at, status, id_users, id_barbershops, id_services, id_professionals) VALUES 
     ('2026-12-14 15:00:00-03', '2026-12-14 15:30:00-03', 'SCHEDULED', 3, 1, 1, 1 ),
     ('2026-12-08 16:00:00-03', '2026-12-08 16:30:00-03', 'COMPLETED', 3, 1, 1, 1 );