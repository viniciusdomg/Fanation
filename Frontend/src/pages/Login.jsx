import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api'; 
import Header from '../components/Header';
import FanationLogo from '../components/FanationLogo';
import EyeIcon from '../components/ViewPassword';
import EyeOffIcon from '../components/UnviewPassword';

const LoginPage = () => {
  const [senha, setSenha] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await login(senha);
      const { token } = response.data;
      localStorage.setItem('authToken', token);
      navigate('/');
    } catch (err) {
      setError('Senha inválida. Por favor, tente novamente.');
      console.error('Erro de login:', err);
    }
  };

  return (
    <div className="min-h-screen md:bg-white flex flex-col">
      <div className="hidden md:block">
        <Header/>
      </div>

      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white md:bg-transparent rounded-lg shadow-md md:shadow-none p-8 md:p-0">
          
          <div className="text-center space-y-2 mb-6">
            <div className="flex justify-center">
                <FanationLogo className="text-[var(--letter-purple)]" />
                <h1 className="px-2 text-xl font-bold">Fanation</h1>
            </div>
            <h2 className="text-2xl font-bold text-fanation-purple text-[var(--letter-purple)]">Bem-vindo ao Fanation</h2>
            <p className="text-gray-600 text-lg">Acesse a sua conta para iniciar</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="senha" className="text-sm font-medium text-gray-700">
                Inserir senha
              </label>
              <div className="relative mt-1">
                <input
                  id="senha"
                  name="senha"o
                  type={isPasswordVisible ? 'text' : 'password'}
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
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
            </div>
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
            <div>
              <button
                type="submit"
                className="w-full px-4 py-3 font-bold text-white bg-black rounded-md hover:bg-gray-800 focus:outline-none"
              >
                Acessar
              </button>
            </div>
          </form>
        </div>
      </main>

      <footer className="text-center p-4 text-sm text-gray-500">
        Desenvolvido pelo SeuBoné
      </footer>
    </div>
  );
};

export default LoginPage;