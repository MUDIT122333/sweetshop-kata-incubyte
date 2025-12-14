// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import API_URL from '../config';

// function Register() {
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');
//     const navigate = useNavigate();

//     const handleRegister = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await fetch(`${API_URL}/auth/register`, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ username, password })
//             });

//             const data = await res.json();

//             if (res.ok) {
//                 alert('Registration Successful! Please Login.');
//                 navigate('/login'); 
//             } else {
//                 setError(data.message);
//             }
//         } catch (err) {
//             setError('Failed to connect to server');
//         }
//     };

//     return (
//         <div className="flex items-center justify-center min-h-screen bg-gray-100">
//             <div className="bg-white p-8 rounded-lg shadow-md w-96">
//                 <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
//                     Create Account
//                 </h2>

//                 {error && (
//                     <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
//                         {error}
//                     </div>
//                 )}

//                 <form onSubmit={handleRegister}>
//                     <div className="mb-4">
//                         <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
//                         <input
//                             type="text"
//                             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             placeholder="Choose a username"
//                             value={username}
//                             onChange={(e) => setUsername(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <div className="mb-6">
//                         <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
//                         <input
//                             type="password"
//                             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             placeholder="Choose a password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 transition duration-200"
//                     >
//                         Register
//                     </button>
//                 </form>

//                 <p className="mt-4 text-center text-sm text-gray-600">
//                     Already have an account? <Link to="/login" className="text-blue-500 hover:underline">Login here</Link>
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default Register;


import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_URL from '../config';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch(`${API_URL} /auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (res.ok) {
                alert('Registration successful! Please login.');
                navigate('/login');
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (err) {
            setError('Unable to connect to server');
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-neutral-950">
            {/* Left Branding Section */}
            <div className="hidden lg:flex flex-col justify-center px-16 bg-gradient-to-br from-pink-600 via-rose-500 to-orange-400 text-white">
                <h1 className="text-5xl font-extrabold mb-6">Sweet Shop</h1>
                <p className="text-lg max-w-md opacity-90">
                    Manage sweets, track inventory, and enjoy a delightful shopping experience.
                </p>
                <div className="mt-12 space-y-3 text-sm opacity-90">
                    <p>✔ Premium quality sweets</p>
                    <p>✔ Secure & fast checkout</p>
                    <p>✔ Admin & customer dashboards</p>
                </div>
            </div>

            {/* Right Form Section */}
            <div className="flex items-center justify-center px-6">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Create your account</h2>
                    <p className="text-gray-500 mb-6">Start your sweet journey today</p>

                    {error && (
                        <div className="mb-4 rounded-lg bg-red-100 border border-red-200 px-4 py-2 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1">USERNAME</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-1">PASSWORD</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-4 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
                        >
                            Register
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-600">
                        Already registered?{' '}
                        <Link to="/login" className="font-semibold text-pink-600 hover:underline">
                            Login here
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;


