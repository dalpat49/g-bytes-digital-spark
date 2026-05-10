import { transformSync } from "esbuild";
import fs from "node:fs";

function rewriteSrc(src) {
  let s = src;
  // imports from @tanstack/react-router → react-router-dom (keep only Link/useParams/useNavigate/Outlet/NavLink)
  s = s.replace(/import\s*\{\s*([^}]+)\s*\}\s*from\s*["']@tanstack\/react-router["'];?\n?/g, (m, names) => {
    const ids = names.split(",").map(n => n.trim()).filter(Boolean);
    const keep = ids.filter(n => ["Link","useParams","useNavigate","Outlet","NavLink"].includes(n));
    return keep.length ? `import { ${keep.join(", ")} } from "react-router-dom";\n` : "";
  });
  // remove tanstack/react-query imports
  s = s.replace(/import\s+[^;]*from\s*["']@tanstack\/react-query["'];?\n?/g, "");
  // remove appCss style imports
  s = s.replace(/import\s+\w+\s+from\s+["'][^"']*styles\.css\?url["'];?\n?/g, "");
  // remove createFileRoute / createRootRoute blocks
  s = s.replace(/export\s+const\s+Route\s*=\s*create(?:File|Root)Route(?:WithContext)?\([^)]*\)\(\{[\s\S]*?\n\}\);?\s*/m, "");
  // Link to="/x/$slug" params={{ slug: foo }}  -> to={`/x/${foo}`}
  s = s.replace(/to=["']([^"']*)\$(\w+)["']\s+params=\{\{\s*\w+:\s*([^}]+?)\s*\}\}/g, (m, base, p, val) => `to={\`${base}\${${val.trim()}}\`}`);
  // drop activeProps / activeOptions
  s = s.replace(/\s+activeProps=\{\{[^}]*\}\}/g, "");
  s = s.replace(/\s+activeOptions=\{\{[^}]*\}\}/g, "");
  // Route.useParams() -> useParams()
  s = s.replace(/Route\.useParams\(\)/g, "useParams()");
  // ensure useParams imported if used
  if (/\buseParams\(\)/.test(s)) {
    if (/from "react-router-dom"/.test(s)) {
      s = s.replace(/import \{ ([^}]+) \} from "react-router-dom"/, (m, ids) => ids.includes("useParams") ? m : `import { ${ids.trim()}, useParams } from "react-router-dom"`);
    } else {
      s = `import { useParams } from "react-router-dom";\n` + s;
    }
  }
  return s;
}

const files = process.argv.slice(2);
for (const f of files) {
  try {
    const src = fs.readFileSync(f, "utf8");
    const rewritten = rewriteSrc(src);
    const js = transformSync(rewritten, { loader: "tsx", jsx: "preserve", target: "es2022" }).code;
    const out = f.replace(/\.tsx?$/, f.endsWith(".tsx") ? ".jsx" : ".js");
    fs.writeFileSync(out, js);
    if (out !== f) fs.unlinkSync(f);
    console.log("ok", out);
  } catch (e) {
    console.error("FAIL", f, e.message?.split("\n")[0]);
  }
}
