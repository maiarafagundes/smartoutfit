#!/usr/bin/env node

// Script para executar testes da aplicação Smart Outfit
const { execSync } = require('child_process');

console.log('🧪 Smart Outfit - Executando Testes Automatizados');
console.log('==================================================');

try {
  console.log('\n📋 Executando testes básicos...');
  execSync('npm test -- tests/simple.test.js', { stdio: 'inherit' });
  
  console.log('\n📊 Gerando relatório de cobertura...');
  execSync('npm run test:coverage -- tests/simple.test.js', { stdio: 'inherit' });
  
  console.log('\n✅ Todos os testes passaram!');
  console.log('\n📈 Resumo dos testes:');
  console.log('- ✅ Função getRandomItem');
  console.log('- ✅ Renderização de looks');
  console.log('- ✅ Estrutura do guarda-roupa');
  console.log('- ✅ Mock do localStorage');
  
} catch (error) {
  console.error('\n❌ Alguns testes falharam');
  process.exit(1);
}