import { useTranslations } from "next-intl";

// Keep service and validation details out of user-facing messages.
export function useRequestError() {
  const t = useTranslations();
  return (status?: number) => {
    switch (status) {
      case 400:
        return t("common.invalid");
      case 401:
        return t("common.unauthorized");
      case 409:
        return t("profile.usernameTaken");
      case 422:
        return t("common.profileRequired");
      case 502:
        return t("common.aiError");
      default:
        return t("common.error");
    }
  };
}
