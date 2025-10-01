"use client";

import { useRouter } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Stepper, { Step } from "@/components/ui/stepper";

import {
  contactFormSchema,
  type Contact, // <- input shape, used by Stepper key/trigger typing
  type ContactSubmit, // <- output shape, used by onSubmit
} from "@/lib/contactSchema";
import TextInput from "./text-input";
import TextArea from "./textarea";


export default function ContactForm() {
  const router = useRouter();

  //       TFieldValues = Contact (input),   TContext = any,   TTransformedValues = ContactSubmit (output)
  const {
    register,
    handleSubmit,
    reset,
    trigger,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Contact, any, ContactSubmit>({
    resolver: zodResolver(contactFormSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      companyName: "",
      responsibleFullName: "",
      email: "",
      phone: "",
      website: "", // "" -> transformed to undefined by schema
    },
  });

  const stepFields: (keyof Contact)[][] = [
    ["companyName", "website"],
    ["responsibleFullName", "email"],
    ["phone"],
  ];

  const onSubmit: SubmitHandler<ContactSubmit> = async (data) => {
  // TODO: real API call later
  // await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) });
console.log(data);
  router.prefetch("/thank-you");
  router.push("/thank-you"); // no need to wait for any animation
};

  return (
    <form className="rounded-md " onSubmit={handleSubmit(onSubmit)}>
      <Stepper
        isSubmitting={isSubmitting}
        isSubmitSuccessful={isSubmitSuccessful}
        backButtonText="Prethodno"
        nextButtonText="Dalje"
        onReset={() => reset()}
        stepFields={stepFields as any}
        trigger={trigger as any}
        errors={errors as any}
        contentClassName="min-h-[298px]"
      >
        {/* Step 1 */}
        <Step>
          <div className="space-y-6">
            <h3 className="py-6 text-2xl md:text-4xl">
              <span className="font-semibold">Podaci o</span>{" "}
              <span className="text-primary font-semibold">firmi</span>
            </h3>
            <div className="space-y-12 ">
              <TextInput
                icon={"/icons/company.svg"}
                label="Naziv firme *"
                {...register("companyName")}
                error={errors.companyName?.message}
              />
              <TextInput
                icon={"/icons/website.svg"}
                label="Web stranica (opcionalno)"
                placeholder="example.com ili https://example.com"
                {...register("website")}
                error={errors.website?.message}
              />
            </div>
          </div>
        </Step>

        {/* Step 2 */}
        <Step>
          <div className="space-y-6">
            <h3 className="py-6 text-2xl md:text-4xl">
              <span className="font-semibold">Odgovorna</span>{" "}
              <span className="text-primary font-semibold">osoba</span>
            </h3>
            <div className="space-y-12">
              <TextInput
                icon={"/icons/user.svg"}
                label="Ime i prezime *"
                {...register("responsibleFullName")}
                error={errors.responsibleFullName?.message}
              />
              <TextInput
                icon={"/icons/email.svg"}
                label="Email adresa *"
                type="email"
                placeholder="ime.prezime@firma.com"
                {...register("email")}
                error={errors.email?.message}
              />
            </div>
          </div>
        </Step>

        {/* Step 3 */}
        <Step>
          <div className="space-y-6">
            <h3 className="py-6 text-2xl md:text-4xl">
              <span className="font-semibold">Kontakt</span>{" "}
              <span className="text-primary font-semibold">telefon</span>
            </h3>
            <div className="space-y-12">
              <TextInput
                icon={"/icons/phone.svg"}
                label="Broj telefona *"
                type="tel"
                placeholder="+387 61 123 456"
                {...register("phone")}
                error={errors.phone?.message}
              />
              <TextArea
                icon={"/icons/message.svg"}
                label="Poruka (opcionalno)"
                placeholder="Kako vam možemo pomoći?"
                textareaClassName="min-h-[200px]"
              />
            </div>
          </div>
        </Step>
      </Stepper>
    </form>
  );
}
