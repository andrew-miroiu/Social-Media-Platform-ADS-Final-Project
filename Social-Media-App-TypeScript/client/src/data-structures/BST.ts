export interface BSTNode {
  value: string;
  left: BSTNode | null;
  right: BSTNode | null;
}

export class BST {
  root: BSTNode | null = null;

  insert(value: string): void {
    this.root = this._insert(this.root, value);
  }

  private _insert(node: BSTNode | null, value: string): BSTNode {
    if (node === null) {
      return { value, left: null, right: null };
    }

    if (value.toLowerCase() < node.value.toLowerCase()) {
      node.left = this._insert(node.left, value);
    } else if (value.toLowerCase() > node.value.toLowerCase()) {
      node.right = this._insert(node.right, value);
    }

    return node;
  }

  search(value: string): BSTNode | null {
    return this._search(this.root, value);
  }

  private _search(node: BSTNode | null, value: string): BSTNode | null {
    if (node === null) return null;
    if (node.value.toLowerCase() === value.toLowerCase()) return node;

    if (value.toLowerCase() < node.value.toLowerCase()) {
      return this._search(node.left, value);
    } else {
      return this._search(node.right, value);
    }
  }

  inorder(): string[] {
    const result: string[] = [];
    this._inorder(this.root, result);
    return result;
  }

  private _inorder(node: BSTNode | null, result: string[]): void {
    if (node === null) return;
    this._inorder(node.left, result);
    result.push(node.value);
    this._inorder(node.right, result);
  }
}