export function Badge({ count }: { count: number }) {
  return <div>{count && <span>{count}</span>}</div>;
}
