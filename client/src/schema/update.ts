import * as z from "zod";

export const updateSchema = z.object({
    name: z.string().min(3, { message: "Name must contain at least 3 characters" }).max(11, { message: "Name can contain at max 11 characters" }).trim(),
    email: z.string().email().nonempty(),
    password: z.string().min(6, { message: "password must contain at least 6 characters" }).optional().refine((val) => !val || val.length > 6, {
        message: "password must contain at least 6 character."
    }),
})