'use client';

import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader } from '../ui/card';

interface Produto {
  id: number;
  nome: string;
  quantidade: number;
}

export default function Estoque() {
  const [nomeProduto, setNomeProduto] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>([]);

  /* =========================
     CRIAR PRODUTO (UMA VEZ)
  ========================= */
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

  /* =========================
     AUMENTAR
  ========================= */
  const aumentarQuantidade = (id: number) => {
    setProdutos((prev) =>
      prev.map((produto) =>
        produto.id === id
          ? { ...produto, quantidade: produto.quantidade + 1 }
          : produto
      )
    );
  };

  /* =========================
     DIMINUIR
  ========================= */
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
    <Card>
      <CardHeader
        title="Gerenciador de Estoque"
        description="Controle simples de produtos."
      />
      <CardContent className="space-y-4">

        {/* CRIAR PRODUTO */}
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

        {/* LISTA DE PRODUTOS */}
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="mt-4 p-4 border rounded-md bg-slate-50 dark:bg-gray-700"
          >
            <p><strong>Produto:</strong> {produto.nome}</p>
            <p><strong>Quantidade:</strong> {produto.quantidade}</p>

            {produto.quantidade < 3 && (
              <p className="text-red-600 font-bold">
                Estoque Baixo
              </p>
            )}

            <div className="flex gap-3 mt-3">
              <Button onClick={() => aumentarQuantidade(produto.id)}>
                +
              </Button>

              <Button
                onClick={() => diminuirQuantidade(produto.id)}
                disabled={produto.quantidade <= 0}
              >
                -
              </Button>
            </div>
          </div>
        ))}

      </CardContent>
    </Card>
  );
}