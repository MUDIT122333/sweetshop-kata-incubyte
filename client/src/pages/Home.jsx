// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import API_URL from '../config';

// function Home() {
//     const [sweets, setSweets] = useState([]);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [error, setError] = useState('');
//     const [userRole, setUserRole] = useState('');
//     const navigate = useNavigate();

//     useEffect(() => {
//         const fetchSweets = async () => {
//             const token = localStorage.getItem('auth-token');

//             try {
//                 const res = await fetch(`${API_URL}/sweets`, {
//                     headers: { 'auth-token': token }
//                 });
//                 if (res.status === 401) {
//                     navigate('/login');
//                     return;
//                 }
//                 const data = await res.json();
//                 setSweets(data);
//                 const role = localStorage.getItem('user-role');
//                 setUserRole(role);
//             } catch (err) {
//                 setError('Failed to load sweets');
//             }
//         };
//         fetchSweets();
//     }, [navigate]);

//     const handleLogout = () => {
//         localStorage.removeItem('auth-token');
//         localStorage.removeItem('user-role');
//         navigate('/login');
//     };

//     const filteredSweets = sweets.filter(sweet =>
//         sweet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         sweet.category.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     const handlePurchase = async (id) => {
//         const token = localStorage.getItem('auth-token');
//         if (!token) {
//             alert("Please login to purchase!");
//             navigate('/login');
//             return;
//         }

//         try {
//             const res = await fetch(`${API_URL}/sweets/${id}/purchase`, {
//                 method: 'POST',
//                 headers: {
//                     'auth-token': token,
//                     'Content-Type': 'application/json'
//                 }
//             });
//             const data = await res.json();
//             if (res.ok) {
//                 setSweets(sweets.map(sweet =>
//                     sweet._id === id ? { ...sweet, quantity: data.quantity } : sweet
//                 ));
//                 alert("Purchase Successful! 🍬");
//             } else {
//                 alert(data.message);
//             }
//         } catch (err) {
//             alert("Error purchasing sweet");
//         }
//     };

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this sweet?")) return;
//         const token = localStorage.getItem('auth-token');

//         try {
//             await fetch(`${API_URL}/sweets/${id}`, {
//                 method: 'DELETE',
//                 headers: { 'auth-token': token }
//             });
//             setSweets(sweets.filter(s => s._id !== id));
//         } catch (err) {
//             alert("Failed to delete sweet");
//         }
//     };

//     const handleRestock = async (id) => {
//         const token = localStorage.getItem('auth-token');
//         try {
//             const res = await fetch(`${API_URL}/sweets/${id}/restock`, {
//                 method: 'POST',
//                 headers: { 'auth-token': token }
//             });
//             const data = await res.json();
//             setSweets(sweets.map(s => s._id === id ? { ...s, quantity: data.quantity } : s));
//         } catch (err) {
//             alert("Failed to restock");
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gray-50">
//             <nav className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
//                 <div className="flex items-center gap-3">
//                     <h1 className="text-xl font-bold text-pink-600">(❁´◡`❁) Sweet Shop</h1>

//                     {userRole === 'admin' && (
//                         <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded border border-red-200">
//                             ADMIN PANEL
//                         </span>
//                     )}
//                 </div>

//                 <div className="flex gap-4 items-center">
//                     {userRole === 'admin' && (
//                         <button
//                             onClick={() => navigate('/add')}
//                             className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition-colors"
//                         >
//                             + Add Sweet
//                         </button>
//                     )}

//                     {/* 👇 FIXED: "My Orders" only shows if you are NOT an admin */}
//                     {userRole !== 'admin' && (
//                         <button
//                             onClick={() => navigate('/orders')}
//                             className="text-gray-600 hover:text-blue-500 font-medium"
//                         >
//                             My Orders
//                         </button>
//                     )}

//                     <button
//                         onClick={handleLogout}
//                         className="text-gray-600 hover:text-red-500 font-medium"
//                     >
//                         Logout
//                     </button>
//                 </div>
//             </nav>

