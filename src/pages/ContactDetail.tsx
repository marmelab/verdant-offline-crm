import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { contactStorage, companyStorage } from "@/lib/storage";
import type { Contact, Company } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NoteList } from "@/components/NoteList";
import { Mail, Phone, Building2, ArrowLeft, Edit, Trash2 } from "lucide-react";

export function ContactDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [contact, setContact] = useState<Contact | null>(null);
  const [company, setCompany] = useState<Company | null>(null);

  useEffect(() => {
    if (id) {
      const foundContact = contactStorage.get(id);
      setContact(foundContact || null);

      if (foundContact?.companyId) {
        const foundCompany = companyStorage.get(foundContact.companyId);
        setCompany(foundCompany || null);
      }
    }
  }, [id]);

  const handleDelete = () => {
    if (
      contact &&
      confirm(
        `Êtes-vous sûr de vouloir supprimer ${contact.firstName} ${contact.lastName} ?`,
      )
    ) {
      contactStorage.delete(contact.id);
      navigate("/contacts");
    }
  };

  if (!contact) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" asChild>
          <Link to="/contacts">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux contacts
          </Link>
        </Button>
        <Card>
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">Contact non trouvé</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" asChild>
          <Link to="/contacts">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux contacts
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to={`/contacts/${contact.id}/edit`}>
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
          <CardTitle className="text-3xl">
            {contact.firstName} {contact.lastName}
          </CardTitle>
          {company && (
            <CardDescription className="flex items-center gap-2 text-base">
              <Building2 className="h-4 w-4" />
              <Link to={`/companies/${company.id}`} className="hover:underline">
                {company.name}
              </Link>
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-primary hover:underline"
                >
                  {contact.email}
                </a>
              </div>
              {contact.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-primary hover:underline"
                  >
                    {contact.phone}
                  </a>
                </div>
              )}
            </div>
            <div className="text-sm text-muted-foreground">
              Créé le{" "}
              {new Date(contact.createdAt).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <NoteList targetType="contact" targetId={contact.id} />
    </div>
  );
}
