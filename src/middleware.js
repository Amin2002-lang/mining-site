import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

// Clé secrète pour signer les tokens (doit être la même que lors du login)
const SECRET_KEY = new TextEncoder().encode(
    process.env.JWT_SECRET || 'votre_super_secret_jwt_key_changez_moi'
);

export async function middleware(request) {
    const { pathname } = request.nextUrl;

    // 1. Définir les routes protégées
    const isAdminRoute = pathname.startsWith('/admin-dashboard');
    const isApiRoute = pathname.startsWith('/api');

    // Routes publiques (Login, Register, Public Assets)
    const isPublicRoute =
        pathname === '/login' ||
        pathname === '/register' ||
        pathname.startsWith('/api/auth') ||
        pathname.startsWith('/api/images/upload') ||
        pathname.match(/\.(png|jpg|jpeg|gif|svg|ico)$/); // Assets statiques

    // Si c'est une route publique, on laisse passer
    if (isPublicRoute) {
        return NextResponse.next();
    }

    // Si ce n'est ni admin ni API protégé, on laisse passer (pages publiques du site)
    if (!isAdminRoute && !isApiRoute) {
        return NextResponse.next();
    }

    // 2. Vérifier le token
    // On cherche le token dans les cookies (plus sûr que localStorage pour le middleware)
    let token = request.cookies.get('token')?.value;

    // Fallback: Check header Authorization pour les API calls
    if (!token && isApiRoute) {
        const authHeader = request.headers.get('Authorization');
        if (authHeader?.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }
    }

    if (!token) {
        // Pas de token -> Redirection Login ou 401 JSON
        if (isApiRoute) {
            return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
        } else {
            // Redirection vers login avec URL de retour
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    try {
        // 3. Vérifier la validité et la signature du token
        await jwtVerify(token, SECRET_KEY);

        // Token valide -> On laisse passer
        return NextResponse.next();

    } catch (error) {
        // Token invalide
        if (isApiRoute) {
            return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 });
        } else {
            const response = NextResponse.redirect(new URL('/login', request.url));
            // Nettoyer le cookie invalide
            response.cookies.delete('token');
            return response;
        }
    }
}

// Configurer sur quelles routes le middleware s'active
export const config = {
    matcher: [
        '/admin-dashboard/:path*',
        '/api/:path*',
        '/login' // Optionnel: pour rediriger si déjà connecté
    ],
};