//             <div className="container mx-auto p-8">
//                 <div className="mb-8 flex justify-center">
//                     <input
//                         type="text"
//                         placeholder="Search for chocolates, candies..."
//                         className="w-full max-w-md px-4 py-2 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                 </div>

//                 {error && <p className="text-red-500 text-center">{error}</p>}

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {filteredSweets.map(sweet => (
//                         <div key={sweet._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col justify-between">

//                             <div className="p-6">
//                                 <div className="flex justify-between items-start mb-4">
//                                     <div>
//                                         <h3 className="text-xl font-bold text-gray-800">{sweet.name}</h3>
//                                         <span className="inline-block bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded-full mt-1">
//                                             {sweet.category}
//                                         </span>
//                                     </div>
//                                     <p className="text-2xl font-bold text-green-600">₹{sweet.price}</p>
//                                 </div>

//                                 <div className="flex justify-between items-center mt-6">
//                                     <p className={`text-sm font-medium ${sweet.quantity > 0 ? 'text-gray-600' : 'text-red-500'}`}>
//                                         Stock: {sweet.quantity} Kg
//                                     </p>

//                                     <button
//                                         className={`px-4 py-2 rounded-lg font-bold text-white transition-colors duration-200 
//                                             ${sweet.quantity > 0
//                                                 ? 'bg-blue-500 hover:bg-blue-600'
//                                                 : 'bg-gray-400 cursor-not-allowed'
//                                             }`}
//                                         disabled={sweet.quantity === 0}
//                                         onClick={() => handlePurchase(sweet._id)}
//                                     >
//                                         {sweet.quantity > 0 ? 'Purchase' : 'Out of Stock'}
//                                     </button>
//                                 </div>
//                             </div>

//                             {userRole === 'admin' && (
//                                 <div className="bg-gray-50 px-6 py-3 border-t flex gap-2">
//                                     <button
//                                         onClick={() => handleRestock(sweet._id)}
//                                         className="flex-1 bg-yellow-500 text-white py-1 rounded hover:bg-yellow-600 text-xs font-bold"
//                                     >
//                                         +5 Stock
//                                     </button>
//                                     <button
//                                         onClick={() => navigate(`/edit/${sweet._id}`)}
//                                         className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600 text-xs font-bold"
//                                     >
//                                         Edit
//                                     </button>
//                                     <button
//                                         onClick={() => handleDelete(sweet._id)}
//                                         className="flex-1 bg-red-600 text-white py-1 rounded hover:bg-red-700 text-xs font-bold"
//                                     >
//                                         Delete
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     ))}
//                 </div>

//                 {filteredSweets.length === 0 && (
//                     <p className="text-center text-gray-500 mt-10">No sweets found.</p>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default Home;

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_URL from '../config';

