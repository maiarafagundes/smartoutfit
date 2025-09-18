#!/bin/bash

# Smart Outfit - Deploy Script com CloudFront Hosting Toolkit
# Desenvolvido no TDC SP 2025 para Amazon Q Developer Quest
# Utiliza CloudFront Hosting Toolkit (Junho 2024)

set -e

echo "🚀 Smart Outfit - Deploy com CloudFront Hosting Toolkit"
echo "======================================================"

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale Node.js 18+ primeiro"
    exit 1
fi

# Verificar se AWS CLI está configurado
if ! aws sts get-caller-identity > /dev/null 2>&1; then
    echo "❌ AWS CLI não configurado. Execute: aws configure"
    exit 1
fi

# Verificar se o toolkit está instalado
if ! command -v cloudfront-hosting-toolkit &> /dev/null; then
    echo "📦 Instalando CloudFront Hosting Toolkit..."
    npm install -g @aws/cloudfront-hosting-toolkit
    echo "✅ Toolkit instalado!"
fi

# Verificar se já foi inicializado
if [ ! -f ".cloudfront-hosting-toolkit.json" ]; then
    echo "🔧 Inicializando projeto..."
    echo "   Siga as instruções do wizard para:"
    echo "   - Conectar com GitHub (se aplicável)"
    echo "   - Configurar domínio personalizado"
    echo "   - Definir configurações de build"
    echo ""
    cloudfront-hosting-toolkit init
    echo ""
    echo "✅ Inicialização concluída!"
fi

echo "🚀 Iniciando deploy..."

# Deploy com o toolkit
cloudfront-hosting-toolkit deploy

echo ""
echo "🎉 Deploy concluído com sucesso!"
echo ""
echo "📋 Recursos criados automaticamente:"
echo "   - S3 Bucket para hospedagem"
echo "   - CloudFront Distribution"
echo "   - CodePipeline para CI/CD"
echo "   - CloudFront Functions para roteamento"
echo "   - Certificado SSL (se domínio configurado)"
echo ""
echo "🔍 Para verificar o status:"
echo "   cloudfront-hosting-toolkit status"
echo ""
echo "📚 Documentação completa:"
echo "   https://github.com/awslabs/cloudfront-hosting-toolkit"