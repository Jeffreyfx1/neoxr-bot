

module.exports = {
   apps: [{
      name: 'neoxr',
      script: './index.js',
      node_args: '--max-old-space-size=512',
      max_memory_restart: '700M', 
      env: {
         NODE_ENV: 'production'
      },
      env_development: {
         NODE_ENV: 'development'
      }
   }]
}
