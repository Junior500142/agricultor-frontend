'use client';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmModalProps) {

  const spacingConfig = {
    '--espacamento-lateral': '24px',   
    '--espacamento-inferior': '24px',  
    '--espacamento-superior': '24px',  
    '--espacamento-entre-secoes': '20px', 
    '--padding-mensagem': '40px',      
  } as React.CSSProperties;
 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
      <div 
        className="w-full max-w-lg rounded-xl bg-white shadow-xl"
        style={spacingConfig}
      >
        {/* Container principal */}
        <div 
          className="flex flex-col"
          style={{
            paddingLeft: 'var(--espacamento-lateral)',
            paddingRight: 'var(--espacamento-lateral)',
            paddingTop: 'var(--espacamento-superior)',
            paddingBottom: 'var(--espacamento-inferior)',
            gap: 'var(--espacamento-entre-secoes)'
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-red-100 p-6">
                <AlertTriangle size={26} className="text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {title}
              </h2>
            </div>
            <button
              onClick={onCancel}
              className="text-gray-400 transition-colors hover:text-gray-800"
              disabled={isLoading}
            >
              <X size={26} />
            </button>
          </div>

          {/* Mensagem */}
          <div 
            className="rounded-xl bg-red-50"
            style={{ padding: 'var(--padding-mensagem)' }}
          >
            <p className="text-center text-base leading-relaxed text-gray-700">
              {message}
            </p>
          </div>

          {/* Ações */}
          <div className="flex gap-4">
            <button
              onClick={onCancel}
              className="flex-1 rounded-xl border border-gray-300 py-3 px-4 font-semibold text-gray-700 transition-all hover:bg-gray-50"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 rounded-xl bg-red-600 py-3 px-4 font-semibold text-white shadow-sm transition-all hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Excluindo...' : 'Confirmar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}