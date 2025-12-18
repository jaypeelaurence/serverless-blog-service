module.exports = {
  apps: [
    {
      name: 'bnre-service-v2',
      script: 'npm run start:prod',
      interpreter: 'none',
      ignore_watch: ['.git', 'node_modules'],
      watch: ['dist'],
    },
  ],
};
