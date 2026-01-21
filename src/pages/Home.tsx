import React from 'react';
import NoteForm from '@/components/NoteForm';
import NoteList from '@/components/NoteList';

const Home = () => {
  return (
    <div className="flex justify-center items-center px-4 py-8 bg-gray-50 min-h-screen">
      <div className="w-full max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">📝 NoteNest</h1>
        <NoteForm />
        <div className="mt-8">
          <NoteList />
        </div>
      </div>
    </div>
  );
};

export default Home;
