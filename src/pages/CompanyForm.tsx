import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import { useClient, useCompany } from "@/model/client.tsx";

export function CompanyForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const client = useClient();
  const company = useCompany(id || "");
  const [formData, setFormData] = useState({
    name: company?.get("name") || "",
    industry: company?.get("industry") || "",
    address: company?.get("address") || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isEdit) {
      if (!company) throw new Error("Contact not found");
      company.update({
        name: formData.name,
        industry: formData.industry || undefined,
        address: formData.address || undefined,
      });
      navigate(`/companies/${id}`);
    } else {
      const newCompany = await client.companies.put({
        name: formData.name,
        industry: formData.industry || undefined,
        address: formData.address || undefined,
      });
      navigate(`/companies/${newCompany.get("id")}`);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" asChild>
        <Link to={isEdit ? `/companies/${id}` : "/companies"}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour
        </Link>
      </Button>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>
            {isEdit ? "Modifier l'entreprise" : "Nouvelle entreprise"}
          </CardTitle>
          <CardDescription>
            {isEdit
              ? "Modifiez les informations de l'entreprise"
              : "Ajoutez une nouvelle entreprise à votre CRM"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nom de l'entreprise *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Secteur d'activité</Label>
              <Input
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                placeholder="ex: Technologie, Consulting, Finance..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Adresse</Label>
              <Textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Adresse complète de l'entreprise"
                rows={3}
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit">
                {isEdit ? "Enregistrer" : "Créer l'entreprise"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  navigate(isEdit ? `/companies/${id}` : "/companies")
                }
              >
                Annuler
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
