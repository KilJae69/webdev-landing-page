import { z } from "zod";

/** Letters (any locale) with optional ' or - inside words */
const lettersWord = /^[\p{L}'-]+$/u;

function normalizeUrlMaybe(value: string) {
  const v = value.trim();
  if (!v) return undefined;
  if (/^https?:\/\//i.test(v)) return v;
  return `https://${v}`;
}

export const contactFormSchema = z.object({
  companyName: z.string().trim().min(2, "Unesite naziv firme."),
  responsibleFullName: z
    .string()
    .trim()
    .min(3, "Unesite puno ime i prezime.")
    .refine((v) => {
      const parts = v.split(/\s+/).filter(Boolean);
      if (parts.length < 2) return false;
      return parts.every((p) => p.length >= 2 && lettersWord.test(p));
    }, { message: "Unesite ime i prezime (najmanje dvije riječi)." }),
  email: z.string().trim().min(1, "Email adresa je obavezna.").email("Unesite važeću email adresu."),
  phone: z
  .string()
  .trim()
  .min(1, "Broj telefona je obavezan.")
  // ✅ use .regex, not .refine with a RegExp
  .regex(/^[+0-9 ()-]+$/, "Dozvoljeni su brojevi, +, razmaci, zagrade i crtice.")
  .refine((v) => {
    const digits = v.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  }, { message: "Unesite važeći broj telefona (7–15 cifara)." }),
  website: z
    .string()
    .trim()
    .transform((v) => normalizeUrlMaybe(v)) // transform first
    .optional()
    .refine((v) => {
      if (v === undefined) return true;
      try {
        const u = new URL(v);
        const parts = u.hostname.split(".");
        return parts.length >= 2 && parts.at(-1)!.length >= 2;
      } catch {
        return false;
      }
    }, { message: "Unesite važeći URL (npr. https://example.com ili example.com)." }),
});


export type Contact = z.input<typeof contactFormSchema>;      // input shape (what RHF fields have)
export type ContactSubmit = z.output<typeof contactFormSchema>; // output after transforms (what onSubmit receives)
