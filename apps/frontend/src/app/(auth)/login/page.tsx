import { tenantOfRequest } from "@/lib/tenant-request.ts";
import { BRANDING_PADRAO, NOME_PADRAO } from "@wagurilms/core/tenancy/branding.ts";
import type { Metadata } from "next";
import Image from "next/image";

import { LoginForm } from "@/features/auth/login-form.tsx";
import { loginMode } from "@/features/auth/login-mode.ts";
import { SsoButtons } from "@/features/auth/sso-buttons.tsx";
import { ssoOptionsForLogin } from "@/features/auth/sso-options.ts";
import "@/features/auth/login.css";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse a plataforma de ensino da organização.",
  robots: { index: false, follow: false },
};

/* Os provedores vêm do banco a cada visita: ligar o SSO na administração tem
   de refletir na tela de login sem esperar por revalidação de cache. */
export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  const [sso, modo] = await Promise.all([ssoOptionsForLogin(), loginMode()]);

  const tenant = await tenantOfRequest();

  return (
    <main className="auth-page">
      <div className="viewport">
        <div className="auth">
          <div className="brand">
            <Image className="brand__logo brand__logo--light" src={tenant?.branding.logoLightUrl ?? BRANDING_PADRAO.logoLight}
              alt={tenant?.name ?? NOME_PADRAO} width={600} height={165} priority />
            <Image className="brand__logo brand__logo--dark" src={tenant?.branding.logoDarkUrl ?? BRANDING_PADRAO.logoDark}
              alt={tenant?.name ?? NOME_PADRAO} width={600} height={165} priority />
          </div>
          <section className="form-panel">
            <div className="form-panel__inner">
              <h1 className="title">Bem-vindo de volta!</h1>
              <p className="subtitle">Acesse sua conta para continuar.</p>

              <LoginForm diretorio={modo.diretorio} senhaLocal={modo.senhaLocal} />

              {/* O separador e os botões vêm juntos do componente: sem
                  provedor configurado, um "ou continue com" sobre nada seria
                  uma promessa vazia. */}
              <SsoButtons options={sso} error={erro ?? null} />

              <p className="foot">
                Não tem uma conta? <a className="link" href="/suporte">Fale com seu administrador.</a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
