import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Building2, ShoppingBag, Sparkles } from "lucide-react";
import { Btn, Screen, Title, TopBar } from "@/components/shilp/ui";
import { useT } from "@/lib/i18n";
import { useShilp, type Role } from "@/lib/shilp-store";

export const Route = createFileRoute("/_authenticated/role")({
  head: () => ({
    meta: [
      { title: "Who are you? — SHILPSETU AI" },
      {
        name: "description",
        content: "Continue as an artisan, a buyer, or an organization.",
      },
      { property: "og:title", content: "Aap kaun hain?" },
      { property: "og:description", content: "Pick how you want to use SHILPSETU AI." },
    ],
  }),
  component: RoleScreen,
});

const roles: { id: Role; k: string; Icon: typeof Sparkles }[] = [
  { id: "artisan", k: "artisan", Icon: Sparkles },
  { id: "buyer", k: "buyer", Icon: ShoppingBag },
  { id: "org", k: "org", Icon: Building2 },
];

function RoleScreen() {
  const { role, set } = useShilp();
  const t = useT();
  const navigate = useNavigate();

  return (
    <Screen>
      <TopBar title={t("role.step")} />
      <Title sub={t("role.sub")}>{t("role.title")}</Title>

      <div className="space-y-4 px-5">
        {roles.map(({ id, k, Icon }, i) => {
          const active = role === id;
          return (
            <button
              key={id}
              onClick={() => set({ role: id })}
              style={{ animation: `rise-in .4s ${0.06 * i}s both` }}
              className={`press flex w-full items-center gap-4 rounded-3xl border-2 p-5 text-left ${
                active
                  ? "border-terracotta bg-terracotta/10"
                  : "border-charcoal/12 bg-white"
              }`}
            >
              <span
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${
                  active ? "bg-terracotta text-white" : "bg-sand text-forest"
                }`}
              >
                <Icon size={24} />
              </span>
              <span className="min-w-0">
                <span className="block text-xl font-extrabold">{t(`role.${k}`)}</span>
                <span className="block text-sm opacity-65">{t(`role.${k}Sub`)}</span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 px-5 text-xs opacity-55">
        Buyers and organizations see the public catalog. Artisans get the full
        creation studio.
      </p>

      <div className="mt-auto px-5 pt-6 pb-8">
        <Btn
          disabled={!role}
          className={!role ? "opacity-40" : ""}
          onClick={() => navigate({ to: "/setup" })}
        >
          {t("common.continue")}
        </Btn>
      </div>
    </Screen>
  );
}
