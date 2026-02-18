import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { companyStorage } from "@/lib/storage";
import type { Company } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Mail, Phone, Building2, Search } from "lucide-react";
import { useAllContacts } from "@/model/client.tsx";

export function Contacts() {
  const contacts = useAllContacts();
  const [companies] = useState<Company[]>(() => companyStorage.list());
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCompanyId, setFilterCompanyId] = useState<string>("");

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch =
        searchTerm === "" ||
        contact
          .get("firstName")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        contact
          .get("lastName")
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        contact.getAll().email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCompany =
        filterCompanyId === "" || contact.get("companyId") === filterCompanyId;

      return matchesSearch && matchesCompany;
    });
  }, [contacts, searchTerm, filterCompanyId]);

  const getCompanyName = (companyId?: string | null) => {
    if (!companyId) return null;
    const company = companies.find((c) => c.id === companyId);
    return company?.name;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
          <p className="text-muted-foreground">
            Gérez vos contacts professionnels
          </p>
        </div>
        <Button asChild>
          <Link to="/contacts/new">
            <Plus className="h-4 w-4 mr-2" />
            Nouveau contact
          </Link>
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher par nom ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={filterCompanyId}
          onChange={(e) => setFilterCompanyId(e.target.value)}
          className="flex h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">Toutes les entreprises</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id}>
              {company.name}
            </option>
          ))}
        </select>
      </div>

      <div className="text-sm text-muted-foreground">
        {filteredContacts.length} contact
        {filteredContacts.length !== 1 ? "s" : ""}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredContacts.map((contact) => (
          <Link key={contact.get("id")} to={`/contacts/${contact.get("id")}`}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader>
                <CardTitle className="text-xl">
                  {contact.get("firstName")} {contact.get("lastName")}
                </CardTitle>
                {contact.get("companyId") && (
                  <CardDescription className="flex items-center gap-1">
                    <Building2 className="h-3 w-3" />
                    {getCompanyName(contact.get("companyId"))}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span className="truncate">{contact.get("email")}</span>
                </div>
                {contact.get("phone") && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{contact.get("phone")}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">Aucun contact trouvé</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
