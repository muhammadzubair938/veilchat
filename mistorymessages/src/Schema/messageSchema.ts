import {z}  from 'zod'

export const messageSchema=z.object({
   content:z.string()
            .min(10,'message atleast 10 character')
            .max(10,'message morethan 200 character')
})