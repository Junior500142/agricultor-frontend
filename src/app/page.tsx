'use client';
import { useState, useEffect } from 'react';
import { Plus, Sprout } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import AgricultorForm from '../components/AgricultorForm';
import AgricultorList from '../components/AgricultorList';
import ConfirmModal from '../components/ConfirmModal';
import {
  agricultorService,
  Agricultor,
  CreateAgricultorDto,
} from '../services/api.service';

export default function Home() {
  const [agricultores, setAgricultores] = useState<Agricultor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedAgricultor, setSelectedAgricultor] = useState<Agricultor | undefined>();
  const [agricultorToDelete, setAgricultorToDelete] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pageSpacing = {
    '--container-padding-x': '32px',    
    '--header-padding-y': '24px',       
    '--section-gap': '48px',            
    '--stats-gap': '32px',              
    '--card-padding': '32px',           
    '--lista-header-gap': '40px',       
    '--botao-novo-padding-x': '32px',   
    '--botao-novo-padding-y': '16px',   
  } as React.CSSProperties;

  useEffect(() => {
    loadAgricultores();
  }, []);

  const loadAgricultores = async () => {
    try {
      setIsLoading(true);
      const data = await agricultorService.getAll();
      setAgricultores(data);
    } catch (error) {
      toast.error('Erro ao carregar agricultores');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedAgricultor(undefined);
    setIsFormOpen(true);
  };

  const handleEdit = (agricultor: Agricultor) => {
    setSelectedAgricultor(agricultor);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    setAgricultorToDelete(id);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    try {
      setIsSubmitting(true);
      await agricultorService.delete(agricultorToDelete);
      toast.success('Agricultor excluído com sucesso!');
      await loadAgricultores();
      setIsConfirmOpen(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erro ao excluir agricultor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (data: CreateAgricultorDto) => {
    try {
      setIsSubmitting(true);
      
      const cleanData: CreateAgricultorDto = {
        razaoSocial: data.razaoSocial,
        nomeFantasia: data.nomeFantasia,
        cnpjCpf: data.cnpjCpf,
        celular: data.celular,
        cidade: data.cidade,
        estado: data.estado,
      };

      if (selectedAgricultor) {
        await agricultorService.update(selectedAgricultor.id, cleanData);
        toast.success('Agricultor atualizado com sucesso!');
      } else {
        await agricultorService.create(cleanData);
        toast.success('Agricultor cadastrado com sucesso!');
      }
      
      await loadAgricultores();
      setIsFormOpen(false);
    } catch (error: any) {
      const message = error.response?.data?.message;
      if (Array.isArray(message)) {
        message.forEach((msg: string) => toast.error(msg));
      } else {
        toast.error(message || 'Erro ao salvar agricultor');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main 
      className="min-h-screen bg-gray-50/50"
      style={pageSpacing}
    >
      <Toaster position="top-right" richColors />
      
      <header 
        className="shadow-md" 
        style={{ 
          backgroundColor: '#5a6c3a',
          paddingTop: 'var(--header-padding-y)',
          paddingBottom: 'var(--header-padding-y)'
        }}
      >
        <div 
          className="container mx-auto"
          style={{ paddingLeft: 'var(--container-padding-x)', paddingRight: 'var(--container-padding-x)' }}
        >
          <div className="flex items-center justify-between flex-wrap gap-12"> 
            <div className="flex items-center space-x-5 flex-1 min-w-[300px]">
              <div className="bg-white/10 p-2.5 rounded-xl backdrop-blur-sm">
                <Sprout size={32} className="text-white" />
              </div>
              <div className="max-w-md"> 
                <h1 className="text-2xl font-extrabold text-white tracking-tight">
                  Sistema de Agricultores
                </h1>
                <p className="text-white/80 text-sm mt-0.5 font-medium leading-tight">
                  Gerencie seus produtores de forma eficiente e organizada
                </p>
              </div>
            </div>
            <button
              onClick={handleCreate}
              className="flex items-center space-x-3 bg-white text-base font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              style={{ 
                color: '#5a6c3a',
                paddingLeft: 'var(--botao-novo-padding-x)',
                paddingRight: 'var(--botao-novo-padding-x)',
                paddingTop: 'var(--botao-novo-padding-y)',
                paddingBottom: 'var(--botao-novo-padding-y)',
              }}
            >
              <Plus size={20} />
              <span>Novo Agricultor</span>
            </button>
          </div>
        </div>
      </header>

      <div 
        className="container mx-auto"
        style={{ 
          paddingLeft: 'var(--container-padding-x)', 
          paddingRight: 'var(--container-padding-x)',
          paddingTop: 'var(--section-gap)',
          paddingBottom: 'var(--section-gap)'
        }}
      >
        <section 
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: 'var(--stats-gap)', marginBottom: 'var(--section-gap)' }}
        >
          <div 
            className="bg-white rounded-2xl shadow-sm border border-gray-200"
            style={{ padding: 'var(--card-padding)' }}
          >
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Total de Agricultores</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-black" style={{ color: '#5a6c3a' }}>{agricultores.length}</p>
              <span className="text-gray-400 font-medium">registros</span>
            </div>
          </div>

          <div 
            className="bg-white rounded-2xl shadow-sm border border-gray-200"
            style={{ padding: 'var(--card-padding)' }}
          >
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Cadastrados Hoje</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-black" style={{ color: '#5a6c3a' }}>
                {agricultores.filter(a => 
                  new Date(a.createdAt).toDateString() === new Date().toDateString()
                ).length}
              </p>
              <span className="text-gray-400 font-medium">novos</span>
            </div>
          </div>

          <div 
            className="bg-white rounded-2xl shadow-sm border border-gray-200"
            style={{ padding: 'var(--card-padding)' }}
          >
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Estados Atendidos</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-black" style={{ color: '#5a6c3a' }}>
                {new Set(agricultores.map(a => a.estado)).size}
              </p>
              <span className="text-gray-400 font-medium">UFs</span>
            </div>
          </div>
        </section>

        <section 
          className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
          style={{ padding: 'var(--card-padding)' }}
        >
          <div style={{ marginBottom: 'var(--lista-header-gap)' }}> 
            <h2 className="text-2xl font-bold text-gray-900">Lista de Produtores</h2>
            <p className="text-gray-500">Visualize e gerencie as informações de todos os agricultores</p>
          </div>
          
          <AgricultorList
            agricultores={agricultores}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        </section>
      </div>

      {/* Modals */}
      {isFormOpen && (
        <AgricultorForm
          agricultor={selectedAgricultor}
          onSubmit={handleSubmit}
          onClose={() => setIsFormOpen(false)}
          isLoading={isSubmitting}
        />
      )}

      {isConfirmOpen && (
        <ConfirmModal
          title="Confirmar Exclusão"
          message="Tem certeza que deseja excluir este agricultor? Esta ação não pode ser desfeita e removerá todos os dados associados."
          onConfirm={confirmDelete}
          onCancel={() => setIsConfirmOpen(false)}
          isLoading={isSubmitting}
        />
      )}
    </main>
  );
}