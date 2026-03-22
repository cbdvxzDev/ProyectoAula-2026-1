import { useState } from 'react';
import { Location } from '../types.tsx';
import { useForm, type FieldValues } from 'react-hook-form';
import { Toaster, toast } from 'sonner';
import { RecommendationCard } from './cards/recommendationcard.tsx';
import { motion } from 'framer-motion';

type FormFields = {
	price: number;
	temperature: number;
	popularity: number;
	beach: boolean;
	mountain: boolean;
	jungle: boolean;
	desert: boolean;
	historic: boolean;
	cultural: boolean;
	gastronomic: boolean;
	night_life: boolean;
	eco_tourism: boolean;
	adventure: boolean;
	selected: number;
};

export default function RecomenationSearchComponent() {

	const [ recommendedLocation, setRecommendedLocation ] = useState<Location[]>([]);
	const [ searched, setSearched ] = useState<boolean>(false);

	const [ buttonA, setButtonA ] = useState<boolean>(false);
	const [ buttonB, setButtonB ] = useState<boolean>(false);
	const [ buttonC, setButtonC ] = useState<boolean>(false);
	const [ buttonD, setButtonD ] = useState<boolean>(false);
	const [ buttonE, setButtonE ] = useState<boolean>(false);
	const [ buttonF, setButtonF ] = useState<boolean>(false);
	const [ buttonG, setButtonG ] = useState<boolean>(false);
	const [ buttonI, setButtonI ] = useState<boolean>(false);

	const { register, handleSubmit, formState: {isSubmitting}} = useForm<FormFields>();

	const onSubmit = handleSubmit(async (data: FieldValues) => {
		console.log('📤 Datos enviados:', data);
		// Inicializar valores booleanos
		data.beach = buttonA;
		data.mountain = buttonB;
		data.jungle = false;
		data.desert = false;
		data.historic = buttonC;
		data.cultural = buttonD;
		data.gastronomic = buttonE;
		data.night_life = buttonF;
		data.eco_tourism = buttonG;
		data.adventure = buttonI;

		// Calcular popularidad basado en selección
		if (data.selected === 1 || data.selected === "1") {
			data.popularity = Math.floor(Math.random() * (4 - 1 + 1)) + 1;
		} else if (data.selected === 2 || data.selected === "2") {
			data.popularity = Math.floor(Math.random() * (7 - 4 + 1)) + 4;
		} else {
			data.popularity = Math.floor(Math.random() * (10 - 7 + 1)) + 7;
		}

		// Convertir a números si vienen como strings
		data.price = Number(data.price);
		data.temperature = Number(data.temperature);

		console.log('📤 Datos finales:', data); 

		try {
			const response = await fetch(
				`${import.meta.env.VITE_BACKEND_URL}/recommendation/recommend`,{
					method: 'POST',
					headers: {'Content-Type': 'application/json'},
					body: JSON.stringify(data)
				}
			);

			console.log('📥 Response status:', response.status); 

			if (response.ok) {
				const content = await response.json();
				console.log('✅ Contenido recibido:', content); 
				
				setRecommendedLocation(content);
				setSearched(true);

				toast.success('¡Destinos encontrados!', {
					className: 'bg-green-500 text-white rounded-lg shadow-lg',
				});

			} else {
				const errorText = await response.text();
				console.error('❌ Error del servidor:', errorText);
				
				toast.error(
					'Ha ocurrido un error en la búsqueda, vuelva a intentarlo',
					{
						className: 'bg-red-500 text-white rounded-lg shadow-lg',
					}
				);
			}
		} catch (error) {
			console.error('❌ Error de red:', error);
			toast.error('Ha ocurrido un error en el servidor. Verifica tu conexión.', {
				className: 'bg-red-500 text-white rounded-lg shadow-lg',
			});
		}
	});

	const reset = () => {
		setSearched(false);
		setRecommendedLocation([]);
		
		// Reset todos los botones
		setButtonA(false);
		setButtonB(false);
		setButtonC(false);
		setButtonD(false);
		setButtonE(false);
		setButtonF(false);
		setButtonG(false);
		setButtonI(false);
	};

	const alterButtonAState = () => {
		setButtonA(prevState => !prevState);
	}

	const alterButtonBState = () => {
		setButtonB(prevState => !prevState);
	}

	const alterButtonCState = () => {
		setButtonC(prevState => !prevState);
	}

	const alterButtonDState = () => {
		setButtonD(prevState => !prevState);
	}

	const alterButtonEState = () => {
		setButtonE(prevState => !prevState);
	}

	const alterButtonFState = () => {
		setButtonF(prevState => !prevState);
	}

	const alterButtonGState = () => {
		setButtonG(prevState => !prevState);
	}

	const alterButtonIState = () => {
		setButtonI(prevState => !prevState);
	}

    return (
        <div id='recommendation' className="px-4 lg:px-8 py-16 bg-gray-50">
            <Toaster richColors position="top-right" duration={4000} />

            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        ¿No sabes a dónde ir?
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Déjanos ayudarte a encontrar tu próximo destino ideal
                    </p>
                </div>

                {!searched ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} layout>
                        <div className="flex justify-center">
                            <form onSubmit={onSubmit} className="w-full max-w-4xl">
                                <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-10">
                                    <h3 className="text-2xl font-semibold text-gray-900 mb-6">¿Qué buscas en tu viaje?</h3>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Presupuesto (COP)
                                            </label>
                                            <input 
                                                type="number" 
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none" 
                                                placeholder="300000" 
                                                min="0"
                                                {...register('price', { 
                                                    required: 'El presupuesto es requerido',
                                                    min: { value: 1, message: 'El presupuesto debe ser mayor a 0' }
                                                })} 
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Temperatura (°C)
                                            </label>
                                            <input 
                                                type="number" 
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 outline-none" 
                                                placeholder="22" 
                                                {...register('temperature', { 
                                                    required: 'La temperatura es requerida',
                                                    min: { value: -50, message: 'Temperatura mínima: -50°C' },
                                                    max: { value: 50, message: 'Temperatura máxima: 50°C' }
                                                })} 
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Popularidad
                                            </label>
                                            <select 
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 cursor-pointer outline-none" 
                                                {...register('selected', { required: true })}
                                            >
                                                <option value="1">Baja</option>
                                                <option value="2">Normal</option>
                                                <option value="3">Alta</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="mb-8">
                                        <h4 className="text-lg font-medium text-gray-900 mb-4">
                                            ¿Qué te interesa de tu destino?
                                        </h4>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {[
                                                { label: 'Playas', state: buttonA, setState: alterButtonAState },
                                                { label: 'Montañas', state: buttonB, setState: alterButtonBState },
                                                { label: 'Histórico', state: buttonC, setState: alterButtonCState },
                                                { label: 'Cultural', state: buttonD, setState: alterButtonDState },
                                                { label: 'Gastronómico', state: buttonE, setState: alterButtonEState },
                                                { label: 'Nocturno', state: buttonF, setState: alterButtonFState },
                                                { label: 'Eco Turismo', state: buttonG, setState: alterButtonGState },
                                                { label: 'Aventura', state: buttonI, setState: alterButtonIState }
                                            ].map((btn, index) => (
                                                <button 
                                                    key={index} 
                                                    type="button" 
                                                    onClick={btn.setState} 
                                                    className={`px-4 py-3 rounded-lg border-2 font-medium transition-all ${
                                                        btn.state 
                                                            ? 'bg-gray-900 text-white border-gray-900' 
                                                            : 'bg-white text-gray-700 border-gray-300 hover:border-gray-900'
                                                    }`}
                                                >
                                                    {btn.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-center">
                                        <button 
                                            type="submit" 
                                            disabled={isSubmitting} 
                                            className="px-12 py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? 'Buscando...' : 'Buscar Destinos'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} layout>
                        <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-10">
                            <div className="mb-8">
                                <p className="text-gray-600 mb-2">Basándonos en tus preferencias</p>
                                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                                    Te recomendamos estos destinos
                                </h3>
                            </div>

                            {recommendedLocation.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                                    {recommendedLocation.map((element) => (
                                        <RecommendationCard 
                                            key={element.locationID} 
                                            locationID={element.locationID.toString()} 
                                            cityName={element.cityName} 
                                            countryName={''} 
                                            iataCode={element.iataCode} 
                                            airportName={''} 
                                            featured={false} 
                                            cheapestPrice={element.cheapestPrice} 
                                        />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <p className="text-gray-500 text-lg">
                                        No encontramos destinos que coincidan con tus criterios
                                    </p>
                                </div>
                            )}

                            <div className="flex flex-col lg:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-200">
                                <p className="text-gray-600">
                                    ¿No encontraste lo que buscabas? Intenta con otros criterios
                                </p>
                                <button 
                                    onClick={reset} 
                                    className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all shadow-lg"
                                >
                                    Buscar de nuevo
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}