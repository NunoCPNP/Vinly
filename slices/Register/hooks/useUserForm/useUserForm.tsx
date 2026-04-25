import { usersTable } from "@/db/schema";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { zodResolver } from "@hookform/resolvers/zod";
import type { InferInsertModel } from "drizzle-orm";
import { useRouter } from "expo-router";
import type { TFunction } from "i18next";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner-native";
import { z } from "zod";

function createRegisterFormSchema(t: TFunction) {
  return z.object({
    firstName: z
      .string()
      .min(1, { message: t("register.validation_mandatory_field") }),
    lastName: z
      .string()
      .min(1, { message: t("register.validation_mandatory_field") }),
    username: z
      .string()
      .min(1, { message: t("register.validation_mandatory_field") }),
  });
}

export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterFormSchema>
>;

type NewUserRow = Omit<
  InferInsertModel<typeof usersTable>,
  "createdAt" | "updatedAt"
>;

export function useUserForm() {
  const router = useRouter();
  const { user, refetchUserProfile } = useAuth();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSchema = useMemo(() => createRegisterFormSchema(t), [t]);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
    },
  });

  const { control, formState, handleSubmit } = form;
  const { errors } = formState;

  async function createUser(values: RegisterFormValues) {
    setIsSubmitting(true);

    try {
      if (!user?.id || !user.email) {
        toast.error(t("register.register_failed"), {
          description: "Missing authenticated user context.",
        });
        return;
      }

      const newUser: NewUserRow = {
        id: user.id,
        firstName: values.firstName,
        lastName: values.lastName,
        email: user.email,
        username: values.username,
      };

      const { error: insertError } = await supabase
        .from("users")
        .insert(newUser);

      if (insertError) {
        if (insertError.code === "42501") {
          toast.error(t("register.register_failed"), {
            description: t("register.register_failed_description"),
          });

          return;
        }

        toast.error(t("register.register_failed"), {
          description: insertError.message,
        });

        return;
      }

      await refetchUserProfile();

      toast.success(t("register.registration_successful"));

      router.replace("/(tabs)");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    control,
    handleSubmit,
    createUser,
    isSubmitting,
    errors,
  };
}
