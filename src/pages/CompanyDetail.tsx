import { useParams, useNavigate, Link } from "react-router-dom";
import { companyStorage } from "@/lib/storage";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NoteList } from "@/components/NoteList";
import {
  Building2,
  MapPin,
  ArrowLeft,
  Edit,
  Trash2,
  Mail,
  Phone,
  Users,
} from "lucide-react";
import { useAllContacts, useCompany, useWatch } from "@/model/client.tsx";
import { Contact } from "@/model/verdant";

export function CompanyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const companyEntity = useCompany(id || "");
  const company = useWatch(companyEntity);
  const contacts = useAllContacts({
    index: {
      where: "companyId",
      equals: id || "",
    },
  });

  const handleDelete = () => {
    if (
      company &&
      confirm(`Êtes-vous sûr de vouloir supprimer ${company.name} ?`)
    ) {
      companyStorage.delete(company.id);
      navigate("/companies");
    }
  };

  if (!company) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" asChild>
          <Link to="/companies">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux entreprises
          </Link>
        </Button>
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">Entreprise non trouvée</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" asChild>
          <Link to="/companies">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux entreprises
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to={`/companies/${company.id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Modifier
            </Link>
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" />
            Supprimer
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-3xl">{company.name}</CardTitle>
              {company.industry && (
                <CardDescription className="text-base mt-1">
                  {company.industry}
                </CardDescription>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            {company.address && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{company.address}</span>
              </div>
            )}
            <div className="text-sm text-muted-foreground">
              Créée le{" "}
              {new Date(company.createdAt).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Contacts ({contacts.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {contacts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              Aucun contact associé
            </p>
          ) : (
            <div className="space-y-3">
              {contacts.map((contact) => (
                <CompanyContact key={contact.get("id")} contact={contact} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <NoteList targetType="company" targetId={company.id} />
    </div>
  );
}

export const CompanyContact = ({
  contact: contactEntity,
}: {
  contact: Contact;
}) => {
  const { id, firstName, lastName, email, phone } = useWatch(contactEntity);

  return (
    <Link
      to={`/contacts/${id}`}
      className="block rounded-lg border p-4 hover:bg-accent/50 transition-colors"
    >
      <div className="font-medium">
        {firstName} {lastName}
      </div>
      <div className="mt-2 space-y-1">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Mail className="h-3 w-3" />
          {email}
        </div>
        {phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-3 w-3" />
            {phone}
          </div>
        )}
      </div>
    </Link>
  );
};
