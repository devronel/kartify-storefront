import { notFound } from "next/navigation";
import { apiServer } from "@/lib/api-server";
import TokenExpired from "@/components/auth/verify-email/token-expired";
import TokenAlreadyConsumed from "@/components/auth/verify-email/token-already-consumed";
import { isAxiosError } from "@/lib/api-client";
import { ApiError } from "@/types/api-error";
import VerifyEmailAddress from "@/components/auth/verify-email/verify-email-address";

export const metadata = {
  title: "Verify Email",
  description: "Verify your Kartify account email address",
};


type Props = {
  searchParams: Promise<{
    token?: string;
  }>;
};

export default async function VerifyEmail({ searchParams }: Props) {
  
  const { token } = await searchParams;

  if(!token){
    notFound();
  }

  try {

    await apiServer(`/api/verify-email?token=${token}`)
  
    return <VerifyEmailAddress token={token} />

  } catch (error: unknown) {

    if (isAxiosError<ApiError>(error)) {
      switch (error.response?.data?.code) {
        case "TOKEN_EXPIRED":
          return <TokenExpired />;
        case "TOKEN_ALREADY_CONSUMED":
          return <TokenAlreadyConsumed />;
        default:
          notFound();
      }
    }

    notFound();
  }

}
