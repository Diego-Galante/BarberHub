const { z } = require('zod')

const registerSchema = z.object({
    name: z.string({error: 'Nome é obrigatório'}).min(2, 'Nome muito curto').max(30, 'Nome muito longo'),
    email: z.email({error: 'Email inválido'}),
    phone: z.string({error: 'Telefone inválido'}).regex(/^\d{11}$/),
    password: z.string({error: 'Senha é obrigatória'}).min(8, 'Senha muito curta'),
    role: z.enum(['CLIENT', 'OWNER'], {error: 'Role tem que ser CLIENT ou OWNER'})
})

module.exports = { registerSchema }