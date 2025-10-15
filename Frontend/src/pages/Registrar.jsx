import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import Header from '../components/Header';
import FanationLogo from '../components/FanationLogo';
import EyeIcon from '../components/ViewPassword';
import EyeOffIcon from '../components/UnviewPassword';
import InfoModal from '../components/InfoModal';

const Registrar = () => {
    const [formData, setFormData] = useState({
        email: '',
        senha: '',
    });
    const [modalState, setModalState] = useState({ isOpen: false, title: '', message: '', type: 'info' });
    const navigate = useNavigate();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            setModalState({
                isOpen: true,
                title: 'Sucesso!',
                message: 'Cadastro realizado com sucesso! Você será redirecionado para o login.',
                type: 'success',
                onCloseAction: () => navigate('/login'),
            });
        } catch (err) {
            const errorMsg = err.response?.data?.error || 'Não foi possível realizar o cadastro. Tente novamente.';
            setModalState({
                isOpen: true,
                title: 'Erro no Cadastro',
                message: errorMsg,
                type: 'error',
            });
        }
    };

    const closeModal = () => {
        if (modalState.onCloseAction) {
            modalState.onCloseAction();
        }
        setModalState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null, onCloseAction: null });
    };

    return (
        <>
            <InfoModal
                isOpen={modalState.isOpen}
                onClose={closeModal}
                title={modalState.title}
                message={modalState.message}
                type={modalState.type}
            />
            <div className="min-h-screen md:bg-white flex flex-col">
                <div className="hidden md:block">
                    <Header />
                </div>

                <main className="flex-grow flex items-center justify-center p-4">
                    <div className="w-full max-w-sm bg-white md:bg-transparent rounded-lg shadow-md md:shadow-none p-8 md:p-0">

                        <div className="text-center space-y-2 mb-6">
                            <div className="flex justify-center">
                                <FanationLogo className="text-[var(--letter-purple)]" />
                                <h1 className="px-2 text-xl font-bold">Fanation</h1>
                            </div>
                            <h2 className="text-2xl font-bold text-fanation-purple text-[var(--letter-purple)]">Crie sua Conta</h2>
                            <p className="text-gray-600 text-lg">Preencha os dados para se registrar</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="email" className="text-sm font-medium text-gray-700">
                                    E-mail
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-fanation-purple focus:border-fanation-purple"
                                    placeholder="seuemail@exemplo.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="senha" className="text-sm font-medium text-gray-700">
                                    Senha
                                </label>
                                <div className="relative mt-1">
                                    <input
                                        id="senha"
                                        name="senha"
                                        type={isPasswordVisible ? 'text' : 'password'}
                                        required
                                        value={formData.senha}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-fanation-purple focus:border-fanation-purple"
                                        placeholder="Digite sua senha"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
                                    </button>
                                </div>
                                <p className="mt-2 text-xs text-gray-500">
                                    A senha deve ter no mínimo 8 caracteres, incluindo uma letra maiúscula, uma minúscula, um número e um caracter especial.
                                </p>
                            </div>
                            <div>
                                <button
                                    type="submit"
                                    className="w-full mt-2 px-4 py-3 font-bold text-white bg-black rounded-md hover:bg-gray-800 hover:cursor-pointer focus:outline-none"
                                >
                                    Cadastrar
                                </button>
                            </div>
                        </form>
                        <p className="text-center text-sm text-gray-600 mt-4">
                            Já possui uma conta?{' '}
                            <Link to="/login" className="font-medium text-[var(--letter-purple)] hover:underline">
                                Faça login
                            </Link>
                        </p>
                    </div>
                </main>

                <footer className="text-center p-4 text-sm text-gray-500">
                    Desenvolvido pelo SeuBoné
                </footer>
            </div>
        </>
    );
};

export default Registrar;