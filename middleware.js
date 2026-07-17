export const config = {
  matcher: '/:path*',
};

const USER = 'gonzalo@boomit.com.uy';
const PASS = '1234';

export default function middleware(request) {
  const authHeader = request.headers.get('authorization');

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(' ');
    if (scheme === 'Basic' && encoded) {
      const [user, pass] = atob(encoded).split(':');
      if (user === USER && pass === PASS) {
        return;
      }
    }
  }

  return new Response('Autenticación requerida', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Acceso restringido"',
    },
  });
}
