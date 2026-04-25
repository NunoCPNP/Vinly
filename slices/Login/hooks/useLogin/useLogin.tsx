import { supabase } from "@/lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import type { TFunction } from "i18next";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { z } from "zod";

function createLoginFormSchema(t: TFunction) {
  return z.object({
    email: z.email({ message: t("login.validation_mandatory_field") }),
    password: z
      .string()
      .min(8, { message: t("login.validation_mandatory_field") }),
  });
}

export type LoginFormValues = z.infer<ReturnType<typeof createLoginFormSchema>>;

export function useLogin() {
  const router = useRouter();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSchema = useMemo(() => createLoginFormSchema(t), [t]);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { control, formState, handleSubmit } = form;
  const { errors } = formState;

  async function signInWithEmail(values: LoginFormValues) {
    setIsSubmitting(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error)
        toast.error(t("login.login_failed"), { description: error.message });

      toast.success(t("login.login_successful"));

      router.replace("/(tabs)");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    control,
    handleSubmit,
    signInWithEmail,
    isSubmitting,
    errors,
  };
}
