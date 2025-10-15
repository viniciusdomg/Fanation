import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getRecorteCount, getRecortes } from '../services/api';
import Dropdown from '../components/Dropdown';
import Pagination from '../components/Pagination';
import InfoModal from '../components/InfoModal';

const Visualizacao = () => {
  const [recortes, setRecortes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('ativo');
  const [sortConfig, setSortConfig] = useState({ key: 'ordemExibicao', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [countRecorte, setCountRecorte] = useState({ total: 0, ativos: 0, inativos: 0 })
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [modalState, setModalState] = useState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });


  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecortes = async () => {
      try {
        setLoading(true);
        const response = await getRecortes({
          search: searchTerm,
          status: statusFilter,
          sortBy: sortConfig.key,
          sortOrder: sortConfig.direction,
          page: currentPage,
        });
        setRecortes(response.data.data);
        setTotalPages(response.data.totalPages)
      } catch (error) {
        setModalState({
          isOpen: true,
          title: 'Erro de Validação',
          message: error.response?.data?.error || 'Ocorreu um erro ao buscar os dados.',
          type: 'error',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchRecortes();
  }, [searchTerm, statusFilter, sortConfig, currentPage]);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await getRecorteCount();
        setCountRecorte(response.data);
      } catch (error) {
        setModalState({
          isOpen: true,
          title: 'Erro de Validação',
          message: error.response?.data?.error || 'Ocorreu um erro ao buscar dados.',
          type: 'error',
        });
      }
    };
    fetchCount();
  }, []);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setSearchTerm(inputValue);
      setCurrentPage(1);
    }, 1000);

    return () => {
      clearTimeout(timerId);
    };
  }, [inputValue]);

  const FilterButton = ({ label, value, count }) => (
    <button
      onClick={() => setStatusFilter(value)}
      className={`px-4 py-2 rounded-md font-semibold hover:cursor-pointer ${statusFilter === value
        ? 'bg-black text-white'
        : 'text-gray-700 hover:bg-gray-300'
        }`}
    >
      {`${label} (${count})`}
    </button>
  );

  //HANDLES

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleSelect = (id) => {
    setSelectedIds(prevSelectedIds => {
      const newSelectedIds = new Set(prevSelectedIds);
      if (newSelectedIds.has(id)) {
        newSelectedIds.delete(id);
      } else {
        newSelectedIds.add(id);
      }
      return newSelectedIds;
    });
  };

  const handleGerarImagem = () => {
    if (selectedIds.size === 0) {
      alert("Selecione pelo menos um recorte para gerar a imagem.");
      return;
    }
    const idsQueryParam = Array.from(selectedIds).join(',');
    navigate(`/visualizacao/modelo?ids=${idsQueryParam}`);
  };

  const SortButton = (
    <button
      className="p-2 border border-gray-300 rounded-md hover:cursor-pointer"
    >
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.375 8.25H2.125C1.82663 8.25 1.54048 8.13147 1.3295 7.9205C1.11853 7.70952 1 7.42337 1 7.125C1 6.82663 1.11853 6.54048 1.3295 6.3295C1.54048 6.11853 1.82663 6 2.125 6H22.375C22.6734 6 22.9595 6.11853 23.1705 6.3295C23.3815 6.54048 23.5 6.82663 23.5 7.125C23.5 7.42337 23.3815 7.70952 23.1705 7.9205C22.9595 8.13147 22.6734 8.25 22.375 8.25ZM18.625 13.5H5.875C5.57663 13.5 5.29048 13.3815 5.0795 13.1705C4.86853 12.9595 4.75 12.6734 4.75 12.375C4.75 12.0766 4.86853 11.7905 5.0795 11.5795C5.29048 11.3685 5.57663 11.25 5.875 11.25H18.625C18.9234 11.25 19.2095 11.3685 19.4205 11.5795C19.6315 11.7905 19.75 12.0766 19.75 12.375C19.75 12.6734 19.6315 12.9595 19.4205 13.1705C19.2095 13.3815 18.9234 13.5 18.625 13.5ZM14.125 18.75H10.375C10.0766 18.75 9.79048 18.6315 9.5795 18.4205C9.36853 18.2095 9.25 17.9234 9.25 17.625C9.25 17.3266 9.36853 17.0405 9.5795 16.8295C9.79048 16.6185 10.0766 16.5 10.375 16.5H14.125C14.4234 16.5 14.7095 16.6185 14.9205 16.8295C15.1315 17.0405 15.25 17.3266 15.25 17.625C15.25 17.9234 15.1315 18.2095 14.9205 18.4205C14.7095 18.6315 14.4234 18.75 14.125 18.75Z"
          fill="currentColor" />
      </svg>
    </button>
  );

  const closeModal = () => {
    if (modalState.onCloseAction) {
      modalState.onCloseAction();
    }
    setModalState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });
  };

  if (loading) return <p className="text-center mt-8">Carregando...</p>;
  const capitalize = (s) => {
    if (typeof s !== 'string' || !s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  return (
    <>
      <InfoModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        message={modalState.message}
        type={modalState.type}
        onConfirm={modalState.onConfirm ? () => modalState.onConfirm() : null}
      />
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold mb-4">Montagem de Peças</h1>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 shadow-md">

          <div className="flex flex-col md:flex-row md:justify-between md:items-center m-4 gap-4">

            <div className="flex gap-2">
              <FilterButton label="Todos" value="todos" count={countRecorte.total} />
              <FilterButton label="Ativos" value="ativo" count={countRecorte.ativos} />
              <FilterButton label="Expirado" value="inativo" count={countRecorte.inativos} />
            </div>

            <div className="flex gap-2 w-full md:w-1/3">
              <div className="relative flex w-full items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Buscar..."
                  className="w-full p-2 border-y border-l border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-fanation-purple focus:border-transparent"
                />
                <button className="bg-black text-white px-4 py-2 border border-black rounded-r-md flex items-center justify-center hover:bg-gray-800">
                  <svg className="w-4 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </button>
              </div>

              <Dropdown trigger={SortButton}>
                <a href="#" onClick={() => handleSort('key')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Nome do Modelo</a>
                <a href="#" onClick={() => handleSort('ordemExibicao')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Ordem de Exibição</a>
              </Dropdown>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4"></th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Key</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordem de exibição</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">

                {recortes.length > 0 ? (recortes.map((recorte) => (
                  <tr
                    key={recorte.id}
                    className="hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleSelect(recorte.id)}
                  >
                    <td className="p-4">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded-full border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        checked={selectedIds.has(recorte.id)}
                        onChange={() => { }}
                      />
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">{capitalize(recorte.key) || 'N/A'}</td>
                    <td className="px-4 py-4 whitespace-nowrap">{capitalize(recorte.tipoProduto)}</td>
                    <td className="px-4 py-4 whitespace-nowrap">{recorte.ordemExibicao}</td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${recorte.status ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {recorte.status ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                  </tr>
                ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-8 text-gray-500">
                      Não há recortes para serem visualizados.
                    </td>
                  </tr>
                )
                }
              </tbody>
            </table>
          </div>

          <div className='w-full flex justify-center my-5'>
            <button
              onClick={handleGerarImagem}
              disabled={selectedIds.size === 0}
              className="bg-black hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md
            duration-200 ease-out hover:cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Gerar Imagem
            </button>
          </div>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
        />

      </div>
    </>
  );
};

export default Visualizacao;