function Home() {
    const [sweets, setSweets] = useState([]);
    const [query, setQuery] = useState('');
    const [role, setRole] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            const token = localStorage.getItem('auth-token');
            try {
                const res = await fetch(`${API_URL}/sweets`, {
                    headers: { 'auth-token': token }
                });
                if (res.status === 401) return navigate('/login');
                setSweets(await res.json());
                setRole(localStorage.getItem('user-role'));
            } catch { }
        };
        load();
    }, [navigate]);

    const logout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const buy = async (id) => {
        const token = localStorage.getItem('auth-token');
        const res = await fetch(`${API_URL}/sweets/${id}/purchase`, {
            method: 'POST',
            headers: { 'auth-token': token }
        });
        const data = await res.json();
        if (res.ok) {
            setSweets(prev => prev.map(s => s._id === id ? { ...s, quantity: data.quantity } : s));
        } else alert(data.message);
    };

    const filtered = sweets.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-[#faf7f3] text-gray-900">

            {/* Top Bar */}
            <header className="border-b bg-white">
                <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
                    <h1 className="text-3xl font-extrabold tracking-tight">
                        SWEET<span className="text-amber-500">É</span>
                    </h1>

                    <div className="flex items-center gap-6">
                        {role !== 'admin' && (
                            <button onClick={() => navigate('/orders')} className="font-medium hover:underline">
                                Orders
                            </button>
                        )}
                        {role === 'admin' && (
                            <button
                                onClick={() => navigate('/add')}
                                className="rounded-full bg-black text-white px-5 py-2 text-sm font-semibold hover:opacity-90"
                            >
                                Add Product
                            </button>
                        )}
                        <button onClick={logout} className="text-sm text-gray-500 hover:text-black">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-5xl font-extrabold leading-tight">
                        Handcrafted <br /> sweets for <br />
                        <span className="text-amber-500">every mood</span>
                    </h2>
                    <p className="mt-6 text-lg text-gray-600 max-w-md">
                        Discover artisan candies and desserts prepared with care,
                        tradition and a modern touch.
                    </p>

                    <input
                        type="text"
                        placeholder="Search delicacies..."
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        className="mt-8 w-full max-w-md rounded-full border px-6 py-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                </div>

                <div className="relative">
                    <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-amber-200 blur-3xl" />
                    <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-pink-200 blur-3xl" />
                    <div className="relative rounded-3xl bg-white shadow-xl p-10">
                        <p className="text-sm uppercase tracking-widest text-gray-500">Today’s Pick</p>
                        <h3 className="text-3xl font-bold mt-2">
                            {sweets[0]?.name || 'Chef Special'}
                        </h3>
                        <p className="mt-4 text-gray-600">
                            Limited batches • Freshly stocked • Premium quality
                        </p>
                    </div>
                </div>
            </section>

            {/* Product Section */}
            <section className="max-w-7xl mx-auto px-8 pb-24">
                <h3 className="text-2xl font-bold mb-10">Our Collection</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                    {filtered.map(item => (
                        <div
                            key={item._id}
                            className="group rounded-3xl bg-white p-8 shadow-sm hover:shadow-2xl transition-all"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-xl font-bold">{item.name}</h4>
                                    <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                                </div>
                                <span className="text-xl font-extrabold text-emerald-600">
                                    ₹{item.price}
                                </span>
                            </div>

                            <div className="mt-6 flex justify-between items-center">
                                <span className={`text-sm font-medium ${item.quantity > 0 ? 'text-gray-600' : 'text-red-500'
                                    }`}>
                                    {item.quantity > 0 ? `${item.quantity} Kg left` : 'Sold Out'}
                                </span>

                                <button
                                    disabled={item.quantity === 0}
                                    onClick={() => buy(item._id)}
                                    className={`rounded-full px-5 py-2 text-sm font-bold transition
                                        ${item.quantity > 0
                                            ? 'bg-black text-white hover:bg-gray-800'
                                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                >
                                    Buy
                                </button>
                            </div>

                            {role === 'admin' && (
                                <div className="mt-6 grid grid-cols-3 gap-2">
                                    <button
                                        onClick={() => navigate(`/edit/${item._id}`)}
                                        className="rounded-lg border py-1 text-xs hover:bg-gray-100"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => fetch(`${API_URL}/sweets/${item._id}/restock`, {
                                            method: 'POST',
                                            headers: { 'auth-token': localStorage.getItem('auth-token') }
                                        })}
                                        className="rounded-lg border py-1 text-xs hover:bg-gray-100"
                                    >
                                        Restock
                                    </button>
                                    <button
                                        onClick={() => fetch(`${API_URL}/sweets/${item._id}`, {
                                            method: 'DELETE',
                                            headers: { 'auth-token': localStorage.getItem('auth-token') }
                                        }).then(() => setSweets(prev => prev.filter(s => s._id !== item._id)))}
                                        className="rounded-lg border py-1 text-xs text-red-500 hover:bg-red-50"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p className="text-center mt-20 text-gray-500">
                        No sweets match your search 🍪
                    </p>
                )}
            </section>
        </div>
    );
}

export default Home;
