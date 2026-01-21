import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import NoteItem from './NoteItem';

const NoteList = () => {
  const [notes, setNotes] = useState<any[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'notes'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotes(notesData);
    });
    return () => unsubscribe();
  }, []);

  const allTags = Array.from(new Set(notes.flatMap(note => note.tags || [])));
  const filteredNotes = selectedTag
    ? notes.filter(note => note.tags?.includes(selectedTag))
    : notes;

  return (
    <div className="w-full space-y-4">
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setSelectedTag(null)}
            className={`text-sm px-3 py-1 rounded border ${
              selectedTag === null ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'
            }`}
          >
            All
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`text-sm px-3 py-1 rounded border ${
                selectedTag === tag ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-700'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}
      {filteredNotes.map(note => (
        <NoteItem key={note.id} note={note} />
      ))}
    </div>
  );
};

export default NoteList;
