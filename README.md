# Smart Outfit - Combinações Executivas

Uma aplicação web moderna para criar combinações de roupas executivas, jovens e modernas, desenvolvida durante o **TDC SP 2025** para o **Amazon Q Developer Quest**.

## 📋 Sobre o Projeto

O Smart Outfit resolve o problema comum de combinar roupas para o ambiente de trabalho, oferecendo uma interface intuitiva para:

- Cadastrar peças do guarda-roupa (calças, camisetas, tênis, saias)
- Gerar combinações automáticas balanceadas
- Planejar looks para toda a semana de trabalho (segunda a sexta)
- Evitar repetições e criar variedade nos looks

## 🚀 Funcionalidades

### 1. Guarda-roupa Digital
- Cadastro de peças por categoria
- Identificação visual por cores
- Gerenciamento completo (adicionar/remover)
- Armazenamento local automático

### 2. Gerador de Looks
- Combinações aleatórias inteligentes
- Opção entre looks com calça ou saia
- Visualização clara das combinações

### 3. Planejador Semanal
- Geração de 5 looks únicos
- Algoritmo anti-repetição
- Balanceamento entre tipos de peças

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Design responsivo e moderno
- **JavaScript (Vanilla)** - Lógica da aplicação
- **LocalStorage** - Persistência de dados

## 📱 Características Técnicas

- **Responsivo** - Funciona em desktop, tablet e mobile
- **PWA Ready** - Preparado para ser Progressive Web App
- **Offline First** - Dados salvos localmente
- **Zero Dependencies** - Sem frameworks externos
- **Cross-browser** - Compatível com navegadores modernos

## 🏃‍♀️ Como Executar Localmente

### Opção 1: Servidor HTTP Simples
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (se tiver npx)
npx serve .

# PHP
php -S localhost:8000
```

Acesse: `http://localhost:8000`

### Opção 2: Abrir Diretamente
Abra o arquivo `index.html` diretamente no navegador.

## 🧪 Executar Testes

### Pré-requisitos
```bash
# Instalar dependências
npm install
```

### Comandos de Teste
```bash
# Executar todos os testes
npm test

# Executar testes com relatório de cobertura
npm run test:coverage

# Executar testes em modo watch (desenvolvimento)
npm run test:watch

# Script personalizado de testes
node test-runner.js
```

### Estrutura de Testes
- `tests/simple.test.js` - Testes básicos das funções principais
- `tests/setup.js` - Configuração de mocks (localStorage, DOM)
- `script-testable.js` - Versão testável do código principal
- `package.json` - Configuração do Jest

### Cobertura de Testes
Os testes cobrem:
- ✅ Função de seleção aleatória (getRandomItem)
- ✅ Renderização de looks (displayLook)
- ✅ Estrutura do guarda-roupa
- ✅ Mocks do localStorage

## ☁️ Hospedagem na AWS - Melhores Práticas

### Arquitetura Recomendada

#### 1. AWS Amplify + S3 Integration (🆕 Outubro 2024 - Recomendado)
**Nova integração do Amplify com S3 para hospedagem de sites estáticos**

**Vantagens:**
- ✅ Deploy com poucos cliques direto do S3
- ✅ CDN global automático (CloudFront)
- ✅ HTTPS gratuito e automático
- ✅ Domínio personalizado simplificado
- ✅ Monitoramento e logs integrados
- ✅ Atualizações com um clique
- ✅ Gerenciamento de ambiente

#### 2. CloudFront Hosting Toolkit (🆕 Junho 2024)
**Ferramenta CLI open-source para deploy rápido e seguro**

```bash
# Instalação
npm install -g @aws/cloudfront-hosting-toolkit

# Deploy em 2 comandos
cloudfront-hosting-toolkit init
cloudfront-hosting-toolkit deploy
```

**Vantagens:**
- ✅ Setup automático de infraestrutura
- ✅ Deploy atômico e imutável
- ✅ Integração com GitHub
- ✅ Controle total da infraestrutura
- ✅ Melhores práticas de segurança
- ✅ Suporte a domínio personalizado

#### 3. Amazon S3 + CloudFront (Tradicional)
```bash
# Estrutura de deployment
smartoutfit/
├── index.html
├── style.css
├── script.js
└── assets/ (se houver imagens)
```

**Vantagens:**
- ✅ Custo baixo (~$1-5/mês)
- ✅ Alta disponibilidade
- ✅ CDN global
- ✅ HTTPS automático
- ✅ Escalabilidade automática

