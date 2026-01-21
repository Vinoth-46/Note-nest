import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const NoteForm = () => {
  const [note, setNote] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;

    await addDoc(collection(db, 'notes'), {
      content: note.trim(),
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      createdAt: serverTimestamp(),
    });

    setNote('');
    setTags('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      <Input
        placeholder="Write a note..."
        value={note}
        onChange={e => setNote(e.target.value)}
        className="w-full"
      />
      <Input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={e => setTags(e.target.value)}
        className="w-full"
      />
      <Button type="submit" className="w-full">
        Add Note
      </Button>
    </form>
  );
};

export default NoteForm;
