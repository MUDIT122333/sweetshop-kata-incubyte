// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import API_URL from '../config';

// function Login() {
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');
//     const navigate = useNavigate();

//     const handleLogin = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await fetch(`${API_URL}/auth/login`, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ username, password })
//             });
//             const data = await res.json();

//             if (res.ok) {
//                 localStorage.setItem('auth-token', data.token);
//                 localStorage.setItem('user-role', data.role); 
//                 navigate('/');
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
//                 <h2 className="text-2xl font-bold mb-6 text-center text-red-600">
//                     Login
//                 </h2>

//                 {error && (
//                     <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
//                         {error}
//                     </div>
//                 )}

//                 <form onSubmit={handleLogin}>
//                     <div className="mb-4">
//                         <label className="block text-gray-700 text-sm font-bold mb-2">Username</label>
//                         <input
//                             type="text"
//                             className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             placeholder="Enter username"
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
//                             placeholder="Enter password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 transition duration-200"
//                     >
//                         Sign In
//                     </button>
//                 </form>
//                 <p className="mt-4 text-center text-sm text-gray-600">
//                     Don't have an account? <Link to="/register" className="text-blue-500 hover:underline">Register here</Link>
//                 </p>
//             </div>
//         </div>
//     );
// }

// export default Login;


import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API_URL from '../config';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('auth-token', data.token);
                localStorage.setItem('user-role', data.role);
                navigate('/');
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Unable to connect to server');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
            <div className="w-full max-w-md rounded-3xl bg-white/95 backdrop-blur shadow-2xl p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="text-5xl mb-3">🍷</div>
                    <h2 className="text-3xl font-extrabold text-gray-800">Welcome Back</h2>
                    <p className="text-gray-500 text-sm mt-2">Sign in to continue your sweet journey</p>
                </div>

                {/* Error */}
                {error && (
                    <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 py-3 font-bold text-white shadow-lg hover:from-rose-600 hover:to-pink-700 transition"
                    >
                        Sign In
                    </button>
                </form>

                {/* Footer */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don’t have an account?{' '}
                    <Link to="/register" className="font-semibold text-rose-500 hover:underline">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;