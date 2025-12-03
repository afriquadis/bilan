"use client";

import React, { useState } from "react";

export default function MedicalAssistant() {
  const [messages, setMessages] = useState<Array<{from:'user'|'assistant', text:string}>>([
    { from: 'assistant', text: 'Bonjour, je suis votre assistant médical IA. Comment puis-je aider aujourd\'hui ?' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [...m, { from: 'user', text: input }]);
    setInput('');
    // Placeholder assistant reply
    setTimeout(() => setMessages((m) => [...m, { from: 'assistant', text: 'Merci, je suis en train d\'analyser...' }]), 600);
  };

  return (
    <div className="flex flex-col h-full rounded-2xl bg-white/60 backdrop-blur-md p-4">
      <div className="flex-1 overflow-y-auto space-y-3 mb-3">
        {messages.map((m, i) => (
          <div key={i} className={`p-3 rounded-lg ${m.from === 'user' ? 'bg-blue-100 self-end' : 'bg-white/80 self-start'}`}>
            {m.text}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={input} onChange={(e)=>setInput(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border" placeholder="Écrire un message" />
        <button onClick={send} className="px-4 py-2 bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-lg">Envoyer</button>
      </div>
    </div>
  );
}
