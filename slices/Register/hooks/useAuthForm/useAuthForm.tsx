import { supabase } from "@/lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TFunction } from "i18next";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { z } from "zod";

function createAuthFormSchema(t: TFunction) {
  return z
    .object({
      email: z.email({ message: t("register.validation_mandatory_field") }),
      password: z
        .string()
        .min(8, { message: t("register.validation_mandatory_field") }),
      confirmPassword: z
        .string()
        .min(8, { message: t("register.validation_mandatory_field") }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("register.validation_passwords_must_match"),
      path: ["confirmPassword"],
    });
}

export type AuthFormValues = z.infer<ReturnType<typeof createAuthFormSchema>>;

export type UseAuthFormProps = {
  setStep: (step: "auth" | "user") => void;
};

export function useAuthForm({ setStep }: UseAuthFormProps) {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formSchema = useMemo(() => createAuthFormSchema(t), [t]);

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const { control, formState, handleSubmit } = form;
  const { errors } = formState;

  async function registerWithEmail(values: AuthFormValues) {
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
      });

      if (error) {
        toast.error(t("register.register_failed"), {
          description: error.message,
        });

        return;
      }

      if (!data.session) {
        toast.error(t("register.register_failed"), {
          description:
            "Please confirm your email first, then sign in to finish your profile.",
        });

        return;
      }

      setStep("user");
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
