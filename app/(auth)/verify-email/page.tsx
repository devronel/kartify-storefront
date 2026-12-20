import { notFound } from "next/navigation";
import { apiServer } from "@/lib/api-server";
import { isAxiosError } from "@/lib/api-client";
import { ApiError } from "@/types/api-error";
import VerifyEmailAddress from "@/components/auth/verify-email/verify-email-address";
import InvalidVerificationLink from "@/components/auth/verify-email/invalid-verification-link";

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
      return <InvalidVerificationLink />
    }

    notFound();
  }

}
