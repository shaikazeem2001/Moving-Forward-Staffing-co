import { useMemo, useState } from "react";
import { ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Search, MoreHorizontal, AlertCircle } from "lucide-react";
import { Button, Input, Skeleton, DropdownMenu } from "../ui";
import EmptyState from "./EmptyState";
import styles from "./DataTable.module.css";

/**
 * columns: [{ key, header, accessor?(row), render?(row), sortable?, align?, width? }]
 * Built in: text filter (searchText), column sort, client-side pagination, row actions menu,
 * loading skeleton, error with retry, empty state. `toolbar` = extra filters rendered next to search.
 * rowActions(row) -> array of <DropdownItem/> (empty array hides the menu for that row).
 */
export default function DataTable({
  columns, rows = [], rowKey = (r) => r._id, searchText, searchLabel = "Search", toolbar,
  rowActions, pageSize = 10, loading = false, error, onRetry, empty, onRowClick, caption,
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(null); // { key, dir }
  const [page, setPage] = useState(0);

  const processed = useMemo(() => {
    let out = rows;
    if (query && searchText) { const q = query.toLowerCase(); out = out.filter((r) => searchText(r).toLowerCase().includes(q)); }
    if (sort) {
      const col = columns.find((c) => c.key === sort.key);
      const val = (r) => (col.accessor ? col.accessor(r) : r[col.key]);
      out = [...out].sort((a, b) => {
        const x = val(a) ?? "", y = val(b) ?? "";
        const cmp = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), undefined, { sensitivity: "base" });
        return sort.dir === "asc" ? cmp : -cmp;
      });
    }
    return out;
  }, [rows, query, sort, columns, searchText]);

  const pages = Math.max(1, Math.ceil(processed.length / pageSize));
  const current = Math.min(page, pages - 1);
  const visible = processed.slice(current * pageSize, current * pageSize + pageSize);
  const toggleSort = (key) => setSort((s) => (!s || s.key !== key ? { key, dir: "asc" } : s.dir === "asc" ? { key, dir: "desc" } : null));

  return (
    <div className={styles.wrap}>
      {(searchText || toolbar) && (
        <div className={styles.toolbar}>
          {searchText && (
            <div className={styles.search}>
              <Input icon={Search} aria-label={searchLabel} placeholder={searchLabel} value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} />
            </div>
          )}
          {toolbar}
        </div>
      )}

      {error ? (
        <div role="alert" className={styles.error}>
          <AlertCircle size={16} aria-hidden="true" /> {error}
          {onRetry && <Button size="sm" onClick={onRetry}>Retry</Button>}
        </div>
      ) : (
        <div className={styles.scroll}>
          <table className={styles.table} aria-busy={loading || undefined}>
            {caption && <caption className="visually-hidden">{caption}</caption>}
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c.key} scope="col" style={{ width: c.width, textAlign: c.align }}
                    aria-sort={sort?.key === c.key ? (sort.dir === "asc" ? "ascending" : "descending") : c.sortable ? "none" : undefined}>
                    {c.sortable ? (
                      <button type="button" className={styles.sortBtn} onClick={() => toggleSort(c.key)}>
                        {c.header}
                        {sort?.key === c.key && (sort.dir === "asc" ? <ArrowUp size={12} aria-hidden="true" /> : <ArrowDown size={12} aria-hidden="true" />)}
                      </button>
                    ) : c.header}
                  </th>
                ))}
                {rowActions && <th scope="col" style={{ width: 48 }}><span className="visually-hidden">Actions</span></th>}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 5 }, (_, i) => (
                  <tr key={i}>{columns.map((c) => <td key={c.key}><Skeleton width="70%" /></td>)}{rowActions && <td />}</tr>
                ))
                : visible.map((row) => {
                  const actions = rowActions ? rowActions(row) : [];
                  return (
                    <tr key={rowKey(row)} className={onRowClick ? styles.clickable : undefined}>
                      {columns.map((c, i) => (
                        <td key={c.key} style={{ textAlign: c.align }}>
                          {onRowClick && i === 0
                            ? <button type="button" className={styles.rowLink} onClick={() => onRowClick(row)}>{c.render ? c.render(row) : row[c.key]}</button>
                            : c.render ? c.render(row) : row[c.key]}
                        </td>
                      ))}
                      {rowActions && (
                        <td>
                          {actions.length > 0 && (
                            <DropdownMenu trigger={<Button iconOnly size="sm" variant="ghost" aria-label="Row actions"><MoreHorizontal size={16} aria-hidden="true" /></Button>}>
                              {actions}
                            </DropdownMenu>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
            </tbody>
          </table>
          {!loading && processed.length === 0 && (empty || <EmptyState title="Nothing to show" description={query ? "No results match your search." : undefined} />)}
        </div>
      )}

      {!loading && !error && processed.length > pageSize && (
        <nav className={styles.pager} aria-label="Pagination">
          <span className={styles.count}>{current * pageSize + 1}–{Math.min((current + 1) * pageSize, processed.length)} of {processed.length}</span>
          <Button iconOnly size="sm" aria-label="Previous page" disabled={current === 0} onClick={() => setPage(current - 1)}><ChevronLeft size={16} aria-hidden="true" /></Button>
          <Button iconOnly size="sm" aria-label="Next page" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}><ChevronRight size={16} aria-hidden="true" /></Button>
        </nav>
      )}
    </div>
  );
}
