import { isConstantNode, isOperatorNode, isParenthesisNode, parse, round, type MathNode } from 'mathjs/number';

function amountValue(node: MathNode): number {
  if (isConstantNode(node)) return Number(node.value);
  if (isParenthesisNode(node)) return amountValue(node.content);
  if (!isOperatorNode(node) || node.implicit) return NaN;

  const [left, right] = node.args.map(amountValue);
  switch (node.fn) {
    case 'unaryMinus': return -left;
    case 'add': return left + right;
    case 'subtract': return left - right;
    case 'multiply': return left * right;
    case 'divide': return right === 0 ? NaN : left / right;
    default: return NaN;
  }
}

export function evaluateAmount(text: string): number | null {
  if (!/^[\d.\s+*/()-]+$/.test(text)) return null;
  try {
    const rounded = round(amountValue(parse(text.trim())), 2);
    const paise = Math.round(rounded * 100);
    return Number.isSafeInteger(paise) ? paise / 100 : null;
  } catch {
    return null;
  }
}
