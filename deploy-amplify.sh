#!/bin/bash

# Smart Outfit - Deploy Script para AWS Amplify + S3
# Desenvolvido no TDC SP 2025 para Amazon Q Developer Quest
# Utiliza a nova integração Amplify + S3 (Outubro 2024)

set -e

echo "🚀 Smart Outfit - Deploy com AWS Amplify + S3"
echo "=============================================="

# Configurações (ajuste conforme necessário)
BUCKET_NAME="smart-outfit-bucket"
APP_ID=""  # Será preenchido após criar o app Amplify
BRANCH_NAME="main"
REGION="us-east-1"

# Verificar se AWS CLI está configurado
if ! aws sts get-caller-identity > /dev/null 2>&1; then
    echo "❌ AWS CLI não configurado. Execute: aws configure"
    exit 1
fi

echo "📦 Preparando arquivos para deploy..."

# Criar diretório temporário para build
BUILD_DIR="build"
rm -rf $BUILD_DIR
mkdir -p $BUILD_DIR

# Copiar arquivos necessários
cp index.html $BUILD_DIR/
cp style.css $BUILD_DIR/
cp script.js $BUILD_DIR/

echo "☁️ Fazendo upload para S3..."

# Sync com S3
aws s3 sync $BUILD_DIR s3://$BUCKET_NAME \
    --region $REGION \
    --delete \
    --cache-control "public, max-age=31536000" \
    --exclude "*.html"

# Upload do index.html com cache diferente
aws s3 cp $BUILD_DIR/index.html s3://$BUCKET_NAME/index.html \
    --region $REGION \
    --cache-control "no-cache" \
    --content-type "text/html"

echo "✅ Upload para S3 concluído!"

# Trigger deploy no Amplify (se APP_ID estiver configurado)
if [ ! -z "$APP_ID" ]; then
    echo "🔄 Iniciando deploy no Amplify..."
    aws amplify start-deployment \
        --app-id $APP_ID \
        --branch-name $BRANCH_NAME > /dev/null
    echo "✅ Deploy Amplify iniciado!"
else
    echo "ℹ️  Configure APP_ID para deploy automático no Amplify"
    echo "   1. Acesse o Console S3"
    echo "   2. Selecione o bucket: $BUCKET_NAME"
    echo "   3. Vá em Properties > Static website hosting"
    echo "   4. Clique em 'Host with Amplify'"
fi

# Limpar arquivos temporários
rm -rf $BUILD_DIR

echo ""
echo "🎉 Deploy concluído com sucesso!"
echo "🌐 S3 URL: https://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"

if [ ! -z "$APP_ID" ]; then
    echo "🚀 Amplify URL: https://$BRANCH_NAME.$APP_ID.amplifyapp.com"
    echo "⏱️  Aguarde alguns minutos para propagação"
fi

echo ""
echo "📊 Para verificar o status:"
echo "aws s3 ls s3://$BUCKET_NAME"
if [ ! -z "$APP_ID" ]; then
    echo "aws amplify get-app --app-id $APP_ID"
fi