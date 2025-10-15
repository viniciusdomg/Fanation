import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getRecorteById, createRecorte, updateRecorte, uploadRecorteImage, deleteRecorte } from '../services/api.js';
import ToggleSwitch from '../components/ToggleSwitch';
import formatarData from '../services/formatarData.js';
import InfoModal from '../components/InfoModal.jsx';

const formOptions = {
    tipoRecorte: ['frente', 'aba', 'lateral'],
    posicaoRecorte: ['frente', 'traseira'],
    materialRecorte: ['linho'],
    corMaterial: ['azul marinho', 'laranja'],
    tipoProduto: ['americano', 'trucker']
};

const PecasFormulario = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    const [formData, setFormData] = useState({
        nomeModelo: '',
        sku: '',
        ordemExibicao: '',
        tipoRecorte: '',
        posicaoRecorte: '',
        tipoProduto: '',
        materialRecorte: '',
        corMaterial: '',
        status: true,
        key: ''
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(isEditing);
    const [modalState, setModalState] = useState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });

    const { tipoProduto, tipoRecorte, materialRecorte, corMaterial } = formData;

    useEffect(() => {
        if (tipoProduto && tipoRecorte && materialRecorte && corMaterial) {
            const baseName = `${tipoProduto}-${tipoRecorte}-${materialRecorte}-${corMaterial}`;
            const generatedKey = baseName.toLowerCase().replace(/ /g, '_').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            setFormData(prevState => {
                if (prevState.key !== generatedKey) {
                    return { ...prevState, key: generatedKey };
                }
                return prevState;
            });
        } else {
            setFormData(prevState => {
                if (prevState.key !== '') {
                    return { ...prevState, key: '' };
                }
                return prevState;
            });
        }
    }, [tipoProduto, tipoRecorte, materialRecorte, corMaterial]);

    useEffect(() => {
        if (isEditing) {
            const fetchRecorte = async () => {
                try {
                    const response = await getRecorteById(id);
                    const recorteData = response.data;
                    setFormData(recorteData);
                    if (recorteData.imageUrl) {
                        setImagePreview(recorteData.imageUrl);
                    }
                } catch (error) {
                    setModalState({
                        isOpen: true,
                        title: 'Erro de Validação',
                        message: error.response?.data?.error || 'Ocorreu um erro ao buscar os recortes.',
                        type: 'error',
                    });
                } finally {
                    setLoading(false);
                }
            };
            fetchRecorte();
        }
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleToggleStatus = () => {
        setFormData(prevState => ({
            ...prevState,
            status: !prevState.status
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const dataToSend = formData;
        try {
            if (isEditing) {
                await updateRecorte(id, dataToSend);
                if (selectedFile) {
                    await uploadRecorteImage(id, selectedFile);
                }
            } else {
                const response = await createRecorte(dataToSend);
                const newRecorteId = response.data.id;
                if (selectedFile) {
                    await uploadRecorteImage(newRecorteId, selectedFile);
                }
            }
            setModalState({
                isOpen: true,
                title: 'Sucesso!',
                message: `Peça ${isEditing ? 'atualizada' : 'criada'} com sucesso!`,
                type: 'success',
                onConfirm: null,
                onCloseAction: () => navigate('/')
            });
        } catch (error) {
            setModalState({
                isOpen: true,
                title: 'Erro de Validação',
                message: error.response?.data?.error || 'Ocorreu um erro ao buscar os recortes.',
                type: 'error',
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        setLoading(true);
        try {
            await deleteRecorte(id);
            setModalState({
                isOpen: true,
                title: 'Sucesso!',
                message: 'A peça foi excluída permanentemente.',
                type: 'success',
                onConfirm: null,
                onCloseAction: () => navigate('/')
            });
        } catch (error) {
            setModalState({
                isOpen: true,
                title: 'Erro de Validação',
                message: error.response?.data?.error || 'Ocorreu um erro ao buscar os recortes.',
                type: 'error',
            });
        } finally {
            setLoading(false);
        }
    };

    const openDeleteConfirmation = () => {
        setModalState({
            isOpen: true,
            title: 'Confirmar Exclusão',
            message: 'Tem certeza que deseja excluir esta peça? A ação não pode ser desfeita.',
            onConfirm: handleDelete,
        });
    };

    const closeModal = () => {
        if (modalState.onCloseAction) {
            modalState.onCloseAction();
        }
        setModalState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });
    };

    if (loading) return <p>Carregando dados da peça...</p>;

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

            <form onSubmit={handleSubmit} className="space-y-6">
                <div class="bg-white p-4 rounded-lg shadow-sm shadow-gray-500 flex flex-col md:flex-row md:justify-between items-center gap-4 md:gap-0">
                    <div className="flex items-center text-gray-500">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <span>Alterações não salvas</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link to="/" className="bg-gray-200 hover:bg-gray-300 text-black font-bold py-2 px-4 rounded duration-200 ease-out">
                            Descartar
                        </Link>
                        <button type="submit"
                            className="bg-black hover:bg-gray-800 hover:cursor-pointer text-white font-bold py-2 px-4 rounded duration-200 ease-out">
                            Salvar
                        </button>
                    </div>
                </div>

                <div className="p-6 rounded-lg ">
                    <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4 mb-4">
                        <div>
                            <Link to='/'> <h1
                                className="inline-block text-2xl font-bold mb-4 transform transition-transform duration-200 ease-in-out hover:scale-105 active:scale-95 hover:text-[var(--letter-purple)]"
                            >{isEditing ? `← Modelo ${capitalize(formData.nomeModelo)}` : '← Adicionar Nova Peça'}</h1></Link>
                            <p className="text-sm text-gray-500">
                                {isEditing ? formatarData(formData.atualizadoEm) : formatarData(new Date())}
                            </p>
                        </div>
                        <div className='flex items-center gap-4'>
                            <ToggleSwitch
                                label={formData.status ? 'Ativo' : 'Inativo'}
                                enabled={formData.status}
                                onToggle={handleToggleStatus}
                                activeColorClass="border-[var(--fanation-purple)]"
                            />
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={openDeleteConfirmation}
                                    className="bg-rose-600 hover:bg-rose-900 hover:cursor-pointer text-white font-bold py-2 px-4 rounded duration-200 ease-out"
                                >
                                    Excluir
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-6">
                        <div className="lg:col-span-2 bg-white rounded-lg">
                            <div className="space-y-4 border-1 border-gray-300 rounded-2xl p-6">
                                <h3 className="text-lg font-semibold mb-4 pb-2">Especificações</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="nomeModelo">Nome do Modelo</label>
                                        <input type="text" name="nomeModelo" value={formData.nomeModelo} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="tipoRecorte">Tipo do recorte</label>
                                        <select name="tipoRecorte" value={formData.tipoRecorte} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3">
                                            <option value="">Escolher</option>
                                            {formOptions.tipoRecorte.map(option => (
                                                <option key={option} value={option}>{capitalize(option)}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="posicaoRecorte">Posição da imagem</label>
                                        <select name="posicaoRecorte" value={formData.posicaoRecorte} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3">
                                            <option value="">Escolher</option>
                                            {formOptions.posicaoRecorte.map(option => (
                                                <option key={option} value={option}>{capitalize(option)}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="ordemExibicao">Ordem de exibição</label>
                                        <input type="number" name="ordemExibicao" value={formData.ordemExibicao} onChange={handleChange} className="mt-1 p-3 block w-full border-gray-300 rounded-md shadow-sm" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-1 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="tipoProduto">Tipo do Produto</label>
                                        <select name="tipoProduto" value={formData.tipoProduto} onChange={handleChange} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3">
                                            <option value="">Escolher</option>
                                            {formOptions.tipoProduto.map(option => (
                                                <option key={option} value={option}>{capitalize(option)}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="materialRecorte">Tecidos</label>
                                        <select name="materialRecorte" value={formData.materialRecorte} onChange={handleChange} className="mt-1 p-3 block w-full border-gray-300 rounded-md shadow-sm">
                                            <option value="">Escolher</option>
                                            {formOptions.materialRecorte.map(option => (
                                                <option key={option} value={option}>{capitalize(option)}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700" htmlFor="corMaterial">Cor do tecido</label>
                                        <select name="corMaterial" value={formData.corMaterial} onChange={handleChange} className="mt-1 p-3 block w-full border-gray-300 rounded-md shadow-sm">
                                            <option value="">Escolher</option>
                                            {formOptions.corMaterial.map(option => (
                                                <option key={option} value={option}>{capitalize(option)}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="text-lg font-semibold mb-4 pb-2">Dados do Produto</h3>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700" htmlFor="sku">Dados do produto (SKU)</label>
                                    <input type="text" name="sku" value={formData.sku} onChange={handleChange} className="mt-1 p-3 block w-full border-gray-300 rounded-md shadow-sm" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700" htmlFor="key">Chave key gerada</label>
                                <input
                                    type="text"
                                    name="key"
                                    value={formData.key}
                                    readOnly
                                    className="mt-1 p-3 block w-full border-gray-300 rounded-md shadow-sm bg-gray-100 text-gray-500 cursor-not-allowed"
                                    placeholder="Preencha os campos para gerar a chave"
                                />
                            </div>
                        </div>
                    </div>
                </div>


                <div className="bg-white p-6 rounded-lg border border-gray-300">
                    <h3 className="text-lg font-semibold mb-4">Mídia</h3>
                    <div className="flex flex-wrap gap-6 items-center">
                        {imagePreview && (
                            <div className="relative max-w-130 h-auto">
                                <img src={imagePreview} alt="Pré-visualização" className="w-full h-full object-cover rounded-md shadow-md" />
                                <button type="button" onClick={() => { setImagePreview(null); setSelectedFile(null); }} className="absolute -top-2 -right-2 bg-gray-500 text-white rounded-full p-1 leading-none shadow-lg hover:cursor-pointer">&times;</button>
                            </div>
                        )}

                        <label htmlFor="file-upload" className="relative cursor-pointer w-48 h-48 flex flex-col items-center justify-center border-2 border-gray-300 border-dashed rounded-md hover:border-indigo-500 transition-colors">
                            <div className="space-y-1 text-center">
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                <span className="text-sm text-indigo-600">Carregar arquivo</span>
                                <p className="text-xs text-gray-500">Escolha ou arraste</p>
                                <input id="file-upload" name="file-upload" type="file" onChange={handleFileChange} className="sr-only" />
                            </div>
                        </label>
                    </div>
                </div>
            </form>
        </>

    );
};

export default PecasFormulario;