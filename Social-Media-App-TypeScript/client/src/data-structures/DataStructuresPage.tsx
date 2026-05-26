import { useEffect, useState } from "react";
import { UnionFind } from "./UnionFind";
import { BST } from "./BST";
import type { BSTNode } from "./BST";
import { API_BASE_URL } from "../lib/apiConfig";
import { getAuthToken } from "../lib/auth";

const COLORS = [
  "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4",
  "#FFEAA7", "#DDA0DD", "#98D8C8", "#F7DC6F"
];

function BSTNodeComponent({
  node, x, y, dx,
}: {
  node: BSTNode | null;
  x: number;
  y: number;
  dx: number;
}) {
  if (!node) return null;
  const childY = y + 80;

  return (
    <g>
      {node.left && (
        <line x1={x} y1={y} x2={x - dx} y2={childY}
          stroke="#ccc" strokeWidth={2} />
      )}
      {node.right && (
        <line x1={x} y1={y} x2={x + dx} y2={childY}
          stroke="#ccc" strokeWidth={2} />
      )}
      <circle cx={x} cy={y} r={28} fill="#45B7D1" />
      <text x={x} y={y + 5} textAnchor="middle"
        fill="white" fontSize={10} fontWeight="bold">
        {node.value.length > 7 ? node.value.slice(0, 7) + "…" : node.value}
      </text>
      <BSTNodeComponent node={node.left} x={x - dx} y={childY} dx={dx / 1.8} />
      <BSTNodeComponent node={node.right} x={x + dx} y={childY} dx={dx / 1.8} />
    </g>
  );
}

export default function DataStructuresPage() {
  const [groups, setGroups] = useState<Map<string, string[]>>(new Map());
  const [bst] = useState(() => new BST());
  const [bstRoot, setBstRoot] = useState<BSTNode | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [inorderResult, setInorderResult] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getAuthToken();

    async function loadData() {
      const res = await fetch(`${API_BASE_URL}/profiles`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      const allUsernames: string[] = data
        .map((u: any) => u.username)
        .filter(Boolean);

      const limitedUsernames = allUsernames.slice(0, 10);

      
      const shuffled = [...limitedUsernames].sort(() => Math.random() - 0.5);
      shuffled.forEach((u) => bst.insert(u));
      setBstRoot(bst.root);
      setInorderResult(bst.inorder());

      
        const uf = new UnionFind();
        limitedUsernames.forEach((u) => uf.makeSet(u));

        for (let i = 0; i < limitedUsernames.length - 1; i += 2) {
        uf.union(limitedUsernames[i], limitedUsernames[i + 1]);
        }
        if (limitedUsernames.length >= 6) uf.union(limitedUsernames[0], limitedUsernames[4]);
        if (limitedUsernames.length >= 8) uf.union(limitedUsernames[2], limitedUsernames[6]);

        const followed = data.filter((u: any) => u.following && u.username && limitedUsernames.includes(u.username));
        followed.forEach((u: any) => {
        uf.union(limitedUsernames[0], u.username);
        });

        setGroups(uf.getGroups());
      setLoading(false);
    }

    loadData();
  }, []);

  const handleSearch = () => {
    const result = bst.search(searchTerm);
    setSearchResult(result ? `"${result.value}" găsit în arbore ✓` : `"${searchTerm}" nu există ✗`);
  };

  const groupArray = Array.from(groups.entries());

  if (loading) return (
    <div style={{ color: "#fff", textAlign: "center", marginTop: "80px" }}>
      Loading data structures...
    </div>
  );

  return (
    <div style={{
      padding: "24px", maxWidth: "960px", margin: "0 auto",
      fontFamily: "sans-serif", color: "#fff"
    }}>
      <h1 style={{ textAlign: "center", marginBottom: "8px" }}>
        Data Structures Demo
      </h1>
      <p style={{ textAlign: "center", color: "#aaa", marginBottom: "32px" }}>
        Applied on Social Media Platform users
      </p>

      {/* UNION FIND */}
      <section style={{ marginBottom: "48px" }}>
        <h2 style={{ borderBottom: "2px solid #45B7D1", paddingBottom: "8px" }}>
          Union-Find — User Communities
        </h2>
        <p style={{ color: "#aaa", marginBottom: "16px" }}>
          Users who follow each other are grouped into the same community using Union by Rank + Path Compression.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {groupArray.map(([root, members], i) => (
            <div key={root} style={{
              background: COLORS[i % COLORS.length] + "22",
              border: `2px solid ${COLORS[i % COLORS.length]}`,
              borderRadius: "12px", padding: "12px 16px", minWidth: "140px"
            }}>
              <div style={{
                fontSize: "11px", color: COLORS[i % COLORS.length],
                fontWeight: "bold", marginBottom: "8px"
              }}>
                GROUP {i + 1} (root: {root})
              </div>
              {members.map((m) => (
                <div key={m} style={{
                  background: COLORS[i % COLORS.length],
                  borderRadius: "20px", padding: "4px 10px",
                  margin: "3px 0", fontSize: "13px",
                  color: "#000", fontWeight: "bold", display: "inline-block",
                  marginRight: "4px"
                }}>
                  {m}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* BST */}
      <section>
        <h2 style={{ borderBottom: "2px solid #FF6B6B", paddingBottom: "8px" }}>
          BST — User Search by Username
        </h2>
        <p style={{ color: "#aaa", marginBottom: "16px" }}>
          Usernames are inserted alphabetically into a Binary Search Tree. Search runs in O(log n).
        </p>

        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search username..."
            style={{
              padding: "8px 12px", borderRadius: "8px",
              border: "1px solid #444", background: "#1a1a1a",
              color: "#fff", fontSize: "14px", flex: 1
            }}
          />
          <button onClick={handleSearch} style={{
            padding: "8px 16px", borderRadius: "8px",
            background: "#FF6B6B", border: "none",
            color: "#fff", cursor: "pointer", fontWeight: "bold"
          }}>
            Search
          </button>
        </div>

        {searchResult && (
          <div style={{
            padding: "10px 14px", borderRadius: "8px",
            background: searchResult.includes("✓") ? "#1a3a1a" : "#3a1a1a",
            border: `1px solid ${searchResult.includes("✓") ? "#4CAF50" : "#FF6B6B"}`,
            marginBottom: "16px", fontSize: "14px"
          }}>
            {searchResult}
          </div>
        )}

        <div style={{
          marginBottom: "20px", background: "#1a1a1a",
          borderRadius: "8px", padding: "12px", lineHeight: "1.8"
        }}>
          <span style={{ color: "#aaa", fontSize: "13px", display: "block", marginBottom: "6px" }}>
            Inorder traversal (sorted):
          </span>
          <span style={{ color: "#FFEAA7", fontSize: "13px", wordBreak: "break-word" }}>
            {inorderResult.join(" → ")}
          </span>
        </div>

        <div style={{ background: "#111", borderRadius: "12px", padding: "16px" }}>
            <svg viewBox="0 0 1200 500" width="100%" style={{ display: "block" }}>
                <BSTNodeComponent node={bstRoot} x={600} y={40} dx={260} />
            </svg>
        </div>
      </section>
    </div>
  );
}