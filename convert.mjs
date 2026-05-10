import { transformSync } from "esbuild";
import fs from "node:fs";
import path from "node:path";

function tsToJs(src) {
  return transformSync(src, {
    loader: "tsx",
    jsx: "preserve",
    target: "es2022",
  }).code;
}

function rewriteRouteFile(src, name) {
  let s = src;
  // strip TanStack imports, replace with react-router-dom Link/useParams
  s = s.replace(/import\s*\{\s*([^}]+)\s*\}\s*from\s*["']@tanstack\/react-router["'];?\n?/g, (m, names) => {
    const ids = names.split(",").map(n => n.trim()).filter(n => n && n !== "createFileRoute");
    const rrIds = ids.filter(n => ["Link","useParams","useNavigate","Outlet","NavLink"].includes(n));
    return rrIds.length ? `import { ${rrIds.join(", ")} } from "react-router-dom";\n` : "";
  });
  // Remove `export const Route = createFileRoute(...)({...component: X,...});`  block
  // simpler: find and remove entire createFileRoute call block
  s = s.replace(/export\s+const\s+Route\s*=\s*createFileRoute\([^)]*\)\(\{[\s\S]*?\}\);?\s*/m, "");
  // Replace Link to="/x/$slug" params={{ slug: foo }}  -> Link to={`/x/${foo}`}
  s = s.replace(/to="([^"]*)\$(\w+)"\s+params=\{\{\s*(\w+):\s*([^}]+?)\s*\}\}/g, (m, base, p, key, val) => {
    return `to={\`${base}\${${val.trim()}}\`}`;
  });
  // Drop activeProps={{...}} and activeOptions={{...}}
  s = s.replace(/\s+activeProps=\{\{[^}]*\}\}/g, "");
  s = s.replace(/\s+activeOptions=\{\{[^}]*\}\}/g, "");
  // Route.useParams() -> useParams()
  s = s.replace(/Route\.useParams\(\)/g, "useParams()");
  // Add useParams import if used
  if (/useParams\(\)/.test(s) && !/from "react-router-dom"/.test(s)) {
    s = `import { useParams } from "react-router-dom";\n` + s;
  } else if (/useParams\(\)/.test(s) && !/useParams/.test(s.match(/from "react-router-dom"/)?.input?.match(/import \{ ([^}]+) \} from "react-router-dom"/)?.[1] || "")) {
    s = s.replace(/import \{ ([^}]+) \} from "react-router-dom"/, (m, ids) => {
      if (ids.includes("useParams")) return m;
      return `import { ${ids}, useParams } from "react-router-dom"`;
    });
  }
  return s;
}

const files = process.argv.slice(2);
for (const f of files) {
  let src = fs.readFileSync(f, "utf8");
  if (f.includes("/routes/")) src = rewriteRouteFile(src, path.basename(f));
  // strip TS via esbuild, output JSX
  const js = tsToJs(src);
  const out = f.replace(/\.tsx?$/, f.endsWith(".tsx") ? ".jsx" : ".js");
  fs.writeFileSync(out, js);
  if (out !== f) fs.unlinkSync(f);
  console.log("converted", f, "->", out);
}
