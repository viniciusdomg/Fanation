import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { getRecortesByIds } from '../services/api';
import formatarData from '../services/formatarData';
import InfoModal from '../components/InfoModal';

const ModeloVisualizacao = () => {
    const [searchParams] = useSearchParams();
    const [recortes, setRecortes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalState, setModalState] = useState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });
    const navigate = useNavigate();

    useEffect(() => {
        const ids = searchParams.get('ids');
        if (ids) {
            const fetchRecortes = async () => {
                try {
                    const response = await getRecortesByIds({ ids: ids });
                    const recortesOrdenados = response.data.sort((a, b) => a.ordemExibicao - b.ordemExibicao);
                    setRecortes(recortesOrdenados);
                } catch (error) {
                    setModalState({ 
                        isOpen: true, 
                        title: 'Erro de Validação', 
                        message: error.response?.data?.error || 'Ocorreu um erro ao buscar os recortes.', 
                        type: 'error',
                        onCloseAction: () => navigate('/visualizacao')
                    });
                } finally {
                    setLoading(false);
                }
            };
            fetchRecortes();
        }
    }, [navigate, searchParams]);

    const closeModal = () => {
        if (modalState.onCloseAction) {
            modalState.onCloseAction();
        }
        setModalState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });
    };

    if (loading) return <p>A gerar imagem...</p>;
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
            <div>
                <Link to="/visualizacao"
                    className="inline-block text-2xl font-bold mb-4 transform transition-transform duration-200 ease-in-out hover:scale-105 active:scale-95 hover:text-[var(--letter-purple)]"
                >← {recortes.length > 0 ? `Modelo ${capitalize(recortes[0].tipoProduto)}` : 'Voltar'}</Link>
                <p className="text-sm text-gray-500">
                    {formatarData(new Date())}
                </p>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3>ORDEM</h3>
                        <div className="bg-white rounded-lg shadow-md h-full border border-gray-300 overflow-x-auto">
                            <table className="min-w-full">
                                <thead>
                                    <tr className="bg-gray-100 text-gray-400">
                                        <th className="py-2 px-4 text-center">Key</th>
                                        <th className="py-2 px-4 text-center">Ordem de exibição</th>
                                    </tr>
                                </thead>
                                <tbody className='divide-y divide-gray-200'>
                                    {recortes.map(recorte => (
                                        <tr key={recorte.id}>
                                            <td className="py-2 px-4 text-center whitespace-nowrap">{capitalize(recorte.key)}</td>
                                            <td className="py-2 px-4 text-center whitespace-nowrap">{recorte.ordemExibicao}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">IMAGEM</h3>
                        <div className=' w-full h-full flex items-center'>
                            <div className="w-96 h-96 rounded-lg relative shadow-md border border-gray-300">
                                {recortes.map((recorte) => (
                                    <img
                                        key={recorte.id}
                                        src={recorte.imageUrl}
                                        alt={recorte.nomeModelo}
                                        className="absolute top-0 left-0 w-full h-full object-contain"
                                        style={{ zIndex: recorte.ordemExibicao }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>

    );
};

export default ModeloVisualizacao;