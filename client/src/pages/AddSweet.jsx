// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import API_URL from '../config';

// function AddSweet() {
//     const [name, setName] = useState('');
//     const [category, setCategory] = useState('');
//     const [price, setPrice] = useState('');
//     const [quantity, setQuantity] = useState('');
//     const navigate = useNavigate();

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const token = localStorage.getItem('auth-token');

//         try {
//             const res = await fetch(`${API_URL}/sweets`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'auth-token': token
//                 },
//                 body: JSON.stringify({
//                     name,
//                     category,
//                     price: Number(price),
//                     quantity: Number(quantity)
//                 })
//             });

//             if (res.ok) {
//                 alert('Sweet Added Successfully! 🍨');
//                 navigate('/'); // Go back home to see it
//             } else {
//                 alert('Failed to add sweet');
//             }
//         } catch (err) {
//             alert('Error connecting to server');
//         }
//     };

//     return (
//         <div className="flex items-center justify-center min-h-screen bg-pink-50">
//             <div className="bg-white p-8 rounded-lg shadow-md w-96 border border-pink-100">
//                 <h2 className="text-2xl font-bold mb-6 text-center text-pink-600">
//                     Add New Sweet
//                 </h2>

//                 <form onSubmit={handleSubmit}>
//                     <div className="mb-4">
//                         <label className="block text-gray-700 text-sm font-bold mb-2">Sweet Name</label>
//                         <input
//                             type="text"
//                             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
//                             value={name}
//                             onChange={(e) => setName(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <div className="mb-4">
//                         <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
//                         <input
//                             type="text"
//                             placeholder="e.g. Chocolate, Hard Candy"
//                             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
//                             value={category}
//                             onChange={(e) => setCategory(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <div className="flex gap-4 mb-6">
//                         <div className="w-1/2">
//                             <label className="block text-gray-700 text-sm font-bold mb-2">Price (₹)</label>
//                             <input
//                                 type="number"
//                                 className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
//                                 value={price}
//                                 onChange={(e) => setPrice(e.target.value)}
//                                 required
//                             />
//                         </div>
//                         <div className="w-1/2">
//                             <label className="block text-gray-700 text-sm font-bold mb-2">Quantity</label>
//                             <input
//                                 type="number"
//                                 className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
//                                 value={quantity}
//                                 onChange={(e) => setQuantity(e.target.value)}
//                                 required
//                             />
//                         </div>
//                     </div>

//                     <button
//                         type="submit"
//                         className="w-full bg-pink-500 text-white font-bold py-2 px-4 rounded hover:bg-pink-600 transition duration-200"
//                     >
//                         Add to Inventory
//                     </button>

//                     <button
//                         type="button"
//                         onClick={() => navigate('/')}
//                         className="w-full mt-2 text-gray-500 text-sm hover:underline"
//                     >
//                         Cancel
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// }

// export default AddSweet;



import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config';

export default function AddSweet() {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('auth-token');

        try {
            const res = await fetch(`${API_URL}/sweets`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': token
                },
                body: JSON.stringify({
                    name,
                    category,
                    price: Number(price),
                    quantity: Number(quantity)
                })
            });

            if (res.ok) {
                alert('Sweet Added Successfully 🍬');
                navigate('/');
            } else {
                alert('Failed to add sweet');
            }
        } catch (err) {
            alert('Error connecting to server');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50">
            <div className="w-full max-w-md bg-white/80 backdrop-blur-lg border border-pink-200 rounded-3xl shadow-2xl p-8">

                <h2 className="text-3xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-600 mb-2">
                    Add New Sweet
                </h2>
                <p className="text-center text-sm text-gray-500 mb-6">
                    Add a delicious item to your inventory
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Sweet Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Gulab Jamun"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                        <input
                            type="text"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="Chocolate, Traditional, Candy"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Price (₹)</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Quantity</label>
                            <input
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 rounded-xl text-white font-bold bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg transition"
                    >
                        Add to Inventory
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="w-full text-sm text-gray-500 hover:text-gray-700 transition"
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
}