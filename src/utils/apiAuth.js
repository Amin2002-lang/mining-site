export const fetchWithAuth = async (url, options = {}) => {
    if (typeof window === 'undefined') {
        return Promise.reject('fetchWithAuth must be called client-side');
    }

    const token = localStorage.getItem('token');

    // Si pas de token, on redirige vers le login
    if (!token) {
        console.warn("No token found, redirecting to login");
        window.location.href = '/login';
        return Promise.reject('No token found');
    }

    const headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`
    };

    try {
        const res = await fetch(url, { ...options, headers });

        // Si token expiré ou invalide (401), on redirige vers le login
        if (res.status === 401) {
            console.warn("Unauthorized (401), clearing token and redirecting");
            localStorage.removeItem('token');
            window.location.href = '/login';
            return Promise.reject('Unauthorized');
        }

        return res;
    } catch (error) {
        console.error("Fetch auth error:", error);
        throw error;
    }
};
