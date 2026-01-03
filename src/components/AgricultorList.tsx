'use client';

import AgricultorCard from './AgricultorCard';
import { Agricultor } from '../services/api.service';

interface Props {
  agricultores: Agricultor[];
  onEdit: (agricultor: Agricultor) => void;
  onDelete: (id: string) => void;
  isLoading: boolean;
}

export default function AgricultorList({
  agricultores,
  onEdit,
  onDelete,
  isLoading,
}: Props) {

  const spacingConfig = {
    '--espacamento-entre-cards': '24px', 
    '--padding-lateral': '0px',          
    '--padding-inferior': '24px',        
  } as React.CSSProperties;
  

  if (isLoading) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-zinc-500">
        Carregando agricultores...
      </div>
    );
  }

  if (agricultores.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-500">
        Nenhum agricultor cadastrado.
      </div>
    );
  }

  return (
    <div 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      style={{
        ...spacingConfig,
        gap: 'var(--espacamento-entre-cards)',
        paddingLeft: 'var(--padding-lateral)',
        paddingRight: 'var(--padding-lateral)',
        paddingBottom: 'var(--padding-inferior)',
      }}
    >
      {agricultores.map((agricultor) => (
        <AgricultorCard
          key={agricultor.id}
          agricultor={agricultor}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}