import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Upload, Star, Plus, Trash2 } from 'lucide-react';

interface Meal {
  id: string;
  name: string;
  description: string;
  image: string;
  isBestSeller: boolean;
}

import { supabase } from '../lib/supabase';

export function AdminPanel() {
  const navigate = useNavigate();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      navigate('/login');
    }

    // Load meals from Supabase
    const fetchMeals = async () => {
      try {
        const { data, error } = await supabase.from('meals').select('*');
        if (error) throw error;
        
        if (data && data.length > 0) {
          setMeals(data);
        } else {
          setMeals([{ id: Date.now().toString(), name: '', description: '', image: '', isBestSeller: false }]);
        }
      } catch (error) {
        console.error('Erro ao carregar do Supabase:', error);
        // Fallback para localStorage se preferir
        const savedMeals = localStorage.getItem('meals');
        if (savedMeals) {
           setMeals(JSON.parse(savedMeals));
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchMeals();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/');
  };

  const handleAddMeal = () => {
    setMeals([...meals, { id: Date.now().toString(), name: '', description: '', image: '', isBestSeller: false }]);
  };

  const handleRemoveMeal = async (id: string) => {
    // Optimistic UI update
    setMeals(meals.filter(m => m.id !== id));
    
    // Remote
    if (!id.includes(Date.now().toString().substring(0, 5))) {
      await supabase.from('meals').delete().eq('id', id);
    }
  };

  const handleMealChange = (id: string, field: keyof Meal, value: string | boolean) => {
    setMeals(meals.map(m => {
      if (m.id === id) {
        if (field === 'isBestSeller' && value === true) {
          return { ...m, [field]: value };
        }
        return { ...m, [field]: value };
      }
      return m;
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Upsert envia os dados baseados no ID (vai atualizar se existir ou inserir novo se nao existir)
      const { error } = await supabase.from('meals').upsert(meals);
      if (error) throw error;
      alert('Cardápio salvo com sucesso no Supabase!');
    } catch (error) {
      console.error('Erro ao salvar no Supabase:', error);
      alert('Erro ao salvar no banco. Salvando localmente como backup.');
      localStorage.setItem('meals', JSON.stringify(meals));
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleMealChange(id, 'image', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 md:p-12 font-sans text-stone-800 selection:bg-red-200">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-stone-200/50 overflow-hidden border border-stone-100">
        <header className="bg-red-600 px-8 py-6 text-white flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Painel Administrativo</h1>
            <p className="text-red-100 mt-1">Gerencie as marmitas da semana</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleLogout}
              className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
            >
              Sair
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Ver Site
            </button>
          </div>
        </header>

        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-stone-800">Cardápio da Semana</h2>
            <button
              onClick={handleAddMeal}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Adicionar Marmita
            </button>
          </div>

          <div className="space-y-6">
            {meals.map((meal) => (
              <div key={meal.id} className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row gap-8 relative">
                <button
                  onClick={() => handleRemoveMeal(meal.id)}
                  className="absolute top-4 right-4 text-stone-400 hover:text-red-500 transition-colors"
                  title="Remover"
                >
                  <Trash2 className="w-5 h-5" />
                </button>

                <div className="w-full md:w-1/3 space-y-4">
                  <div className="aspect-square bg-stone-100 rounded-xl overflow-hidden relative border-2 border-dashed border-stone-300 group flex items-center justify-center">
                    {meal.image ? (
                      <img src={meal.image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center text-stone-500">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-stone-400" />
                        <span className="text-sm font-medium">Upload da foto</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(meal.id, e)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="w-full md:w-2/3 space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Nome do Prato</label>
                    <input
                      type="text"
                      value={meal.name}
                      onChange={(e) => handleMealChange(meal.id, 'name', e.target.value)}
                      placeholder="Ex: Escondidinho de Carne Seca"
                      className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1">Descrição</label>
                    <textarea
                      value={meal.description}
                      onChange={(e) => handleMealChange(meal.id, 'description', e.target.value)}
                      placeholder="Ex: Deliciosa massa de mandioca recheada com carne seca desfiada."
                      rows={3}
                      className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 resize-none"
                    />
                  </div>

                  <div className="flex items-center">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div className="relative flex items-center">
                        <input
                          type="checkbox"
                          checked={meal.isBestSeller}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setMeals(meals.map(m => ({ ...m, isBestSeller: m.id === meal.id })));
                            } else {
                              handleMealChange(meal.id, 'isBestSeller', false);
                            }
                          }}
                          className="w-5 h-5 cursor-pointer rounded border-stone-300 text-red-600 focus:ring-red-500"
                        />
                      </div>
                      <span className="flex items-center gap-2 text-stone-700 font-medium select-none">
                        <Star className={`w-5 h-5 ${meal.isBestSeller ? 'fill-yellow-400 text-yellow-400' : 'text-stone-400'}`} />
                        Mais vendida da semana
                      </span>
                    </label>
                  </div>
                </div>
              </div>
            ))}

            {meals.length === 0 && (
              <div className="text-center py-12 text-stone-500">
                Nenhuma marmita cadastrada. Clique em "Adicionar Marmita" para começar.
              </div>
            )}
          </div>

          <div className="mt-10 flex justify-end pt-6 border-t border-stone-100">
            <button
              onClick={handleSave}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-bold transition-colors flex items-center gap-2 shadow-lg shadow-red-600/20"
            >
              <Save className="w-5 h-5" />
              Salvar Cardápio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
