'use client';

import { useState } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader } from './components/ui/card';
import { User, Image as ImageIcon, Save } from 'lucide-react';

/* =========================
   1️⃣ PERFIL
========================= */

interface UserProfile {
  name: string;
  role: string;
  avatarUrl: string;
}

/* =========================
   2️⃣ ESTOQUE
========================= */

interface Produto {
  id: number;
  nome: string;
  quantidade: number;
}

export default function PerfilPage() {
  /* ---------- PERFIL ---------- */
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Lucas',
    role: 'Analista de Sistemas',
    avatarUrl: 'https://github.com/github.png'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile((prevState) => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Perfil salvo com sucesso (Simulação)!');
    console.log('Dados enviados:', profile);
  };

  /* ---------- ESTOQUE ---------- */
  const [nomeProduto, setNomeProduto] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>([]);

  /* Cria produto apenas uma vez */
  const criarProduto = () => {
    if (!nomeProduto) return;

    const jaExiste = produtos.find(
      (p) => p.nome.toLowerCase() === nomeProduto.toLowerCase()
    );

    if (jaExiste) {
      alert('Produto já existe!');
      return;
    }

    const novoProduto: Produto = {
      id: Date.now(),
      nome: nomeProduto,
      quantidade: 0
    };

    setProdutos((prev) => [...prev, novoProduto]);
    setNomeProduto('');
  };

  /* Aumenta quantidade do produto */
  const aumentarQuantidade = (id: number) => {
    setProdutos((prev) =>
      prev.map((produto) =>
        produto.id === id
          ? { ...produto, quantidade: produto.quantidade + 1 }
          : produto
      )
    );
  };

  /* Diminui quantidade do produto */
  const diminuirQuantidade = (id: number) => {
    setProdutos((prev) =>
      prev.map((produto) =>
        produto.id === id && produto.quantidade > 0
          ? { ...produto, quantidade: produto.quantidade - 1 }
          : produto
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gray-800 p-8 space-y-12">

      {/* ================= PERFIL ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <Card>
          <CardHeader title="Editor de Perfil" description="Altere as informações abaixo." />
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nome Completo</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Cargo/Função</label>
                <input
                  name="role"
                  value={profile.role}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">URL da Foto</label>
                <input
                  name="avatarUrl"
                  value={profile.avatarUrl}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <Button type="submit" className="w-full" icon={<Save size={18} />}>
                Salvar Perfil
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* PREVIEW */}
        <div className="flex flex-col items-center">
          <h2 className="text-white font-bold mb-4 uppercase tracking-widest text-sm">
            Preview do Crachá
          </h2>
          <div className="relative w-64 h-96 dark:bg-gray-800 rounded-3xl shadow-2xl border-t-[12px]
          border-blue-600 overflow-hidden flex flex-col items-center p-6 text-center">
            <div className="w-32 h-32 rounded-full border-4 border-slate-100 overflow-hidden
            mb-4 bg-slate-200">
              <img
                src={profile.avatarUrl}
                alt="Avatar"
                className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150' }}
              />
            </div>

            <h3 className="text-xl font-bold text-white break-words w-full">
              {profile.name || 'Nome Vazio'}
            </h3>
            <p className="text-white font-medium mb-4">
              {profile.role || 'Cargo Vazio'}
            </p>
            <div className="mt-auto pt-4 border-t w-full flex justify-around text-white">
              <User size={20} />
              <ImageIcon size={20} />
            </div>
            <div className="absolute top-2 w-12 h-1.5 bg-slate-200 rounded-full" />
          </div>
        </div>
      </div>

      {/* ================= ESTOQUE ================= */}
      <Card>
        <CardHeader title="Gerenciador de Estoque" description="Controle simples de produtos." />
        <CardContent className="space-y-4">

          {/* Criar novo produto */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Nome do Produto"
              value={nomeProduto}
              onChange={(e) => setNomeProduto(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
            <Button onClick={criarProduto}>
              Criar
            </Button>
          </div>

          {/* Lista de produtos */}
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="mt-4 p-4 border rounded-md bg-slate-50 dark:bg-gray-700"
            >
              <p><strong>Produto:</strong> {produto.nome}</p>
              <p><strong>Quantidade:</strong> {produto.quantidade}</p>

              {produto.quantidade < 3 && (
                <p className="text-red-600 font-bold">Estoque Baixo</p>
              )}

              <div className="flex gap-3 mt-3">
                {/* Botão de aumentar sempre visível */}
                <Button onClick={() => aumentarQuantidade(produto.id)}>+</Button>

                {/* Botão de diminuir só aparece se quantidade > 0 */}
                {produto.quantidade > 0 && (
                  <Button onClick={() => diminuirQuantidade(produto.id)}>
                    -
                  </Button>
                )}
              </div>
            </div>
          ))}

        </CardContent>
      </Card>
    </div>
  );
}