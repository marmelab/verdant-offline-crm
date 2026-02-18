import { useState } from "react";
import type { Note } from "@/types";
import { noteStorage } from "@/lib/storage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Trash2 } from "lucide-react";

interface NoteListProps {
  targetType: "contact" | "company";
  targetId: string;
  onUpdate?: () => void;
}

export function NoteList({ targetType, targetId, onUpdate }: NoteListProps) {
  const [notes, setNotes] = useState<Note[]>(() =>
    noteStorage.getByTarget(targetType, targetId),
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState("");

  const refreshNotes = () => {
    setNotes(noteStorage.getByTarget(targetType, targetId));
    onUpdate?.();
  };

  const handleAddNote = () => {
    if (newNoteContent.trim()) {
      noteStorage.create({
        targetType,
        targetId,
        content: newNoteContent.trim(),
      });
      setNewNoteContent("");
      setIsDialogOpen(false);
      refreshNotes();
    }
  };

  const handleDeleteNote = (noteId: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette note ?")) {
      noteStorage.delete(noteId);
      refreshNotes();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Notes</CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-1" />
              Ajouter une note
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nouvelle note</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <Textarea
                placeholder="Écrivez votre note ici..."
                value={newNoteContent}
                onChange={(e) => setNewNoteContent(e.target.value)}
                rows={6}
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Annuler
              </Button>
              <Button onClick={handleAddNote} disabled={!newNoteContent.trim()}>
                Ajouter
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {notes.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Aucune note pour le moment
          </p>
        ) : (
          <div className="space-y-4">
            {notes.map((note) => (
              <div
                key={note.id}
                className="border rounded-lg p-4 hover:bg-accent/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs text-muted-foreground">
                    {formatDate(note.createdAt)}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 -mt-1"
                    onClick={() => handleDeleteNote(note.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-sm whitespace-pre-wrap">{note.content}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
