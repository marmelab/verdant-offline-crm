import { Link } from "react-router-dom";
import { contactStorage, companyStorage, noteStorage } from "@/lib/storage";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Building2, FileText, ArrowRight } from "lucide-react";

export function Home() {
  const contactCount = contactStorage.list().length;
  const companyCount = companyStorage.list().length;
  const noteCount = noteStorage.list().length;

  const stats = [
    {
      title: "Contacts",
      count: contactCount,
      icon: Users,
      href: "/contacts",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Entreprises",
      count: companyCount,
      icon: Building2,
      href: "/companies",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "Notes",
      count: noteCount,
      icon: FileText,
      href: "/contacts",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Bienvenue dans votre CRM
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Gérez vos contacts et entreprises en toute simplicité
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.title} to={stat.href}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  <div className={`rounded-lg ${stat.bgColor} p-2`}>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.count}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Total {stat.title.toLowerCase()}
                  </p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>
              Raccourcis vers les actions courantes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button asChild className="w-full justify-between">
              <Link to="/contacts/new">
                Nouveau contact
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full justify-between"
            >
              <Link to="/companies/new">
                Nouvelle entreprise
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>À propos</CardTitle>
            <CardDescription>
              Informations sur cette application
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              Cette application CRM fonctionne entièrement hors ligne en
              utilisant le stockage local de votre navigateur.
            </p>
            <p className="text-muted-foreground">
              Toutes vos données sont stockées localement et ne quittent jamais
              votre appareil.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
