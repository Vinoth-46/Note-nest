import { useState } from 'react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { format } from 'date-fns';
import { db } from '@/lib/firebase';

const NoteItem = ({ note }: { note: any }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [edited, setEdited] = useState(note.content);

  const handleSave = async () => {
    await updateDoc(doc(db, 'notes', note.id), { content: edited });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    await deleteDoc(doc(db, 'notes', note.id));
  };

  return (
    <div className="border p-3 rounded mb-3 bg-white shadow-sm">
      {isEditing ? (
        <div className="flex gap-2">
          <input className="flex-grow border p-1" value={edited} onChange={(e) => setEdited(e.target.value)} />
          <button onClick={handleSave}>💾</button>
        </div>
      ) : (
        <div className="flex justify-between items-start">
          <div>
            <p className="mb-1">{note.content}</p>
            <p className="text-sm text-gray-500">{note.createdAt?.seconds ? format(new Date(note.createdAt.seconds * 1000), 'dd MMM yyyy p') : ''}</p>
            <div className="mt-1 space-x-1">
              {note.tags?.map((tag: string) => (
                <span key={tag} className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <button onClick={() => setIsEditing(true)}>✏️</button>
            <button onClick={handleDelete}>🗑️</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoteItem;
