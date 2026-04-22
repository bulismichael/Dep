module.exports = {
  apps: [
    {
      name: "task-backend",
      script: "packages/backend/dist/index.js",
      env: {
        NODE_ENV: "production",
        PORT: 3001,
        DATABASE_URL: "postgresql://user:password@localhost:5432/taskdb?schema=public"
      }
    }
  ]
};
