import React, { useState } from "react";
import { Lock } from "lucide-react";

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full bg-card text-card-foreground rounded-xl shadow-lg p-8 border border-border">
        <div className="flex flex-col items-center mb-8">
          <img
            src="https://imgur.com/RcNSnlE.png"
            alt="Desata Assessoria Logo"
            className="h-16 mb-4 object-contain"
          />
          <h1 className="text-2xl font-hanken font-semibold text-primary text-center">
            Digital Workspace
          </h1>
          <p className="text-sm text-muted-foreground mt-2 text-center max-w-sm">
            Portal de atendimento seguro. Conexão oficial via Meta API.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              E-mail Corporativo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
              placeholder="atendimento@desata.com.br"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white font-medium py-2.5 rounded-lg hover:bg-opacity-90 transition-colors flex justify-center items-center gap-2"
          >
            <Lock size={18} />
            Acessar Operação
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
          <Lock size={12} />
          <span>Sessão isolada do WhatsApp Pessoal</span>
        </div>
      </div>
    </div>
  );
}
