import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi.")
    .max(80, "Nama maksimal 80 karakter."),
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .max(120, "Email maksimal 120 karakter.")
    .pipe(z.email("Format email tidak valid.")),
  message: z
    .string()
    .trim()
    .min(10, "Pesan minimal 10 karakter.")
    .max(2000, "Pesan maksimal 2000 karakter."),
  /** jebakan spam: manusia tidak melihat dan tidak mengisinya */
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
