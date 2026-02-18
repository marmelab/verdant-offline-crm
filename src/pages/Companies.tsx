import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { contactStorage } from "@/lib/storage";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Building2, MapPin, Users, Search } from "lucide-react";
import { useAllCompanies } from "@/model/client.tsx";

export function Companies() {
  const companies = useAllCompanies();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCompanies = useMemo(() => {
    return companies.filter((company) => {
      return (
        searchTerm === "" ||
        company.get("name").toLowerCase().includes(searchTerm.toLowerCase()) ||
        company
          .get("industry")
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    });
  }, [companies, searchTerm]);

  const getContactCount = (companyId: string) => {
    return contactStorage.getByCompany(companyId).length;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Entreprises</h1>
          <p className="text-muted-foreground">
            Gérez vos entreprises clientes
          </p>
        </div>
        <Button asChild>
          <Link to="/companies/new">
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle entreprise
          </Link>
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Rechercher par nom ou secteur..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="text-sm text-muted-foreground">
        {filteredCompanies.length} entreprise
        {filteredCompanies.length !== 1 ? "s" : ""}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCompanies.map((company) => {
          const contactCount = getContactCount(company.get("id"));
          return (
            <Link
              key={company.get("id")}
              to={`/companies/${company.get("id")}`}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Building2 className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">
                        {company.get("name")}
                      </CardTitle>
                      {company.get("industry") && (
                        <CardDescription>
                          {company.get("industry")}
                        </CardDescription>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {company.get("address") && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span className="truncate">{company.get("address")}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>
                      {contactCount} contact{contactCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filteredCompanies.length === 0 && (
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">Aucune entreprise trouvée</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
