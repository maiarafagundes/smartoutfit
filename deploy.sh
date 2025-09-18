#!/bin/bash

# Smart Outfit - Deploy Script para AWS
# Desenvolvido no TDC SP 2025 para Amazon Q Developer Quest

set -e

echo "🚀 Smart Outfit - Deploy para AWS"
echo "=================================="

# Configurações (ajuste conforme necessário)
BUCKET_NAME="smart-outfit-app"
CLOUDFRONT_DISTRIBUTION_ID=""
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

echo "✅ Upload concluído!"

# Invalidar cache do CloudFront (se configurado)
if [ ! -z "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidando cache do CloudFront..."
    aws cloudfront create-invalidation \
        --distribution-id $CLOUDFRONT_DISTRIBUTION_ID \
        --paths "/*" > /dev/null
    echo "✅ Cache invalidado!"
fi

# Limpar arquivos temporários
rm -rf $BUILD_DIR

echo ""
echo "🎉 Deploy concluído com sucesso!"
echo "🌐 URL: https://$BUCKET_NAME.s3-website-$REGION.amazonaws.com"

if [ ! -z "$CLOUDFRONT_DISTRIBUTION_ID" ]; then
    echo "🚀 CloudFront: Aguarde alguns minutos para propagação"
fi

echo ""
echo "📊 Para verificar o status:"
echo "aws s3 ls s3://$BUCKET_NAME"