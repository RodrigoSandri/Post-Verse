export function ItemCard({ usuario, onRemover }) {
  return (
    <li className="flex justify-between p-2 border rounded">
      <span>{usuario.name}</span>
      <button
        className="text-red-500"
        onClick={() => onRemover(usuario.id)}
      >
        Remover
      </button>
    </li>
  );
}
