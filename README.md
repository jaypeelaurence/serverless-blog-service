<p align="center">
  <a href="https://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
<p align="center">
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
  <a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
</p>

# BNRE Service V2

A production-ready backend service built with NestJS framework, providing RESTful API endpoints with enterprise-grade architecture and scalability.

## 📋 Table of Contents

- [Description](#description)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [Code Quality](#code-quality)
- [Contributing](#contributing)
- [Resources](#resources)

## 📖 Description

BNRE Service V2 is a scalable backend application built with [NestJS](https://github.com/nestjs/nest) framework. The project leverages TypeScript for type-safe development and implements best practices for enterprise-level applications.

## 🛠️ Tech Stack

### Runtime & Framework

- **Node.js** (v18+) - JavaScript runtime
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe development

### Core Dependencies

- **@nestjs/core** - NestJS core framework
- **@nestjs/common** - Common NestJS utilities
- **@nestjs/platform-express** - Express platform adapter
- **RxJS** - Reactive programming library

### Development Tools

- **TypeScript** - Type checking and compilation
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **PM2** - Process management (via ecosystem.config.js)

## 📁 Project Structure

```
bnre-service-v2/
├── src/
│   ├── modules/              # Feature modules
│   ├── common/               # Shared resources
│   ├── config/               # Configuration files
│   ├── dto/                  # Data Transfer Objects
│   ├── entities/             # Database entities
│   ├── guards/               # Route guards
│   ├── interceptors/         # Request/response interceptors
│   ├── pipes/                # Validation pipes
│   ├── filters/              # Exception filters
│   └── main.ts               # Application entry point
├── test/                     # Test files
│   ├── unit/                 # Unit tests
│   └── e2e/                  # End-to-end tests
├── ecosystem.config.js       # PM2 configuration
├── tsconfig.json             # TypeScript configuration
├── nest-cli.json             # NestJS CLI configuration
└── package.json              # Dependencies and scripts
```

## ✨ Features

- **Modular Architecture** - Organized feature modules for scalability
- **Dependency Injection** - Built-in IoC container
- **RESTful API** - Standard HTTP methods support
- **Validation** - Request/response data validation
- **Exception Handling** - Global exception filters
- **Logging** - Built-in logger service
- **Environment Configuration** - Environment-based settings
- **Testing Support** - Unit and E2E testing setup

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**

## 🚀 Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd bnre-service-v2
```

### 2. Install Dependencies

```bash
$ npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```bash
# Application
NODE_ENV=development
PORT=3000

# Database
DATABASE_URL=your_database_url

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=3600
```

## 💻 Development

### Start the Application

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

The API will be available at `http://localhost:3000`

### Available Scripts

| Script              | Description                          |
| ------------------- | ------------------------------------ |
| `npm run start`     | Start the application                |
| `npm run start:dev` | Start in watch mode                  |
| `npm run start:prod`| Start in production mode             |
| `npm run build`     | Build the application                |
| `npm run format`    | Format code with Prettier            |
| `npm run lint`      | Lint code with ESLint                |
| `npm run test`      | Run unit tests                       |
| `npm run test:e2e`  | Run end-to-end tests                 |
| `npm run test:cov`  | Run tests with coverage              |

## 🧪 Testing

### Run Tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

### Test Structure

- **Unit Tests** - Located in `test/unit/`
- **E2E Tests** - Located in `test/e2e/`
- **Test Coverage** - Generated in `coverage/` directory

## 🚢 Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

### Production Build

```bash
$ npm run build
$ npm run start:prod
```

### Using PM2

The project includes PM2 configuration in `ecosystem.config.js`:

```bash
# Install PM2 globally
$ npm install -g pm2

# Start application with PM2
$ pm2 start ecosystem.config.js

# Monitor application
$ pm2 monit

# View logs
$ pm2 logs
```

### Cloud Deployment

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS.

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

## 🎯 Code Quality

### Code Standards

- **TypeScript** - Strict type checking enabled
- **ESLint** - Code quality rules
- **Prettier** - Consistent code formatting
- **Testing** - Comprehensive test coverage

### Before Committing

```bash
# Format code
$ npm run format

# Lint code
$ npm run lint

# Run tests
$ npm run test
```

## 🤝 Contributing

### Git Flow

This project follows a Git Flow branching strategy:

#### Main Branches

- **`main`** - Production-ready code
- **`develop`** - Integration branch for features

#### Workflow

```bash
# Start from develop
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feat/your-feature-name

# Work and commit
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push -u origin feat/your-feature-name
```

### Branch Naming

- `feat/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `chore/` - Maintenance tasks

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>: <description>

[optional body]
```

**Types:** `feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`

## 📚 Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy)
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/)
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com)
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com)
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs)
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com)

## 💬 Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## 📧 Stay in Touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## 📄 License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

---

**Version**: 1.0.0