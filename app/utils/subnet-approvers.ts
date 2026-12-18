import {
  applyEdits,
  createScanner,
  findNodeAtLocation,
  modify,
  parseTree,
  SyntaxKind,
  type Edit,
  type Node,
  type ParseError,
} from "jsonc-parser";

import { isValidRoute } from "./acl-policy";

function comments(text: string) {
  const scanner = createScanner(text);
  const result = [];
  for (let kind = scanner.scan(); kind !== SyntaxKind.EOF; kind = scanner.scan()) {
    if (kind === SyntaxKind.LineCommentTrivia || kind === SyntaxKind.BlockCommentTrivia) {
      result.push(scanner.getTokenValue());
    }
  }
  return JSON.stringify(result);
}

function uniqueObject(node: Node | undefined) {
  if (!node) return true;
  const names = node.children?.map((property) => property.children?.[0].value) ?? [];
  return node.type === "object" && names.length === new Set(names).size;
}

// jsonc-parser's default removal can swallow adjacent comments and leave
// a stray comma when the last remaining property has a trailing comma.
function removeProperty(raw: string, property: Node): Edit[] {
  const { offset, length } = property;
  const edits = [{ offset, length, content: "" }];
  const scanner = createScanner(raw, true);
  scanner.setPosition(offset + length);
  const siblings = property.parent?.children ?? [];
  const previous = siblings[siblings.indexOf(property) - 1];
  if (scanner.scan() === SyntaxKind.CommaToken) {
    edits.push({ offset: scanner.getTokenOffset(), length: 1, content: "" });
  } else if (previous) {
    scanner.setPosition(previous.offset + previous.length);
    if (scanner.scan() === SyntaxKind.CommaToken)
      edits.push({ offset: scanner.getTokenOffset(), length: 1, content: "" });
  }
  return edits;
}

// null denotes exit nodes. Only edit the requested property. Refuse any
// transformation that would drop comments or target an ambiguous object.
export function editApprovers(
  raw: string,
  previous: string | null | undefined,
  target: string | null,
  users: string[],
) {
  if (target !== null && !isValidRoute(target)) return null;
  if (previous !== undefined && (previous === null) !== (target === null)) return null;
  if (previous != null && !isValidRoute(previous)) return null;

  const errors: ParseError[] = [];
  const tree = parseTree(raw, errors, { allowTrailingComma: true });
  if (!tree || errors.length || !uniqueObject(tree)) return null;
  const auto = ["autoApprovers"];
  const routes = [...auto, "routes"];
  if (
    !uniqueObject(findNodeAtLocation(tree, auto)) ||
    !uniqueObject(findNodeAtLocation(tree, routes))
  )
    return null;

  const path = target === null ? [...auto, "exitNode"] : [...routes, previous ?? target];
  const old = findNodeAtLocation(tree, path);
  if (old && (old.type !== "array" || old.children?.some((item) => item.type !== "string")))
    return null;
  if (previous !== undefined && !old) return null;
  if (target !== null && target !== previous && findNodeAtLocation(tree, [...routes, target]))
    return null;
  let edits: Edit[];
  if (users.length) {
    edits = modify(raw, path, users, {});
  } else {
    if (previous !== target || !old?.parent) return null;
    edits = removeProperty(raw, old.parent);
  }
  if (previous != null && previous !== target) {
    const key = old?.parent?.children?.[0];
    if (!key) return null;
    edits.push({ offset: key.offset, length: key.length, content: JSON.stringify(target) });
  }
  const result = applyEdits(raw, edits);
  parseTree(result, errors, { allowTrailingComma: true });
  return errors.length || comments(raw) !== comments(result) ? null : result;
}
