/**
 * @license Use of this source code is governed by an MIT-style license that
 * can be found in the LICENSE file at https://github.com/cartant/eslint-plugin-rxjs
 */

import { ESLintUtils, TSESLint, TSESTree } from "@typescript-eslint/utils";
import { ParserServicesWithTypeInformation } from "@typescript-eslint/typescript-estree";
import * as ts from "typescript";

export function createRegExpForWords(
  config: string | string[]
): RegExp | undefined {
  if (!config || !config.length) {
    return undefined;
  }
  const flags = "i";
  if (typeof config === "string") {
    return new RegExp(config, flags);
  }
  const words = config;
  const joined = words.map((word) => String.raw`(\b|_)${word}(\b|_)`).join("|");
  return new RegExp(`(${joined})`, flags);
}

export function escapeRegExp(text: string): string {
  // https://stackoverflow.com/a/3561711/6680611
  return text.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
}

export const ruleCreator = ESLintUtils.RuleCreator(
  (name) =>
    `https://github.com/cartant/eslint-plugin-rxjs/tree/main/docs/rules/${name}.md`
);

// Utility functions previously from eslint-etc

export function getParent(node: TSESTree.Node): TSESTree.Node | undefined {
  return node.parent;
}

export function getParserServices(context: TSESLint.RuleContext<any, any>): ParserServicesWithTypeInformation {
  return ESLintUtils.getParserServices(context);
}

export function getTypeServices(context: TSESLint.RuleContext<any, any>) {
  const parserServices = getParserServices(context);
  const checker = parserServices.program.getTypeChecker();

  function couldBeType(node: TSESTree.Node, name: string | RegExp, options?: { name?: RegExp }): boolean {
    const tsNode = parserServices.esTreeNodeToTSNodeMap.get(node);
    const type = checker.getTypeAtLocation(tsNode);
    const symbol = type.getSymbol();

    if (!symbol) return false;

    const typeName = symbol.getName();
    if (typeof name === "string") {
      if (typeName !== name) return false;
    } else if (!name.test(typeName)) {
      return false;
    }

    if (options?.name) {
      const declaration = symbol.getDeclarations()?.[0];
      if (!declaration) return false;
      const sourceFile = declaration.getSourceFile();
      return options.name.test(sourceFile.fileName);
    }

    return true;
  }

  function couldBeObservable(node: TSESTree.Node): boolean {
    return couldBeType(node, "Observable");
  }

  function couldReturnObservable(node: TSESTree.Node): boolean {
    const tsNode = parserServices.esTreeNodeToTSNodeMap.get(node);
    const type = checker.getTypeAtLocation(tsNode);
    const signatures = checker.getSignaturesOfType(type, ts.SignatureKind.Call);
    return signatures.some(sig => {
      const returnType = checker.getReturnTypeOfSignature(sig);
      const symbol = returnType.getSymbol();
      return symbol?.getName() === "Observable";
    });
  }

  function couldReturnType(node: TSESTree.Node, name: string | RegExp): boolean {
    const tsNode = parserServices.esTreeNodeToTSNodeMap.get(node);
    const type = checker.getTypeAtLocation(tsNode);
    const signatures = checker.getSignaturesOfType(type, ts.SignatureKind.Call);
    return signatures.some(sig => {
      const returnType = checker.getReturnTypeOfSignature(sig);
      const symbol = returnType.getSymbol();
      if (!symbol) return false;
      const typeName = symbol.getName();
      return typeof name === "string" ? typeName === name : name.test(typeName);
    });
  }

  return {
    couldBeType,
    couldBeObservable,
    couldReturnObservable,
    couldReturnType
  };
}

export function isArrayExpression(node: TSESTree.Node): node is TSESTree.ArrayExpression {
  return node.type === TSESTree.AST_NODE_TYPES.ArrayExpression;
}

export function isCallExpression(node: TSESTree.Node): node is TSESTree.CallExpression {
  return node.type === TSESTree.AST_NODE_TYPES.CallExpression;
}

export function isIdentifier(node: TSESTree.Node): node is TSESTree.Identifier {
  return node.type === TSESTree.AST_NODE_TYPES.Identifier;
}

export function isObjectExpression(node: TSESTree.Node): node is TSESTree.ObjectExpression {
  return node.type === TSESTree.AST_NODE_TYPES.ObjectExpression;
}

// Additional utility functions
export function findParent(node: TSESTree.Node, predicate: (node: TSESTree.Node) => boolean): TSESTree.Node | undefined {
  let current = node.parent;
  while (current) {
    if (predicate(current)) {
      return current;
    }
    current = current.parent;
  }
  return undefined;
}

export function getLoc(node: TSESTree.Node) {
  return node.loc;
}

export function hasTypeAnnotation(node: TSESTree.Node): boolean {
  return "typeAnnotation" in node && node.typeAnnotation != null;
}

export function isArrayPattern(node: TSESTree.Node): node is TSESTree.ArrayPattern {
  return node.type === TSESTree.AST_NODE_TYPES.ArrayPattern;
}

export function isArrowFunctionExpression(node: TSESTree.Node): node is TSESTree.ArrowFunctionExpression {
  return node.type === TSESTree.AST_NODE_TYPES.ArrowFunctionExpression;
}

export function isBlockStatement(node: TSESTree.Node): node is TSESTree.BlockStatement {
  return node.type === TSESTree.AST_NODE_TYPES.BlockStatement;
}

export function isFunctionDeclaration(node: TSESTree.Node): node is TSESTree.FunctionDeclaration {
  return node.type === TSESTree.AST_NODE_TYPES.FunctionDeclaration;
}

export function isFunctionExpression(node: TSESTree.Node): node is TSESTree.FunctionExpression {
  return node.type === TSESTree.AST_NODE_TYPES.FunctionExpression;
}

export function isImport(node: TSESTree.Node): node is TSESTree.ImportDeclaration {
  return node.type === TSESTree.AST_NODE_TYPES.ImportDeclaration;
}

export function isLiteral(node: TSESTree.Node): node is TSESTree.Literal {
  return node.type === TSESTree.AST_NODE_TYPES.Literal;
}

export function isMemberExpression(node: TSESTree.Node): node is TSESTree.MemberExpression {
  return node.type === TSESTree.AST_NODE_TYPES.MemberExpression;
}

export function isObjectPattern(node: TSESTree.Node): node is TSESTree.ObjectPattern {
  return node.type === TSESTree.AST_NODE_TYPES.ObjectPattern;
}

export function isProgram(node: TSESTree.Node): node is TSESTree.Program {
  return node.type === TSESTree.AST_NODE_TYPES.Program;
}

export function isProperty(node: TSESTree.Node): node is TSESTree.Property {
  return node.type === TSESTree.AST_NODE_TYPES.Property;
}
