'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import { Agricultor, CreateAgricultorDto } from '../services/api.service';
import { 
  validateCpfCnpj, 
  formatCpfCnpj, 
  formatPhone,
  ESTADOS_BRASIL 
} from '../utils/validation.utils';

interface AgricultorFormProps {
  agricultor?: Agricultor;
  onSubmit: (data: CreateAgricultorDto) => Promise<void>;
  onClose: () => void;
  isLoading: boolean;
}

export default function AgricultorForm({ 
  agricultor, 
  onSubmit, 
  onClose, 
  isLoading 
}: AgricultorFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CreateAgricultorDto>({
    defaultValues: agricultor || {},
  });

  const spacingConfig = {
    '--espacamento-lateral': '32px',   
    '--espacamento-inferior': '32px',  
    '--espacamento-entre-campos': '32px', 
    '--padding-interno-input': '12px 16px', 
  } as React.CSSProperties;
  

  const cnpjCpfValue = watch('cnpjCpf');
  const celularValue = watch('celular');

  useEffect(() => {
    if (cnpjCpfValue) {
      setValue('cnpjCpf', formatCpfCnpj(cnpjCpfValue));
    }
  }, [cnpjCpfValue, setValue]);

  useEffect(() => {
    if (celularValue) {
      setValue('celular', formatPhone(celularValue));
    }
  }, [celularValue, setValue]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div 
        className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        style={spacingConfig} 
      >
        {/* Cabeçalho */}
        <div 
          className="sticky top-0 bg-white border-b flex items-center justify-between"
          style={{ 
            paddingLeft: 'var(--espacamento-lateral)', 
            paddingRight: 'var(--espacamento-lateral)',
            paddingTop: '24px',
            paddingBottom: '24px'
          }}
        >
          <h2 className="text-2xl font-bold text-gray-900">
            {agricultor ? 'Editar Agricultor' : 'Novo Agricultor'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Formulário */}
        <form 
          onSubmit={handleSubmit(onSubmit)} 
          className="flex flex-col"
          style={{ 
            paddingLeft: 'var(--espacamento-lateral)', 
            paddingRight: 'var(--espacamento-lateral)',
            paddingBottom: 'var(--espacamento-inferior)',
            paddingTop: 'var(--espacamento-entre-campos)',
            gap: 'var(--espacamento-entre-campos)'
          }}
        >
          <div 
            className="grid grid-cols-1 md:grid-cols-2"
            style={{ gap: 'var(--espacamento-entre-campos)' }}
          >
            {/* Razão Social */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Razão Social <span className="text-red-500">*</span>
              </label>
              <input
                {...register('razaoSocial', {
                  required: 'Razão Social é obrigatória',
                  minLength: { value: 3, message: 'Mínimo de 3 caracteres' },
                })}
                className="w-full border border-gray-300 rounded-lg transition-all"
                style={{ 
                  outline: 'none',
                  padding: 'var(--padding-interno-input)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#5a6c3a';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90, 108, 58, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                placeholder="Digite a razão social"
              />
              {errors.razaoSocial && (
                <p className="text-red-500 text-sm mt-1">{errors.razaoSocial.message}</p>
              )}
            </div>

            {/* Nome Fantasia */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nome Fantasia <span className="text-red-500">*</span>
              </label>
              <input
                {...register('nomeFantasia', {
                  required: 'Nome Fantasia é obrigatório',
                  minLength: { value: 3, message: 'Mínimo de 3 caracteres' },
                })}
                className="w-full border border-gray-300 rounded-lg transition-all"
                style={{ 
                  outline: 'none',
                  padding: 'var(--padding-interno-input)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#5a6c3a';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90, 108, 58, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                placeholder="Digite o nome fantasia"
              />
              {errors.nomeFantasia && (
                <p className="text-red-500 text-sm mt-1">{errors.nomeFantasia.message}</p>
              )}
            </div>

            {/* CPF/CNPJ */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                CPF/CNPJ <span className="text-red-500">*</span>
              </label>
              <input
                {...register('cnpjCpf', {
                  required: 'CPF/CNPJ é obrigatório',
                  validate: (value) =>
                    validateCpfCnpj(value) || 'CPF/CNPJ inválido',
                })}
                className="w-full border border-gray-300 rounded-lg transition-all"
                style={{ 
                  outline: 'none',
                  padding: 'var(--padding-interno-input)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#5a6c3a';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90, 108, 58, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                placeholder="000.000.000-00"
                maxLength={18}
              />
              {errors.cnpjCpf && (
                <p className="text-red-500 text-sm mt-1">{errors.cnpjCpf.message}</p>
              )}
            </div>

            {/* Celular */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Celular
              </label>
              <input
                {...register('celular')}
                className="w-full border border-gray-300 rounded-lg transition-all"
                style={{ 
                  outline: 'none',
                  padding: 'var(--padding-interno-input)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#5a6c3a';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90, 108, 58, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                placeholder="(00) 00000-0000"
                maxLength={15}
              />
            </div>

            {/* Cidade */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Cidade <span className="text-red-500">*</span>
              </label>
              <input
                {...register('cidade', {
                  required: 'Cidade é obrigatória',
                  minLength: { value: 2, message: 'Mínimo de 2 caracteres' },
                })}
                className="w-full border border-gray-300 rounded-lg transition-all"
                style={{ 
                  outline: 'none',
                  padding: 'var(--padding-interno-input)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#5a6c3a';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90, 108, 58, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                placeholder="Digite a cidade"
              />
              {errors.cidade && (
                <p className="text-red-500 text-sm mt-1">{errors.cidade.message}</p>
              )}
            </div>

            {/* Estado */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Estado <span className="text-red-500">*</span>
              </label>
              <select
                {...register('estado', { required: 'Estado é obrigatório' })}
                className="w-full border border-gray-300 rounded-lg transition-all"
                style={{ 
                  outline: 'none',
                  padding: 'var(--padding-interno-input)'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#5a6c3a';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(90, 108, 58, 0.1)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = '#d1d5db';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <option value="">Selecione</option>
                {ESTADOS_BRASIL.map((uf) => (
                  <option key={uf} value={uf}>
                    {uf}
                  </option>
                ))}
              </select>
              {errors.estado && (
                <p className="text-red-500 text-sm mt-1">{errors.estado.message}</p>
              )}
            </div>
          </div>

          {/* Botões de Ação */}
          <div 
            className="flex gap-6"
            style={{ paddingTop: 'var(--espacamento-entre-campos)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-semibold"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 text-white rounded-lg hover:opacity-90 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#5a6c3a' }}
              disabled={isLoading}
            >
              {isLoading ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}