### Configuração Detalhada

#### Opção 1: AWS Amplify + S3 (🆕 Recomendado)

1. **Via Console AWS**
```bash
# 1. Faça upload dos arquivos para um bucket S3
aws s3 sync . s3://smart-outfit-bucket

# 2. No console do S3, selecione o bucket
# 3. Vá em "Properties" > "Static website hosting"
# 4. Clique em "Host with Amplify" (novo botão)
# 5. Configure domínio e SSL automaticamente
```

2. **Via AWS CLI**
```bash
# Criar app Amplify conectado ao S3
aws amplify create-app --name smart-outfit \
  --repository https://github.com/seu-usuario/smart-outfit

# Configurar branch
aws amplify create-branch --app-id <APP_ID> \
  --branch-name main --enable-auto-build
```

#### Opção 2: CloudFront Hosting Toolkit

1. **Setup Inicial**
```bash
# Instalar toolkit
npm install -g @aws/cloudfront-hosting-toolkit

# Navegar para o projeto
cd /path/to/smartoutfit

# Inicializar (detecta automaticamente o tipo de projeto)
cloudfront-hosting-toolkit init

# Deploy
cloudfront-hosting-toolkit deploy
```

2. **Configuração Automática**
- Detecta automaticamente frameworks (React, Vue, Angular, etc.)
- Configura pipeline CI/CD com GitHub
- Aplica melhores práticas de segurança
- Configura cache otimizado

#### Opção 3: S3 + CloudFront (Tradicional)

1. **Criar Bucket S3**
```bash
aws s3 mb s3://smart-outfit-app --region us-east-1
```

2. **Configurar Website Hosting**
```json
{
    "IndexDocument": {
        "Suffix": "index.html"
    },
    "ErrorDocument": {
        "Key": "index.html"
    }
}
```

3. **Upload dos Arquivos**
```bash
aws s3 sync . s3://smart-outfit-app --delete
```

4. **CloudFront Distribution**
```json
{
    "Origins": [{
        "DomainName": "smart-outfit-app.s3-website-us-east-1.amazonaws.com",
        "Id": "S3-smart-outfit-app",
        "CustomOriginConfig": {
            "HTTPPort": 80,
            "OriginProtocolPolicy": "http-only"
        }
    }],
    "DefaultCacheBehavior": {
        "TargetOriginId": "S3-smart-outfit-app",
        "ViewerProtocolPolicy": "redirect-to-https",
        "Compress": true,
        "CachePolicyId": "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
    }
}
```

#### Configuração Build para Amplify

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - echo "Preparando arquivos estáticos"
    build:
      commands:
        - echo "Sem build necessário para site estático"
    postBuild:
      commands:
        - echo "Otimizando arquivos"
  artifacts:
    baseDirectory: /
    files:
      - '**/*'
  cache:
    paths: []
```

### Configurações de Segurança

#### 1. Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self';">
```

