import { Logo } from "@/components/logo";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <div className="absolute top-8 left-8">
        <Link href="/">
          <Logo size="md" />
        </Link>
      </div>
      {children}
    </div>
  );
}
