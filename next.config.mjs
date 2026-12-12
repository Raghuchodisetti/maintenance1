// Every URL on the domain shows the maintenance page (afterFiles, so /_next assets still load).
export default {
  rewrites: async () => [{ source: '/:path*', destination: '/' }],
};
