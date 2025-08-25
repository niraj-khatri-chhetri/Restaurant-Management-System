import { ShimmerEffect2 } from '@components/Loader/LoadingSpinner';
import { flexRender } from '@tanstack/react-table';

export function TableBody({ table, columns, loading, dense }: any) {
  return (
    <div className="overflow-x-auto w-full">
      <table className={`w-full ${dense ? 'text-sm' : 'text-base'}`}>
        <thead className="bg-neutral-100/80 dark:bg-neutral-900/60 sticky top-0 backdrop-blur rounded-tr-md rounded-tl-md ">
          {table.getHeaderGroups().map((hg: any) => (
            <tr key={hg?.id}>
              {hg.headers.map((header: any) => (
                <th
                  key={header.id}
                  className="px-4 py-3 text-left font-semibold tracking-tight cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800/40"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {loading ? (
            [...Array(table.getState().pagination.pageSize || 5)].map(
              (_, rowIndex) => (
                <tr
                  key={`shimmer-row-${rowIndex}`}
                  className="border-t dark:border-neutral-800"
                >
                  {columns.map((_: any, colIndex: number) => (
                    <td
                      key={`shimmer-cell-${rowIndex}-${colIndex}`}
                      className="px-4 py-3"
                    >
                      <ShimmerEffect2 height="h-7" width="w-full" />
                    </td>
                  ))}
                </tr>
              )
            )
          ) : table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row: any) => (
              <tr
                key={row.id}
                className="border-t dark:border-neutral-800 hover:bg-neutral-50/60 dark:hover:bg-neutral-900/40"
              >
                {row.getVisibleCells().map((cell: any) => (
                  <td key={cell.id} className="px-4 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-12 text-center opacity-70"
              >
                No results. Try a different search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
