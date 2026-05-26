# Social Media Platform

A full-stack social media platform where users can create accounts, post content, follow each other, send messages, and browse a feed. Built with React and TypeScript on the frontend and Spring Boot on the backend, with Supabase as the database.

A dedicated page within the app demonstrates two data structures running on real user data fetched live from the platform.

## Data Structures

The implementations are located in `client/src/data-structures/`:

`BST.ts` - Binary Search Tree implementation

`UnionFind.ts` - Union-Find implementation

`DataStructuresPage.tsx` - the page that fetches real users from the database and runs both structures on them, with visual output

### Binary Search Tree

Usernames from the database are inserted into a BST alphabetically. Each new value is compared to the current node and goes left if smaller or right if larger, recursively, until an empty spot is found. This allows search to run in O(log n) time instead of scanning the full list.

The tree supports three operations: Insert, which places each username in the correct position, Search, which finds a username by traversing the correct path, and Inorder Traversal, which visits nodes left-root-right and returns all usernames sorted alphabetically.

The tree is rendered as an SVG diagram in the browser. Each node is drawn as a circle with the username inside, and edges connect parent nodes to their children. The layout is computed recursively, with the horizontal distance shrinking at each level to keep the tree readable. Users can also type any username into a search field and instantly see whether it exists in the tree.

### Union-Find

Each user starts as their own separate group. Union operations are applied based on follow relationships, merging connected users into shared communities. To find which group a user belongs to, the Find operation climbs up through parent pointers until it reaches the root of the group.

Two optimizations are implemented: Union by Rank, which attaches the shorter tree under the taller one to keep the structure flat, and Path Compression, which shortens the path to the root during each Find so future lookups are faster.

The communities are displayed as color-coded cards, one per group. Each card shows the group root and all members that belong to it.

## How to Run

Clone the repository and navigate to the client folder:

```
git clone https://github.com/andrew-miroiu/Social-Media-Platform-ADS-Final-Project.git
cd Social-Media-Platform-ADS-Final-Project/client
```

Install dependencies and start the development server:

```
npm install
npm run dev
```

Open http://localhost:5173 in the browser, log in with any account, and navigate to `/data-structures` to see both structures running on live data. No backend setup is needed as the frontend connects to a hosted server automatically.