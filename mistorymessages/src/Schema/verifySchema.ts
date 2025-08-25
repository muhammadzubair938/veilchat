import { verify } from 'crypto'
import {z} from 'zod'

export const verfiSchema=z.object({
    code:z.string().max(6,'varification code must be 6 digit')
})