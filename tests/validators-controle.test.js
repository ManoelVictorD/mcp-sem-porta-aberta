// Regressao do alerta CodeQL js/overly-large-range: a classe antiga
// [\n-\b...] era intervalo invertido e permissivo. A nova lista os
// controles explicitamente, preserva tab e texto comum.
import { describe, it, expect } from 'vitest';
import { textoSeguro } from '../src/lib/validators.js';

describe('textoSeguro remove controles sem comer texto', () => {
  it('remove NUL, backspace, quebra e DEL, preserva tab e acento', () => {
    expect(textoSeguro('a\u0000b\u0008c\nd\u007fe')).toBe('abcde');
    expect(textoSeguro('licença\tpai')).toBe('licença\tpai');
  });
  it('corta no maximo e recusa nao-string', () => {
    expect(textoSeguro('abcdef', 3)).toBe('abc');
    expect(textoSeguro(null)).toBe('');
    expect(textoSeguro(42)).toBe('');
  });
});