#### 2. S3 Bucket Policy
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::smart-outfit-app/*"
        }
    ]
}
```

#### 3. CloudFront Security Headers
```json
{
    "ResponseHeadersPolicy": {
        "SecurityHeadersConfig": {
            "StrictTransportSecurity": {
                "AccessControlMaxAgeSec": 31536000,
                "IncludeSubdomains": true
            },
            "ContentTypeOptions": {
                "Override": true
            },
            "FrameOptions": {
                "FrameOption": "DENY",
                "Override": true
            }
        }
    }
}
```

### Otimizações de Performance

#### 1. Compressão de Arquivos
```bash
# Gzip automático no CloudFront
"Compress": true
```

#### 2. Cache Headers
```bash
# Para arquivos estáticos
Cache-Control: public, max-age=31536000

# Para index.html
Cache-Control: no-cache
```

#### 3. Minificação (Opcional)
```bash
# CSS
npx clean-css-cli style.css -o style.min.css

# JavaScript
npx terser script.js -o script.min.js
```

### Monitoramento e Logs

#### 1. CloudWatch
- Métricas de CloudFront
- Logs de acesso S3
- Alertas de erro 4xx/5xx

#### 2. AWS X-Ray (Para versões futuras)
- Tracing de performance
- Análise de gargalos

### Custos Estimados (2024)

#### Amplify + S3 Integration
| Serviço | Custo Mensal (estimado) |
|---------|------------------------|
| S3 (1GB) | $0.02 |
| Amplify Hosting (100GB) | $0.15 |
| Route 53 (domínio) | $0.50 |
| **Total** | **~$0.67/mês** |

#### CloudFront Hosting Toolkit
| Serviço | Custo Mensal (estimado) |
|---------|------------------------|
| S3 (1GB) | $0.02 |
| CloudFront (10GB) | $0.85 |
| CodePipeline (1 pipeline) | $1.00 |
| Route 53 (domínio) | $0.50 |
| **Total** | **~$2.37/mês** |

#### S3 + CloudFront Tradicional
| Serviço | Custo Mensal (estimado) |
|---------|------------------------|
| S3 (1GB) | $0.02 |
| CloudFront (10GB) | $0.85 |
| Route 53 (domínio) | $0.50 |
| **Total** | **~$1.37/mês** |

### Domínio Personalizado

#### 1. Route 53
```bash
# Registrar domínio
aws route53domains register-domain --domain-name smartoutfit.com

# Criar hosted zone
aws route53 create-hosted-zone --name smartoutfit.com
```

#### 2. Certificate Manager
```bash
# Solicitar certificado SSL
aws acm request-certificate --domain-name smartoutfit.com --validation-method DNS
```

### Scripts de Deploy

#### deploy-amplify.sh (🆕 Recomendado)
```bash
#!/bin/bash
echo "🚀 Deploying Smart Outfit with Amplify..."

# Upload para S3
echo "☁️ Uploading to S3..."
aws s3 sync . s3://smart-outfit-bucket --delete --exclude "*.md" --exclude "deploy*.sh"

# Trigger deploy no Amplify (se conectado ao S3)
echo "🔄 Triggering Amplify deployment..."
aws amplify start-deployment --app-id <APP_ID> --branch-name main

echo "✅ Deploy completed!"
echo "🌐 Amplify URL: https://<branch>.<app-id>.amplifyapp.com"
```

#### deploy-toolkit.sh (CloudFront Hosting Toolkit)
```bash
#!/bin/bash
echo "🚀 Deploying with CloudFront Hosting Toolkit..."

# Deploy automático
cloudfront-hosting-toolkit deploy

echo "✅ Deploy completed!"
```

#### deploy-traditional.sh (S3 + CloudFront)
```bash
#!/bin/bash
echo "🚀 Deploying Smart Outfit..."

# Build (se necessário)
echo "📦 Building application..."

# Upload para S3
echo "☁️ Uploading to S3..."
aws s3 sync . s3://smart-outfit-app --delete --exclude "*.md" --exclude "deploy*.sh"

# Invalidar cache CloudFront
echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation --distribution-id E1234567890 --paths "/*"

echo "✅ Deploy completed!"
echo "🌐 URL: https://smartoutfit.com"
```

## 🔮 Próximas Funcionalidades

### Versão 2.0
- [ ] PWA com instalação offline
- [ ] Sincronização na nuvem (DynamoDB)
- [ ] Compartilhamento de looks via link
- [ ] Filtros avançados por ocasião/evento
- [ ] Integração com calendário (Google/Outlook)
- [ ] Sugestões baseadas no clima (OpenWeather API)

### Versão 3.0 (AWS AI/ML)
- [ ] Análise de cores com Amazon Rekognition
- [ ] Sugestões inteligentes com Amazon Personalize
- [ ] Chatbot de moda com Amazon Bedrock
- [ ] Análise de tendências com Amazon Comprehend
- [ ] Recomendações por voz com Amazon Polly

### Infraestrutura Avançada
- [ ] Multi-região com Route 53
- [ ] Monitoramento com CloudWatch
- [ ] Logs centralizados com CloudTrail
- [ ] Backup automático com AWS Backup
- [ ] CDN edge computing com CloudFront Functions

## 📄 Licença

MIT License - Desenvolvido durante o TDC SP 2025 para Amazon Q Developer Quest.

## 🧪 Qualidade e Testes

### Testes Automatizados
- **Framework**: Jest com jsdom
- **Cobertura**: Relatórios automáticos de cobertura
- **CI/CD**: Pronto para integração contínua
- **Mocks**: localStorage, DOM, alert

### Executar Testes Localmente
```bash
# Instalar e executar
npm install && npm test

# Com cobertura
npm run test:coverage
```

## 🤝 Contribuição

Projeto desenvolvido como demonstração das capacidades do Amazon Q Developer durante o TDC SP 2025.

---

**Desenvolvido com ❤️ usando Amazon Q Developer no TDC SP 2025** Por Mai Fagundes
