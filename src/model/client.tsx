import { Client } from "@/model/verdant";
import migrations from "@/model/migrations";
import { createHooks } from "@/model/verdant/react";
import { ComponentProps, PropsWithChildren } from "react";
import { cliSync } from "@verdant-web/store";

export const client = new Client({
  namespace: "crm",
  migrations,
  sync: {
    ...cliSync("test", { port: 3000 }),
    useBroadcastChannel: true,
    pullInterval: 5000,
  },
});
client.sync.setMode("realtime");
client.sync.start();

const {
  Provider: BaseProvider,
  useClient,
  useAllContacts,
  useContact,
  useAllCompanies,
  useCompany,
  useAllNotes,
  useWatch,
} = createHooks();

export const VerdantProvider = ({
  children,
  ...props
}: PropsWithChildren<Omit<ComponentProps<typeof BaseProvider>, "value">>) => {
  return (
    <BaseProvider {...props} value={client}>
      {children}
    </BaseProvider>
  );
};

export {
  useClient,
  useAllContacts,
  useContact,
  useAllCompanies,
  useCompany,
  useAllNotes,
  useWatch,
};
