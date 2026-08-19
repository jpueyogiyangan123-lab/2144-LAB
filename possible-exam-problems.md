# Likely Prelim Coding Problem — Based on Your Lab Activities

You had two labs: a **Kanban board** and a **simple e-commerce site**. Prelim practical exams almost always test a *smaller, time-boxed variant* of what you already built in labs — not something brand new. The logic is: labs teach the pattern, exams check if you can reproduce it under time pressure without copy-pasting.

Below is my reasoning for what's likely, followed by ready-to-practice problem statements with starter skeletons for each.

---

## Why these two labs specifically

| Lab | Core skills it trains |
|---|---|
| **Kanban board** | Array/object state, moving items between groups, drag-and-drop or click-to-move, filtering/grouping data, `useState` with arrays of objects, conditional rendering, CSS Flexbox/Grid columns |
| **E-commerce site** | Lists of products (map + key), cart state (add/remove/update quantity), computed totals, filtering/searching, forms, typed interfaces for `Product`/`CartItem`, conditional styling |

Overlap between the two: **both are "list of objects + state management + CSS layout."** That overlap is exactly what a prelim likes to test, because grading one concept covers two labs' worth of material.

---

## Most likely exam problem (my best guess)

> **"Build a small [Task Board / Product List] app where the user can add, view, and remove items, with items grouped or filtered by a category/status, and a running count or total displayed."**

This single sentence covers: typed state, list rendering with keys, add/remove logic, grouping/filtering, and a derived value (count/total) — the exact overlap of both labs. Expect a 1–2 hour time limit, pure CSS only (no Tailwind), and a rubric checking: correct TypeScript types, no state mutation, working add/delete, and at least basic layout (flex or grid).

---

## Practice Problem 1 — Mini Kanban (most probable)

**Prompt style:** "Create a to-do board with three columns: To Do, In Progress, Done. Users can add a task to To Do, and move a task to the next column with a button click."

**What it's really testing:** array-of-objects state, updating one item's `status` field immutably, filtering the same array into three visual groups, typed status unions.

```tsx
// KanbanBoard.tsx
import { useState } from "react";
import "./Kanban.css";

type Status = "todo" | "inprogress" | "done";

interface Task {
  id: number;
  title: string;
  status: Status;
}

const COLUMNS: { key: Status; label: string }[] = [
  { key: "todo", label: "To Do" },
  { key: "inprogress", label: "In Progress" },
  { key: "done", label: "Done" },
];

function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), title: input, status: "todo" }]);
    setInput("");
  };

  const advance = (id: number) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const next: Status =
          t.status === "todo" ? "inprogress" : t.status === "inprogress" ? "done" : "done";
        return { ...t, status: next };
      })
    );
  };

  const removeTask = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="board">
      <div className="add-row">
        <input
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          placeholder="New task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="columns">
        {COLUMNS.map(col => (
          <div key={col.key} className="column">
            <h3>{col.label} ({tasks.filter(t => t.status === col.key).length})</h3>
            {tasks
              .filter(t => t.status === col.key)
              .map(t => (
                <div key={t.id} className="task-card">
                  <span>{t.title}</span>
                  <div className="task-actions">
                    {t.status !== "done" && (
                      <button onClick={() => advance(t.id)}>→</button>
                    )}
                    <button onClick={() => removeTask(t.id)}>✕</button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default KanbanBoard;
```

```css
/* Kanban.css */
.board { max-width: 800px; margin: 30px auto; font-family: sans-serif; }
.add-row { display: flex; gap: 8px; margin-bottom: 16px; }
.add-row input { flex: 1; padding: 8px; }
.columns { display: flex; gap: 16px; }
.column { flex: 1; background: #f4f4f4; padding: 12px; border-radius: 8px; min-height: 200px; }
.task-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 8px 10px;
  border-radius: 6px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.task-actions { display: flex; gap: 6px; }
.task-actions button { border: none; background: transparent; cursor: pointer; }
```

**Drag-and-drop variant (if the exam wants it):** In pure HTML/React (no library), use native `draggable`, `onDragStart`, `onDragOver` (must `e.preventDefault()`), and `onDrop`, storing the dragged task id in a ref or `e.dataTransfer`. If your labs didn't cover native drag-and-drop, the exam almost certainly expects **button-based move** (like above) instead — simpler and matches typical intro-course scope.

---

## Practice Problem 2 — Mini Product List / Cart (second most probable)

**Prompt style:** "Display a list of products with name and price. Let the user add products to a cart, and show the cart's item count and total price."

**What it's really testing:** typed `Product`/`CartItem` interfaces, derived state (`reduce` for total), immutable cart updates, conditional quantity display.

```tsx
// Shop.tsx
import { useState } from "react";
import "./Shop.css";

interface Product {
  id: number;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Notebook", price: 45 },
  { id: 2, name: "Pen", price: 15 },
  { id: 3, name: "Backpack", price: 599 },
];

function Shop() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="shop">
      <div className="product-grid">
        {PRODUCTS.map(p => (
          <div key={p.id} className="product-card">
            <h4>{p.name}</h4>
            <p>₱{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h3>Cart ({itemCount})</h3>
        {cart.length === 0 && <p>Cart is empty</p>}
        {cart.map(item => (
          <div key={item.id} className="cart-row">
            <span>{item.name} x{item.quantity}</span>
            <span>₱{item.price * item.quantity}</span>
            <button onClick={() => removeFromCart(item.id)}>✕</button>
          </div>
        ))}
        <p className="total">Total: ₱{total}</p>
      </div>
    </div>
  );
}

export default Shop;
```

```css
/* Shop.css */
.shop { display: flex; gap: 24px; max-width: 900px; margin: 30px auto; font-family: sans-serif; }
.product-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; flex: 2; }
.product-card { border: 1px solid #ddd; border-radius: 8px; padding: 12px; text-align: center; }
.product-card button { margin-top: 8px; padding: 6px 12px; cursor: pointer; }
.cart { flex: 1; background: #f7f7f7; border-radius: 8px; padding: 16px; }
.cart-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.total { font-weight: bold; margin-top: 12px; border-top: 1px solid #ccc; padding-top: 8px; }
```

---

## Practice Problem 3 — The likely "combo" version

Given both labs cover overlapping skills, a prelim might merge them into one prompt like:

> "Build a product ordering board: products on the left, and three order-status columns (Pending, Preparing, Ready) on the right. Adding a product creates an order in Pending; a button moves it to the next status."

This is literally Problem 1 + Problem 2 combined — same `status` union pattern from Kanban, applied to the `Product`/order data shape from the shop. If you're strong on both skeletons above, you can assemble this in the exam without needing a new mental model.

---

## What to drill in your remaining time

1. **Type an interface from scratch without looking it up** — `Product`, `Task`, `CartItem` shapes, 2 minutes each.
2. **Immutable update patterns cold** — add, remove, update-one-field, move-between-groups. These four patterns cover 90% of both labs.
3. **Flexbox/Grid layout by memory** — columns side by side (`display: flex`), product cards in a grid (`display: grid; grid-template-columns`).
4. **Derived values** — `reduce` for totals/counts, `filter` for grouping — don't store these in `useState`, compute them on render.
5. **Time-box yourself**: rebuild Problem 1 or 2 in 45 minutes without referencing this file, then check against it.

---

*Pair this with `react-ts-css-24hr-guide.md` (theory) and `react-ts-css-cheatsheet.md` (syntax lookup) from earlier — this file is the "what shape will the question take" piece.*
