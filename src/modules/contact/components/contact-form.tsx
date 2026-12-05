"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "../actions";
import { contactSchema, type ContactInput } from "../contact.schema";

function FieldError({ message }: { message: string | undefined }) {
  if (!message) return null;
  return (
    <p role="alert" className="text-[13px] text-destructive">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [pending, startTransition] = React.useTransition();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit((values) => {
    startTransition(async () => {
      const result = await sendContactMessage(values);
      if (result.ok) {
        toast.success("Pesan terkirim. Terima kasih!");
        reset();
      } else {
        toast.error(result.message);
      }
    });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label>
          Nama
          <Input
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            {...register("name")}
          />
        </Label>
        <FieldError message={errors.name?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>
          Email
          <Input
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            {...register("email")}
          />
        </Label>
        <FieldError message={errors.email?.message} />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>
          Pesan
          <Textarea
            aria-invalid={errors.message ? true : undefined}
            {...register("message")}
          />
        </Label>
        <FieldError message={errors.message?.message} />
      </div>

      {/* jebakan spam: di luar layar, disembunyikan dari pembaca layar dan keyboard */}
      <div aria-hidden className="absolute left-[-9999px]">
        <label>
          Jangan diisi
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </label>
      </div>

      <Button type="submit" disabled={pending} className="w-fit">
        {pending && (
          <Loader2Icon
            size={16}
            aria-hidden
            className="animate-spin motion-reduce:animate-none"
          />
        )}
        Kirim pesan
      </Button>
    </form>
  );
}
