'use client';

import { Pencil, Trash2, MapPin, Building2, Phone, Fingerprint } from 'lucide-react';
import { Agricultor } from '../services/api.service';

interface Props {
  agricultor: Agricultor;
  onEdit: (agricultor: Agricultor) => void;
  onDelete: (id: string) => void;
}

export default function AgricultorCard({
  agricultor,
  onEdit,
  onDelete,
}: Props) {

  const cardSpacing = {
    '--card-padding': '24px',          
    '--content-gap': '16px',           
    '--info-item-gap': '8px',          
    '--actions-margin-top': '20px',    
  } as React.CSSProperties;

  return (
    <div 
      className="group relative rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#5a6c3a]/30 hover:-translate-y-1 overflow-hidden"
      style={cardSpacing}
    >
      {/* Detalhe lateral colorido */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#5a6c3a] opacity-80 group-hover:opacity-100 transition-opacity" />

      <div 
        className="flex flex-col h-full"
        style={{ padding: 'var(--card-padding)', gap: 'var(--content-gap)' }}
      >
        {/* Cabeçalho do Card */}
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-[#5a6c3a] transition-colors">
            {agricultor.nomeFantasia}
          </h3>
          <div className="flex items-center gap-1.5 text-sm font-medium text-[#5a6c3a]">
            <MapPin size={16} />
            <span>{agricultor.cidade} • {agricultor.estado}</span>
          </div>
        </div>

        {/* Informações Detalhadas */}
        <div className="flex flex-col gap-3 py-2 border-y border-gray-50">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Building2 size={16} className="text-gray-400" />
            <span className="truncate" title={agricultor.razaoSocial}>{agricultor.razaoSocial}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Fingerprint size={16} className="text-gray-400" />
            <span>{agricultor.cnpjCpf}</span>
          </div>

          {agricultor.celular && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone size={16} className="text-gray-400" />
              <span>{agricultor.celular}</span>
            </div>
          )}
        </div>

        {/* Ações */}
        <div 
          className="flex items-center justify-between"
          style={{ marginTop: 'var(--actions-margin-top)' }}
        >
          <button
            onClick={() => onEdit(agricultor)}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#5a6c3a] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#4a5a30] hover:shadow-md active:scale-95"
          >
            <Pencil size={16} />
            Editar
          </button>

          <button
            onClick={() => onDelete(agricultor.id)}
            className="ml-3 flex items-center justify-center p-2.5 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 transition-all active:scale-90"
            title="Excluir"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}