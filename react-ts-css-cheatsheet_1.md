# React + TypeScript + Pure CSS — Quick Cheatsheet

Fast lookup reference. For explanations, see the companion 24-hour guide.

---

## Component Basics

```tsx
// Function component
function MyComponent() {
  return <div>Hello</div>;
}

// With typed props
interface Props {
  title: string;
  count?: number; // optional
}
function MyComponent({ title, count = 0 }: Props) {
  return <div>{title}: {count}</div>;
}

export default MyComponent;
```

## Props Cheatsheet

```tsx
interface CardProps {
  name: string;
  age: number;
  isActive: boolean;
  tags: string[];
  onClick: () => void;
  onSelect: (id: number) => void;
  children: React.ReactNode;
}
```

## useState

```tsx
const [count, setCount] = useState<number>(0);
const [name, setName] = useState("");            // inferred as string
const [user, setUser] = useState<User | null>(null);
const [list, setList] = useState<string[]>([]);

setCount(count + 1);           // direct
setCount(prev => prev + 1);    // functional (use when depending on old value)

// object update — spread, never mutate
setUser(prev => ({ ...prev, name: "New" }));

// array update
setList(prev => [...prev, "new item"]);            // add
setList(prev => prev.filter(x => x !== "old"));    // remove
setList(prev => prev.map(x => x === "a" ? "b" : x)); // update one
```

## useEffect

```tsx
useEffect(() => {
  // runs after render
  return () => {
    // cleanup — runs before next effect or on unmount
  };
}, [dependency]); // [] = once, [dep] = on dep change, omitted = every render
```

## Event Handler Types

```tsx
onClick={(e: React.MouseEvent<HTMLButtonElement>) => {}}
onChange={(e: React.ChangeEvent<HTMLInputElement>) => {}}
onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {}}
onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {}}
onSubmit={(e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); }}
onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {}}
```

## Conditional Rendering

```tsx
{isLoggedIn && <Dashboard />}
{isLoggedIn ? <Dashboard /> : <Login />}
{items.length === 0 ? <Empty /> : <List items={items} />}
```

## Lists

```tsx
{items.map(item => (
  <li key={item.id}>{item.name}</li>
))}
```
Rule: `key` must be stable + unique. Prefer a real id, not the array index.

## useContext

```tsx
const ThemeContext = createContext<"light" | "dark">("light");

// Provide
<ThemeContext.Provider value="dark"><App /></ThemeContext.Provider>

// Consume
const theme = useContext(ThemeContext);
```

## Common TS Utility Patterns

```tsx
type Status = "idle" | "loading" | "success" | "error"; // union type
interface User { id: number; name: string; email?: string; }
type PartialUser = Partial<User>;   // all fields optional
type UserName = Pick<User, "name">; // only pick certain fields
```

## Fetching Data Pattern

```tsx
useEffect(() => {
  let cancelled = false;
  fetch(url)
    .then(res => res.json())
    .then((data: MyType[]) => { if (!cancelled) setData(data); });
  return () => { cancelled = true; };
}, []);
```

---

## Pure CSS Cheatsheet

### Box Model
```
content → padding → border → margin
box-sizing: border-box; /* width/height includes padding+border (use this almost always) */
```

### Flexbox
```css
.flex-row {
  display: flex;
  flex-direction: row;       /* row | column */
  justify-content: center;   /* main axis: flex-start | center | flex-end | space-between | space-around */
  align-items: center;       /* cross axis: flex-start | center | flex-end | stretch */
  gap: 12px;
  flex-wrap: wrap;
}
.flex-item {
  flex: 1;          /* grow to fill space */
  flex-shrink: 0;   /* don't shrink */
}
```

### Grid
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 16px;
}
.grid-item {
  grid-column: span 2;
}
```

### Positioning
```css
position: static;    /* default */
position: relative;  /* offset from normal position, still takes up space */
position: absolute;  /* removed from flow, positioned relative to nearest positioned ancestor */
position: fixed;     /* relative to viewport, stays on scroll */
position: sticky;    /* relative until scroll threshold, then fixed */
```

### Selectors & Specificity (low → high)
```
element  →  .class  →  #id  →  inline style  →  !important
```
```css
p { color: black; }              /* specificity: 0-0-1 */
.text { color: blue; }           /* specificity: 0-1-0 */
#main { color: red; }            /* specificity: 1-0-0 */
.parent > .child { }             /* direct child */
.parent .child { }               /* any descendant */
a:hover { }                      /* pseudo-class */
p::before { content: "→ "; }     /* pseudo-element */
```

### Units
```
px    → fixed pixels
%     → relative to parent
em    → relative to parent font-size
rem   → relative to root font-size (preferred for consistency)
vw/vh → % of viewport width/height
```

### Media Queries (mobile-first)
```css
.box { flex-direction: column; }         /* base = mobile */
@media (min-width: 768px) {
  .box { flex-direction: row; }          /* tablet+ */
}
@media (min-width: 1200px) {
  .box { max-width: 1140px; }            /* desktop+ */
}
```

### Common Layout Recipes
```css
/* Center anything */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Card */
.card {
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

/* Sticky header */
.header {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

### Conditional Classes in JSX
```tsx
<div className={`item ${isActive ? "active" : ""}`}>...</div>
<div className={isActive ? "item active" : "item"}>...</div>
```

### CSS Modules
```tsx
import styles from "./Card.module.css";
<div className={styles.card}>...</div>
```

---

## Rapid-Fire Definitions (for identification/short-answer items)

| Term | One-line definition |
|---|---|
| JSX | Syntax extension allowing HTML-like code in JS/TS |
| Virtual DOM | In-memory UI tree used to diff and minimize real DOM updates |
| Props | Read-only data passed from parent to child |
| State | Mutable data owned by a component, triggers re-render on change |
| Hook | Function letting function components use React features (`useState`, `useEffect`, etc.) |
| Reconciliation | Process of diffing virtual DOM trees and applying minimal real DOM changes |
| Controlled component | Form input whose value is driven by React state |
| Prop drilling | Passing props through many intermediate components unnecessarily |
| Context | Mechanism to share data across the tree without prop drilling |
| Key | Unique identifier React uses to track list items across renders |
| Specificity | Rule for which CSS selector "wins" when multiple rules target the same element |
| Box model | content + padding + border + margin, defines an element's size |
| Flexbox | 1-dimensional layout system (row or column) |
| Grid | 2-dimensional layout system (rows and columns together) |
