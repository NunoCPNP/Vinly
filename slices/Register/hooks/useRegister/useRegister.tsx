import { supabase } from "@/lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { z } from "zod";

function createRegisterFormSchema(t: TFunction) {
  return z.object({
    email: z.email({ message: t("login.validation_mandatory_field") }),
    password: z
      .string()
      .min(8, { message: t("login.validation_mandatory_field") }),
  });
}

export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterFormSchema>
>;

export function useRegister() {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formSchema = useMemo(() => createRegisterFormSchema(t), [t]);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { control, formState, handleSubmit } = form;
  const { errors } = formState;

  async function registerWithEmail(values: RegisterFormValues) {
    setIsSubmitting(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
      });

      if (error)
        toast.error(t("register.register_failed"), {
          description: error.message,
        });
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    control,
    handleSubmit,
    registerWithEmail,
    isSubmitting,
    errors,
  };
}
